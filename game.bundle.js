(()=>{var Qo="170";var zh=0,Ul=1,kh=2;var Bc=1,Hh=2,Dn=3,ti=0,ze=1,be=2,Qn=0,Hi=1,Nl=2,Fl=3,Bl=4,Vh=5,di=100,Gh=101,Wh=102,Xh=103,qh=104,Yh=200,Zh=201,$h=202,Kh=203,Na=204,Fa=205,Jh=206,Qh=207,jh=208,tu=209,eu=210,nu=211,iu=212,su=213,ru=214,Ba=0,Oa=1,za=2,Xi=3,ka=4,Ha=5,Va=6,Ga=7,Oc=0,au=1,ou=2,jn=0,lu=1,cu=2,hu=3,uu=4,du=5,fu=6,pu=7;var zc=300,qi=301,Yi=302,Wa=303,Xa=304,Br=306,Ss=1e3,mi=1001,qa=1002,gn=1003,mu=1004;var Xs=1005;var bn=1006,ia=1007;var gi=1008;var On=1009,kc=1010,Hc=1011,Es=1012,jo=1013,xi=1014,Nn=1015,Ps=1016,tl=1017,el=1018,Zi=1020,Vc=35902,Gc=1021,Wc=1022,mn=1023,Xc=1024,qc=1025,Vi=1026,$i=1027,Yc=1028,nl=1029,Zc=1030,il=1031;var sl=1033,fr=33776,pr=33777,mr=33778,gr=33779,Ya=35840,Za=35841,$a=35842,Ka=35843,Ja=36196,Qa=37492,ja=37496,to=37808,eo=37809,no=37810,io=37811,so=37812,ro=37813,ao=37814,oo=37815,lo=37816,co=37817,ho=37818,uo=37819,fo=37820,po=37821,xr=36492,mo=36494,go=36495,$c=36283,xo=36284,_o=36285,vo=36286;var _r=2300,yo=2301,sa=2302,Ol=2400,zl=2401,kl=2402;var gu=3200,xu=3201;var Kc=0,_u=1,Jn="",Me="srgb",ns="srgb-linear",Or="linear",fe="srgb";var wi=7680;var Hl=519,vu=512,yu=513,Mu=514,Jc=515,bu=516,Su=517,Eu=518,Tu=519,Vl=35044;var Gl="300 es",Fn=2e3,vr=2001,ei=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Be=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ra=Math.PI/180,Mo=180/Math.PI;function Is(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Be[i&255]+Be[i>>8&255]+Be[i>>16&255]+Be[i>>24&255]+"-"+Be[t&255]+Be[t>>8&255]+"-"+Be[t>>16&15|64]+Be[t>>24&255]+"-"+Be[e&63|128]+Be[e>>8&255]+"-"+Be[e>>16&255]+Be[e>>24&255]+Be[n&255]+Be[n>>8&255]+Be[n>>16&255]+Be[n>>24&255]).toLowerCase()}function Ve(i,t,e){return Math.max(t,Math.min(e,i))}function wu(i,t){return(i%t+t)%t}function aa(i,t,e){return(1-e)*i+e*t}function ps(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ye(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Wt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ve(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Zt=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],p=n[5],g=n[8],x=s[0],m=s[3],f=s[6],b=s[1],M=s[4],_=s[7],I=s[2],A=s[5],R=s[8];return r[0]=o*x+a*b+l*I,r[3]=o*m+a*M+l*A,r[6]=o*f+a*_+l*R,r[1]=c*x+h*b+d*I,r[4]=c*m+h*M+d*A,r[7]=c*f+h*_+d*R,r[2]=u*x+p*b+g*I,r[5]=u*m+p*M+g*A,r[8]=u*f+p*_+g*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*o-a*c,u=a*l-h*r,p=c*r-o*l,g=e*d+n*u+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=d*x,t[1]=(s*c-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=u*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=p*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(oa.makeScale(t,e)),this}rotate(t){return this.premultiply(oa.makeRotation(-t)),this}translate(t,e){return this.premultiply(oa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},oa=new Zt;function Qc(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function yr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Au(){let i=yr("canvas");return i.style.display="block",i}var Wl={};function ys(i){i in Wl||(Wl[i]=!0,console.warn(i))}function Ru(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Cu(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Pu(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var ie={enabled:!0,workingColorSpace:ns,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===fe&&(i.r=Bn(i.r),i.g=Bn(i.g),i.b=Bn(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===fe&&(i.r=Gi(i.r),i.g=Gi(i.g),i.b=Gi(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Jn?Or:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Bn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Gi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Xl=[.64,.33,.3,.6,.15,.06],ql=[.2126,.7152,.0722],Yl=[.3127,.329],Zl=new Zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$l=new Zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ie.define({[ns]:{primaries:Xl,whitePoint:Yl,transfer:Or,toXYZ:Zl,fromXYZ:$l,luminanceCoefficients:ql,workingColorSpaceConfig:{unpackColorSpace:Me},outputColorSpaceConfig:{drawingBufferColorSpace:Me}},[Me]:{primaries:Xl,whitePoint:Yl,transfer:fe,toXYZ:Zl,fromXYZ:$l,luminanceCoefficients:ql,outputColorSpaceConfig:{drawingBufferColorSpace:Me}}});var Ai,bo=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ai===void 0&&(Ai=yr("canvas")),Ai.width=t.width,Ai.height=t.height;let n=Ai.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ai}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=yr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Bn(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Bn(e[n]/255)*255):e[n]=Bn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Iu=0,Mr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Iu++}),this.uuid=Is(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(la(s[o].image)):r.push(la(s[o]))}else r=la(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function la(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?bo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Lu=0,Qe=class i extends ei{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=mi,s=mi,r=bn,o=gi,a=mn,l=On,c=i.DEFAULT_ANISOTROPY,h=Jn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Lu++}),this.uuid=Is(),this.name="",this.source=new Mr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Wt(0,0),this.repeat=new Wt(1,1),this.center=new Wt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==zc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ss:t.x=t.x-Math.floor(t.x);break;case mi:t.x=t.x<0?0:1;break;case qa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ss:t.y=t.y-Math.floor(t.y);break;case mi:t.y=t.y<0?0:1;break;case qa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Qe.DEFAULT_IMAGE=null;Qe.DEFAULT_MAPPING=zc;Qe.DEFAULT_ANISOTROPY=1;var pe=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],p=l[5],g=l[9],x=l[2],m=l[6],f=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,_=(p+1)/2,I=(f+1)/2,A=(h+u)/4,R=(d+x)/4,P=(g+m)/4;return M>_&&M>I?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=A/n,r=R/n):_>I?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=A/s,r=P/s):I<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),n=R/r,s=P/r),this.set(n,s,r,e),this}let b=Math.sqrt((m-g)*(m-g)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(d-x)/b,this.z=(u-h)/b,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},So=class extends ei{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new pe(0,0,t,e),this.scissorTest=!1,this.viewport=new pe(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Qe(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Mr(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},zn=class extends So{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},br=class extends Qe{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=gn,this.minFilter=gn,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Eo=class extends Qe{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=gn,this.minFilter=gn,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Sn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[o+0],p=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=u,t[e+1]=p,t[e+2]=g,t[e+3]=x;return}if(d!==x||l!==u||c!==p||h!==g){let m=1-a,f=l*u+c*p+h*g+d*x,b=f>=0?1:-1,M=1-f*f;if(M>Number.EPSILON){let I=Math.sqrt(M),A=Math.atan2(I,f*b);m=Math.sin(m*A)/I,a=Math.sin(a*A)/I}let _=a*b;if(l=l*m+u*_,c=c*m+p*_,h=h*m+g*_,d=d*m+x*_,m===1-a){let I=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=I,c*=I,h*=I,d*=I}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[o],u=r[o+1],p=r[o+2],g=r[o+3];return t[e]=a*g+h*d+l*p-c*u,t[e+1]=l*g+h*u+c*d-a*p,t[e+2]=c*g+h*p+a*u-l*d,t[e+3]=h*g-a*d-l*u-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),d=a(r/2),u=l(n/2),p=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=u*h*d+c*p*g,this._y=c*p*d-u*h*g,this._z=c*h*g+u*p*d,this._w=c*h*d-u*p*g;break;case"YXZ":this._x=u*h*d+c*p*g,this._y=c*p*d-u*h*g,this._z=c*h*g-u*p*d,this._w=c*h*d+u*p*g;break;case"ZXY":this._x=u*h*d-c*p*g,this._y=c*p*d+u*h*g,this._z=c*h*g+u*p*d,this._w=c*h*d-u*p*g;break;case"ZYX":this._x=u*h*d-c*p*g,this._y=c*p*d+u*h*g,this._z=c*h*g-u*p*d,this._w=c*h*d+u*p*g;break;case"YZX":this._x=u*h*d+c*p*g,this._y=c*p*d+u*h*g,this._z=c*h*g-u*p*d,this._w=c*h*d-u*p*g;break;case"XZY":this._x=u*h*d-c*p*g,this._y=c*p*d-u*h*g,this._z=c*h*g+u*p*d,this._w=c*h*d+u*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+a+d;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(n>a&&n>d){let p=2*Math.sqrt(1+n-a-d);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>d){let p=2*Math.sqrt(1+a-n-d);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+d-n-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ve(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-e;return this._w=p*o+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),d=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=o*d+this._w*u,this._x=n*d+this._x*u,this._y=s*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Kl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Kl.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+l*c+o*d-a*h,this.y=n+l*h+a*c-r*d,this.z=s+l*d+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ca.copy(this).projectOnVector(t),this.sub(ca)}reflect(t){return this.sub(ca.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ve(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ca=new D,Kl=new Sn,_i=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(dn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(dn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=dn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,dn):dn.fromBufferAttribute(r,o),dn.applyMatrix4(t.matrixWorld),this.expandByPoint(dn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),qs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),qs.copy(n.boundingBox)),qs.applyMatrix4(t.matrixWorld),this.union(qs)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,dn),dn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ms),Ys.subVectors(this.max,ms),Ri.subVectors(t.a,ms),Ci.subVectors(t.b,ms),Pi.subVectors(t.c,ms),Xn.subVectors(Ci,Ri),qn.subVectors(Pi,Ci),ri.subVectors(Ri,Pi);let e=[0,-Xn.z,Xn.y,0,-qn.z,qn.y,0,-ri.z,ri.y,Xn.z,0,-Xn.x,qn.z,0,-qn.x,ri.z,0,-ri.x,-Xn.y,Xn.x,0,-qn.y,qn.x,0,-ri.y,ri.x,0];return!ha(e,Ri,Ci,Pi,Ys)||(e=[1,0,0,0,1,0,0,0,1],!ha(e,Ri,Ci,Pi,Ys))?!1:(Zs.crossVectors(Xn,qn),e=[Zs.x,Zs.y,Zs.z],ha(e,Ri,Ci,Pi,Ys))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,dn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(dn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Rn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Rn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Rn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Rn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Rn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Rn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Rn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Rn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Rn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Rn=[new D,new D,new D,new D,new D,new D,new D,new D],dn=new D,qs=new _i,Ri=new D,Ci=new D,Pi=new D,Xn=new D,qn=new D,ri=new D,ms=new D,Ys=new D,Zs=new D,ai=new D;function ha(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ai.fromArray(i,r);let a=s.x*Math.abs(ai.x)+s.y*Math.abs(ai.y)+s.z*Math.abs(ai.z),l=t.dot(ai),c=e.dot(ai),h=n.dot(ai);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Du=new _i,gs=new D,ua=new D,Ts=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Du.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;gs.subVectors(t,this.center);let e=gs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(gs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ua.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(gs.copy(t.center).add(ua)),this.expandByPoint(gs.copy(t.center).sub(ua))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Cn=new D,da=new D,$s=new D,Yn=new D,fa=new D,Ks=new D,pa=new D,To=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Cn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Cn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Cn.copy(this.origin).addScaledVector(this.direction,e),Cn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){da.copy(t).add(e).multiplyScalar(.5),$s.copy(e).sub(t).normalize(),Yn.copy(this.origin).sub(da);let r=t.distanceTo(e)*.5,o=-this.direction.dot($s),a=Yn.dot(this.direction),l=-Yn.dot($s),c=Yn.lengthSq(),h=Math.abs(1-o*o),d,u,p,g;if(h>0)if(d=o*l-a,u=o*a-l,g=r*h,d>=0)if(u>=-g)if(u<=g){let x=1/h;d*=x,u*=x,p=d*(d+o*u+2*a)+u*(o*d+u+2*l)+c}else u=r,d=Math.max(0,-(o*u+a)),p=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(o*u+a)),p=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-l),r),p=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+c):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-l),r),p=-d*d+u*(u+2*l)+c);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),p=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(da).addScaledVector($s,u),p}intersectSphere(t,e){Cn.subVectors(t.center,this.origin);let n=Cn.dot(this.direction),s=Cn.dot(Cn)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Cn)!==null}intersectTriangle(t,e,n,s,r){fa.subVectors(e,t),Ks.subVectors(n,t),pa.crossVectors(fa,Ks);let o=this.direction.dot(pa),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Yn.subVectors(this.origin,t);let l=a*this.direction.dot(Ks.crossVectors(Yn,Ks));if(l<0)return null;let c=a*this.direction.dot(fa.cross(Yn));if(c<0||l+c>o)return null;let h=-a*Yn.dot(pa);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ee=class i{constructor(t,e,n,s,r,o,a,l,c,h,d,u,p,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,d,u,p,g,x,m)}set(t,e,n,s,r,o,a,l,c,h,d,u,p,g,x,m){let f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=l,f[2]=c,f[6]=h,f[10]=d,f[14]=u,f[3]=p,f[7]=g,f[11]=x,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Ii.setFromMatrixColumn(t,0).length(),r=1/Ii.setFromMatrixColumn(t,1).length(),o=1/Ii.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=o*h,p=o*d,g=a*h,x=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=p+g*c,e[5]=u-x*c,e[9]=-a*l,e[2]=x-u*c,e[6]=g+p*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,p=l*d,g=c*h,x=c*d;e[0]=u+x*a,e[4]=g*a-p,e[8]=o*c,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=p*a-g,e[6]=x+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,p=l*d,g=c*h,x=c*d;e[0]=u-x*a,e[4]=-o*d,e[8]=g+p*a,e[1]=p+g*a,e[5]=o*h,e[9]=x-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,p=o*d,g=a*h,x=a*d;e[0]=l*h,e[4]=g*c-p,e[8]=u*c+x,e[1]=l*d,e[5]=x*c+u,e[9]=p*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,p=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=x-u*d,e[8]=g*d+p,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=p*d+g,e[10]=u-x*d}else if(t.order==="XZY"){let u=o*l,p=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+x,e[5]=o*h,e[9]=p*d-g,e[2]=g*d-p,e[6]=a*h,e[10]=x*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Uu,t,Nu)}lookAt(t,e,n){let s=this.elements;return Ke.subVectors(t,e),Ke.lengthSq()===0&&(Ke.z=1),Ke.normalize(),Zn.crossVectors(n,Ke),Zn.lengthSq()===0&&(Math.abs(n.z)===1?Ke.x+=1e-4:Ke.z+=1e-4,Ke.normalize(),Zn.crossVectors(n,Ke)),Zn.normalize(),Js.crossVectors(Ke,Zn),s[0]=Zn.x,s[4]=Js.x,s[8]=Ke.x,s[1]=Zn.y,s[5]=Js.y,s[9]=Ke.y,s[2]=Zn.z,s[6]=Js.z,s[10]=Ke.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],p=n[13],g=n[2],x=n[6],m=n[10],f=n[14],b=n[3],M=n[7],_=n[11],I=n[15],A=s[0],R=s[4],P=s[8],S=s[12],v=s[1],C=s[5],O=s[9],k=s[13],Y=s[2],et=s[6],X=s[10],at=s[14],q=s[3],ht=s[7],xt=s[11],Rt=s[15];return r[0]=o*A+a*v+l*Y+c*q,r[4]=o*R+a*C+l*et+c*ht,r[8]=o*P+a*O+l*X+c*xt,r[12]=o*S+a*k+l*at+c*Rt,r[1]=h*A+d*v+u*Y+p*q,r[5]=h*R+d*C+u*et+p*ht,r[9]=h*P+d*O+u*X+p*xt,r[13]=h*S+d*k+u*at+p*Rt,r[2]=g*A+x*v+m*Y+f*q,r[6]=g*R+x*C+m*et+f*ht,r[10]=g*P+x*O+m*X+f*xt,r[14]=g*S+x*k+m*at+f*Rt,r[3]=b*A+M*v+_*Y+I*q,r[7]=b*R+M*C+_*et+I*ht,r[11]=b*P+M*O+_*X+I*xt,r[15]=b*S+M*k+_*at+I*Rt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],p=t[14],g=t[3],x=t[7],m=t[11],f=t[15];return g*(+r*l*d-s*c*d-r*a*u+n*c*u+s*a*p-n*l*p)+x*(+e*l*p-e*c*u+r*o*u-s*o*p+s*c*h-r*l*h)+m*(+e*c*d-e*a*p-r*o*d+n*o*p+r*a*h-n*c*h)+f*(-s*a*h-e*l*d+e*a*u+s*o*d-n*o*u+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],p=t[11],g=t[12],x=t[13],m=t[14],f=t[15],b=d*m*c-x*u*c+x*l*p-a*m*p-d*l*f+a*u*f,M=g*u*c-h*m*c-g*l*p+o*m*p+h*l*f-o*u*f,_=h*x*c-g*d*c+g*a*p-o*x*p-h*a*f+o*d*f,I=g*d*l-h*x*l-g*a*u+o*x*u+h*a*m-o*d*m,A=e*b+n*M+s*_+r*I;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/A;return t[0]=b*R,t[1]=(x*u*r-d*m*r-x*s*p+n*m*p+d*s*f-n*u*f)*R,t[2]=(a*m*r-x*l*r+x*s*c-n*m*c-a*s*f+n*l*f)*R,t[3]=(d*l*r-a*u*r-d*s*c+n*u*c+a*s*p-n*l*p)*R,t[4]=M*R,t[5]=(h*m*r-g*u*r+g*s*p-e*m*p-h*s*f+e*u*f)*R,t[6]=(g*l*r-o*m*r-g*s*c+e*m*c+o*s*f-e*l*f)*R,t[7]=(o*u*r-h*l*r+h*s*c-e*u*c-o*s*p+e*l*p)*R,t[8]=_*R,t[9]=(g*d*r-h*x*r-g*n*p+e*x*p+h*n*f-e*d*f)*R,t[10]=(o*x*r-g*a*r+g*n*c-e*x*c-o*n*f+e*a*f)*R,t[11]=(h*a*r-o*d*r-h*n*c+e*d*c+o*n*p-e*a*p)*R,t[12]=I*R,t[13]=(h*x*s-g*d*s+g*n*u-e*x*u-h*n*m+e*d*m)*R,t[14]=(g*a*s-o*x*s-g*n*l+e*x*l+o*n*m-e*a*m)*R,t[15]=(o*d*s-h*a*s+h*n*l-e*d*l-o*n*u+e*a*u)*R,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,d=a+a,u=r*c,p=r*h,g=r*d,x=o*h,m=o*d,f=a*d,b=l*c,M=l*h,_=l*d,I=n.x,A=n.y,R=n.z;return s[0]=(1-(x+f))*I,s[1]=(p+_)*I,s[2]=(g-M)*I,s[3]=0,s[4]=(p-_)*A,s[5]=(1-(u+f))*A,s[6]=(m+b)*A,s[7]=0,s[8]=(g+M)*R,s[9]=(m-b)*R,s[10]=(1-(u+x))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Ii.set(s[0],s[1],s[2]).length(),o=Ii.set(s[4],s[5],s[6]).length(),a=Ii.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],fn.copy(this);let c=1/r,h=1/o,d=1/a;return fn.elements[0]*=c,fn.elements[1]*=c,fn.elements[2]*=c,fn.elements[4]*=h,fn.elements[5]*=h,fn.elements[6]*=h,fn.elements[8]*=d,fn.elements[9]*=d,fn.elements[10]*=d,e.setFromRotationMatrix(fn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Fn){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),d=(e+t)/(e-t),u=(n+s)/(n-s),p,g;if(a===Fn)p=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===vr)p=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Fn){let l=this.elements,c=1/(e-t),h=1/(n-s),d=1/(o-r),u=(e+t)*c,p=(n+s)*h,g,x;if(a===Fn)g=(o+r)*d,x=-2*d;else if(a===vr)g=r*d,x=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ii=new D,fn=new Ee,Uu=new D(0,0,0),Nu=new D(1,1,1),Zn=new D,Js=new D,Ke=new D,Jl=new Ee,Ql=new Sn,an=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Ve(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ve(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ve(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ve(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ve(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Ve(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Jl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Jl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ql.setFromEuler(this),this.setFromQuaternion(Ql,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};an.DEFAULT_ORDER="XYZ";var Sr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Fu=0,jl=new D,Li=new Sn,Pn=new Ee,Qs=new D,xs=new D,Bu=new D,Ou=new Sn,tc=new D(1,0,0),ec=new D(0,1,0),nc=new D(0,0,1),ic={type:"added"},zu={type:"removed"},Di={type:"childadded",child:null},ma={type:"childremoved",child:null},Ge=class i extends ei{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Fu++}),this.uuid=Is(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new D,e=new an,n=new Sn,s=new D(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ee},normalMatrix:{value:new Zt}}),this.matrix=new Ee,this.matrixWorld=new Ee,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Sr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Li.setFromAxisAngle(t,e),this.quaternion.multiply(Li),this}rotateOnWorldAxis(t,e){return Li.setFromAxisAngle(t,e),this.quaternion.premultiply(Li),this}rotateX(t){return this.rotateOnAxis(tc,t)}rotateY(t){return this.rotateOnAxis(ec,t)}rotateZ(t){return this.rotateOnAxis(nc,t)}translateOnAxis(t,e){return jl.copy(t).applyQuaternion(this.quaternion),this.position.add(jl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(tc,t)}translateY(t){return this.translateOnAxis(ec,t)}translateZ(t){return this.translateOnAxis(nc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Pn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Qs.copy(t):Qs.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),xs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pn.lookAt(xs,Qs,this.up):Pn.lookAt(Qs,xs,this.up),this.quaternion.setFromRotationMatrix(Pn),s&&(Pn.extractRotation(s.matrixWorld),Li.setFromRotationMatrix(Pn),this.quaternion.premultiply(Li.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ic),Di.child=t,this.dispatchEvent(Di),Di.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(zu),ma.child=t,this.dispatchEvent(ma),ma.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Pn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Pn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Pn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ic),Di.child=t,this.dispatchEvent(Di),Di.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xs,t,Bu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xs,Ou,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),d=o(t.shapes),u=o(t.skeletons),p=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Ge.DEFAULT_UP=new D(0,1,0);Ge.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ge.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var pn=new D,In=new D,ga=new D,Ln=new D,Ui=new D,Ni=new D,sc=new D,xa=new D,_a=new D,va=new D,ya=new pe,Ma=new pe,ba=new pe,fi=class i{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),pn.subVectors(t,e),s.cross(pn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){pn.subVectors(s,e),In.subVectors(n,e),ga.subVectors(t,e);let o=pn.dot(pn),a=pn.dot(In),l=pn.dot(ga),c=In.dot(In),h=In.dot(ga),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let u=1/d,p=(c*l-a*h)*u,g=(o*h-a*l)*u;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ln)===null?!1:Ln.x>=0&&Ln.y>=0&&Ln.x+Ln.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Ln)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ln.x),l.addScaledVector(o,Ln.y),l.addScaledVector(a,Ln.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return ya.setScalar(0),Ma.setScalar(0),ba.setScalar(0),ya.fromBufferAttribute(t,e),Ma.fromBufferAttribute(t,n),ba.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(ya,r.x),o.addScaledVector(Ma,r.y),o.addScaledVector(ba,r.z),o}static isFrontFacing(t,e,n,s){return pn.subVectors(n,e),In.subVectors(t,e),pn.cross(In).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return pn.subVectors(this.c,this.b),In.subVectors(this.a,this.b),pn.cross(In).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Ui.subVectors(s,n),Ni.subVectors(r,n),xa.subVectors(t,n);let l=Ui.dot(xa),c=Ni.dot(xa);if(l<=0&&c<=0)return e.copy(n);_a.subVectors(t,s);let h=Ui.dot(_a),d=Ni.dot(_a);if(h>=0&&d<=h)return e.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(Ui,o);va.subVectors(t,r);let p=Ui.dot(va),g=Ni.dot(va);if(g>=0&&p<=g)return e.copy(r);let x=p*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(Ni,a);let m=h*g-p*d;if(m<=0&&d-h>=0&&p-g>=0)return sc.subVectors(r,s),a=(d-h)/(d-h+(p-g)),e.copy(s).addScaledVector(sc,a);let f=1/(m+x+u);return o=x*f,a=u*f,e.copy(n).addScaledVector(Ui,o).addScaledVector(Ni,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},jc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$n={h:0,s:0,l:0},js={h:0,s:0,l:0};function Sa(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var jt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Me){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ie.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ie.workingColorSpace){return this.r=t,this.g=e,this.b=n,ie.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ie.workingColorSpace){if(t=wu(t,1),e=Ve(e,0,1),n=Ve(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Sa(o,r,t+1/3),this.g=Sa(o,r,t),this.b=Sa(o,r,t-1/3)}return ie.toWorkingColorSpace(this,s),this}setStyle(t,e=Me){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Me){let n=jc[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Bn(t.r),this.g=Bn(t.g),this.b=Bn(t.b),this}copyLinearToSRGB(t){return this.r=Gi(t.r),this.g=Gi(t.g),this.b=Gi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Me){return ie.fromWorkingColorSpace(Oe.copy(this),t),Math.round(Ve(Oe.r*255,0,255))*65536+Math.round(Ve(Oe.g*255,0,255))*256+Math.round(Ve(Oe.b*255,0,255))}getHexString(t=Me){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ie.workingColorSpace){ie.fromWorkingColorSpace(Oe.copy(this),e);let n=Oe.r,s=Oe.g,r=Oe.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ie.workingColorSpace){return ie.fromWorkingColorSpace(Oe.copy(this),e),t.r=Oe.r,t.g=Oe.g,t.b=Oe.b,t}getStyle(t=Me){ie.fromWorkingColorSpace(Oe.copy(this),t);let e=Oe.r,n=Oe.g,s=Oe.b;return t!==Me?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL($n),this.setHSL($n.h+t,$n.s+e,$n.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL($n),t.getHSL(js);let n=aa($n.h,js.h,e),s=aa($n.s,js.s,e),r=aa($n.l,js.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Oe=new jt;jt.NAMES=jc;var ku=0,vi=class extends ei{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ku++}),this.uuid=Is(),this.name="",this.blending=Hi,this.side=ti,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Na,this.blendDst=Fa,this.blendEquation=di,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new jt(0,0,0),this.blendAlpha=0,this.depthFunc=Xi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Hl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=wi,this.stencilZFail=wi,this.stencilZPass=wi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Hi&&(n.blending=this.blending),this.side!==ti&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Na&&(n.blendSrc=this.blendSrc),this.blendDst!==Fa&&(n.blendDst=this.blendDst),this.blendEquation!==di&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Xi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Hl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==wi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==wi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==wi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Ft=class extends vi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new an,this.combine=Oc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Re=new D,tr=new Wt,rn=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Vl,this.updateRanges=[],this.gpuType=Nn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)tr.fromBufferAttribute(this,e),tr.applyMatrix3(t),this.setXY(e,tr.x,tr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix3(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix4(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyNormalMatrix(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.transformDirection(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ps(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ye(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ps(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ye(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ps(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ye(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ps(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ye(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ps(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ye(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ye(e,this.array),n=Ye(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ye(e,this.array),n=Ye(n,this.array),s=Ye(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Ye(e,this.array),n=Ye(n,this.array),s=Ye(s,this.array),r=Ye(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Vl&&(t.usage=this.usage),t}};var Er=class extends rn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Tr=class extends rn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var he=class extends rn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Hu=0,sn=new Ee,Ea=new Ge,Fi=new D,Je=new _i,_s=new _i,Le=new D,Ze=class i extends ei{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Hu++}),this.uuid=Is(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Qc(t)?Tr:Er)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Zt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return sn.makeRotationFromQuaternion(t),this.applyMatrix4(sn),this}rotateX(t){return sn.makeRotationX(t),this.applyMatrix4(sn),this}rotateY(t){return sn.makeRotationY(t),this.applyMatrix4(sn),this}rotateZ(t){return sn.makeRotationZ(t),this.applyMatrix4(sn),this}translate(t,e,n){return sn.makeTranslation(t,e,n),this.applyMatrix4(sn),this}scale(t,e,n){return sn.makeScale(t,e,n),this.applyMatrix4(sn),this}lookAt(t){return Ea.lookAt(t),Ea.updateMatrix(),this.applyMatrix4(Ea.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fi).negate(),this.translate(Fi.x,Fi.y,Fi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new he(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _i);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Je.setFromBufferAttribute(r),this.morphTargetsRelative?(Le.addVectors(this.boundingBox.min,Je.min),this.boundingBox.expandByPoint(Le),Le.addVectors(this.boundingBox.max,Je.max),this.boundingBox.expandByPoint(Le)):(this.boundingBox.expandByPoint(Je.min),this.boundingBox.expandByPoint(Je.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ts);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let n=this.boundingSphere.center;if(Je.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];_s.setFromBufferAttribute(a),this.morphTargetsRelative?(Le.addVectors(Je.min,_s.min),Je.expandByPoint(Le),Le.addVectors(Je.max,_s.max),Je.expandByPoint(Le)):(Je.expandByPoint(_s.min),Je.expandByPoint(_s.max))}Je.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Le.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Le));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Le.fromBufferAttribute(a,c),l&&(Fi.fromBufferAttribute(t,c),Le.add(Fi)),s=Math.max(s,n.distanceToSquared(Le))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new rn(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let P=0;P<n.count;P++)a[P]=new D,l[P]=new D;let c=new D,h=new D,d=new D,u=new Wt,p=new Wt,g=new Wt,x=new D,m=new D;function f(P,S,v){c.fromBufferAttribute(n,P),h.fromBufferAttribute(n,S),d.fromBufferAttribute(n,v),u.fromBufferAttribute(r,P),p.fromBufferAttribute(r,S),g.fromBufferAttribute(r,v),h.sub(c),d.sub(c),p.sub(u),g.sub(u);let C=1/(p.x*g.y-g.x*p.y);isFinite(C)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(d,-p.y).multiplyScalar(C),m.copy(d).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(C),a[P].add(x),a[S].add(x),a[v].add(x),l[P].add(m),l[S].add(m),l[v].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let P=0,S=b.length;P<S;++P){let v=b[P],C=v.start,O=v.count;for(let k=C,Y=C+O;k<Y;k+=3)f(t.getX(k+0),t.getX(k+1),t.getX(k+2))}let M=new D,_=new D,I=new D,A=new D;function R(P){I.fromBufferAttribute(s,P),A.copy(I);let S=a[P];M.copy(S),M.sub(I.multiplyScalar(I.dot(S))).normalize(),_.crossVectors(A,S);let C=_.dot(l[P])<0?-1:1;o.setXYZW(P,M.x,M.y,M.z,C)}for(let P=0,S=b.length;P<S;++P){let v=b[P],C=v.start,O=v.count;for(let k=C,Y=C+O;k<Y;k+=3)R(t.getX(k+0)),R(t.getX(k+1)),R(t.getX(k+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new rn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let s=new D,r=new D,o=new D,a=new D,l=new D,c=new D,h=new D,d=new D;if(t)for(let u=0,p=t.count;u<p;u+=3){let g=t.getX(u+0),x=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,p=e.count;u<p;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Le.fromBufferAttribute(t,e),Le.normalize(),t.setXYZ(e,Le.x,Le.y,Le.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h),p=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?p=l[x]*a.data.stride+a.offset:p=l[x]*h;for(let f=0;f<h;f++)u[g++]=c[p++]}return new rn(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let u=c[h],p=t(u,n);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let p=c[d];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,p=d.length;u<p;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},rc=new Ee,oi=new To,er=new Ts,ac=new D,nr=new D,ir=new D,sr=new D,Ta=new D,rr=new D,oc=new D,ar=new D,rt=class extends Ge{constructor(t=new Ze,e=new Ft){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){rr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],d=r[l];h!==0&&(Ta.fromBufferAttribute(d,t),o?rr.addScaledVector(Ta,h):rr.addScaledVector(Ta.sub(e),h))}e.add(rr)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),er.copy(n.boundingSphere),er.applyMatrix4(r),oi.copy(t.ray).recast(t.near),!(er.containsPoint(oi.origin)===!1&&(oi.intersectSphere(er,ac)===null||oi.origin.distanceToSquared(ac)>(t.far-t.near)**2))&&(rc.copy(r).invert(),oi.copy(t.ray).applyMatrix4(rc),!(n.boundingBox!==null&&oi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,oi)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=u.length;g<x;g++){let m=u[g],f=o[m.materialIndex],b=Math.max(m.start,p.start),M=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let _=b,I=M;_<I;_+=3){let A=a.getX(_),R=a.getX(_+1),P=a.getX(_+2);s=or(this,f,t,n,c,h,d,A,R,P),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let m=g,f=x;m<f;m+=3){let b=a.getX(m),M=a.getX(m+1),_=a.getX(m+2);s=or(this,o,t,n,c,h,d,b,M,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=u.length;g<x;g++){let m=u[g],f=o[m.materialIndex],b=Math.max(m.start,p.start),M=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let _=b,I=M;_<I;_+=3){let A=_,R=_+1,P=_+2;s=or(this,f,t,n,c,h,d,A,R,P),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let m=g,f=x;m<f;m+=3){let b=m,M=m+1,_=m+2;s=or(this,o,t,n,c,h,d,b,M,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Vu(i,t,e,n,s,r,o,a){let l;if(t.side===ze?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===ti,a),l===null)return null;ar.copy(a),ar.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ar);return c<e.near||c>e.far?null:{distance:c,point:ar.clone(),object:i}}function or(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,nr),i.getVertexPosition(l,ir),i.getVertexPosition(c,sr);let h=Vu(i,t,e,n,nr,ir,sr,oc);if(h){let d=new D;fi.getBarycoord(oc,nr,ir,sr,d),s&&(h.uv=fi.getInterpolatedAttribute(s,a,l,c,d,new Wt)),r&&(h.uv1=fi.getInterpolatedAttribute(r,a,l,c,d,new Wt)),o&&(h.normal=fi.getInterpolatedAttribute(o,a,l,c,d,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new D,materialIndex:0};fi.getNormal(nr,ir,sr,u.normal),h.face=u,h.barycoord=d}return h}var Qt=class i extends Ze{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],u=0,p=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new he(c,3)),this.setAttribute("normal",new he(h,3)),this.setAttribute("uv",new he(d,2));function g(x,m,f,b,M,_,I,A,R,P,S){let v=_/R,C=I/P,O=_/2,k=I/2,Y=A/2,et=R+1,X=P+1,at=0,q=0,ht=new D;for(let xt=0;xt<X;xt++){let Rt=xt*C-k;for(let Ht=0;Ht<et;Ht++){let te=Ht*v-O;ht[x]=te*b,ht[m]=Rt*M,ht[f]=Y,c.push(ht.x,ht.y,ht.z),ht[x]=0,ht[m]=0,ht[f]=A>0?1:-1,h.push(ht.x,ht.y,ht.z),d.push(Ht/R),d.push(1-xt/P),at+=1}}for(let xt=0;xt<P;xt++)for(let Rt=0;Rt<R;Rt++){let Ht=u+Rt+et*xt,te=u+Rt+et*(xt+1),Q=u+(Rt+1)+et*(xt+1),lt=u+(Rt+1)+et*xt;l.push(Ht,te,lt),l.push(te,Q,lt),q+=6}a.addGroup(p,q,S),p+=q,u+=at}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ki(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function He(i){let t={};for(let e=0;e<i.length;e++){let n=Ki(i[e]);for(let s in n)t[s]=n[s]}return t}function Gu(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function th(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ie.workingColorSpace}var Wu={clone:Ki,merge:He},Xu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,on=class extends vi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Xu,this.fragmentShader=qu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ki(t.uniforms),this.uniformsGroups=Gu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},wr=class extends Ge{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ee,this.projectionMatrix=new Ee,this.projectionMatrixInverse=new Ee,this.coordinateSystem=Fn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Kn=new D,lc=new Wt,cc=new Wt,De=class extends wr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Mo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ra*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Mo*2*Math.atan(Math.tan(ra*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Kn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Kn.x,Kn.y).multiplyScalar(-t/Kn.z),Kn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Kn.x,Kn.y).multiplyScalar(-t/Kn.z)}getViewSize(t,e){return this.getViewBounds(t,lc,cc),e.subVectors(cc,lc)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ra*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Bi=-90,Oi=1,wo=class extends Ge{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new De(Bi,Oi,t,e);s.layers=this.layers,this.add(s);let r=new De(Bi,Oi,t,e);r.layers=this.layers,this.add(r);let o=new De(Bi,Oi,t,e);o.layers=this.layers,this.add(o);let a=new De(Bi,Oi,t,e);a.layers=this.layers,this.add(a);let l=new De(Bi,Oi,t,e);l.layers=this.layers,this.add(l);let c=new De(Bi,Oi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Fn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===vr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(d,u,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Ar=class extends Qe{constructor(t,e,n,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:qi,super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ao=class extends zn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ar(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:bn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Qt(5,5,5),r=new on({name:"CubemapFromEquirect",uniforms:Ki(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ze,blending:Qn});r.uniforms.tEquirect.value=e;let o=new rt(s,r),a=e.minFilter;return e.minFilter===gi&&(e.minFilter=bn),new wo(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},wa=new D,Yu=new D,Zu=new Zt,Un=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=wa.subVectors(n,e).cross(Yu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(wa),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Zu.getNormalMatrix(t),s=this.coplanarPoint(wa).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},li=new Ts,lr=new D,ws=class{constructor(t=new Un,e=new Un,n=new Un,s=new Un,r=new Un,o=new Un){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Fn){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],d=s[6],u=s[7],p=s[8],g=s[9],x=s[10],m=s[11],f=s[12],b=s[13],M=s[14],_=s[15];if(n[0].setComponents(l-r,u-c,m-p,_-f).normalize(),n[1].setComponents(l+r,u+c,m+p,_+f).normalize(),n[2].setComponents(l+o,u+h,m+g,_+b).normalize(),n[3].setComponents(l-o,u-h,m-g,_-b).normalize(),n[4].setComponents(l-a,u-d,m-x,_-M).normalize(),e===Fn)n[5].setComponents(l+a,u+d,m+x,_+M).normalize();else if(e===vr)n[5].setComponents(a,d,x,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),li.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),li.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(li)}intersectsSprite(t){return li.center.set(0,0,0),li.radius=.7071067811865476,li.applyMatrix4(t.matrixWorld),this.intersectsSphere(li)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(lr.x=s.normal.x>0?t.max.x:t.min.x,lr.y=s.normal.y>0?t.max.y:t.min.y,lr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(lr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function eh(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function $u(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,d=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){let h=l.array,d=l.updateRanges;if(i.bindBuffer(c,a),d.length===0)i.bufferSubData(c,0,h);else{d.sort((p,g)=>p.start-g.start);let u=0;for(let p=1;p<d.length;p++){let g=d[u],x=d[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++u,d[u]=x)}d.length=u+1;for(let p=0,g=d.length;p<g;p++){let x=d[p];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Te=class i extends Ze{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,d=t/a,u=e/l,p=[],g=[],x=[],m=[];for(let f=0;f<h;f++){let b=f*u-o;for(let M=0;M<c;M++){let _=M*d-r;g.push(_,-b,0),x.push(0,0,1),m.push(M/a),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let b=0;b<a;b++){let M=b+c*f,_=b+c*(f+1),I=b+1+c*(f+1),A=b+1+c*f;p.push(M,_,A),p.push(_,I,A)}this.setIndex(p),this.setAttribute("position",new he(g,3)),this.setAttribute("normal",new he(x,3)),this.setAttribute("uv",new he(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Ku=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ju=`#ifdef USE_ALPHAHASH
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
#endif`,Qu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ju=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,td=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ed=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,nd=`#ifdef USE_AOMAP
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
#endif`,id=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,sd=`#ifdef USE_BATCHING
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
#endif`,rd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ad=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,od=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ld=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,cd=`#ifdef USE_IRIDESCENCE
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
#endif`,hd=`#ifdef USE_BUMPMAP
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
#endif`,ud=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,dd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,fd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,pd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,md=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,gd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,xd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,_d=`#if defined( USE_COLOR_ALPHA )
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
#endif`,vd=`#define PI 3.141592653589793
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
} // validated`,yd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Md=`vec3 transformedNormal = objectNormal;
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
#endif`,bd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Sd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ed=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Td=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,wd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ad=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Rd=`#ifdef USE_ENVMAP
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
#endif`,Cd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Pd=`#ifdef USE_ENVMAP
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
#endif`,Id=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ld=`#ifdef USE_ENVMAP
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
#endif`,Dd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ud=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Nd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Fd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Bd=`#ifdef USE_GRADIENTMAP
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
}`,Od=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,zd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,kd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Hd=`uniform bool receiveShadow;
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
#endif`,Vd=`#ifdef USE_ENVMAP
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
#endif`,Gd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Wd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Xd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,qd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Yd=`PhysicalMaterial material;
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
#endif`,Zd=`struct PhysicalMaterial {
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
}`,$d=`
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
#endif`,Kd=`#if defined( RE_IndirectDiffuse )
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
#endif`,Jd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Qd=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,jd=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ef=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,nf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,sf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,rf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,af=`#if defined( USE_POINTS_UV )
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
#endif`,of=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,lf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,cf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,hf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,uf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,df=`#ifdef USE_MORPHTARGETS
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
#endif`,ff=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,mf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,gf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_f=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,vf=`#ifdef USE_NORMALMAP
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
#endif`,yf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Mf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,bf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Sf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ef=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Tf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,wf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Af=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Rf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Cf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Pf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,If=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Lf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Df=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Uf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Nf=`float getShadowMask() {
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
}`,Ff=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Bf=`#ifdef USE_SKINNING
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
#endif`,Of=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,zf=`#ifdef USE_SKINNING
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
#endif`,kf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Hf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Vf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Gf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Wf=`#ifdef USE_TRANSMISSION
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
#endif`,Xf=`#ifdef USE_TRANSMISSION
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
#endif`,qf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$f=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Kf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Jf=`uniform sampler2D t2D;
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
}`,Qf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jf=`#ifdef ENVMAP_TYPE_CUBE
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
}`,tp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ep=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,np=`#include <common>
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
}`,ip=`#if DEPTH_PACKING == 3200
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
}`,sp=`#define DISTANCE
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
}`,rp=`#define DISTANCE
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
}`,ap=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,op=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lp=`uniform float scale;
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
}`,cp=`uniform vec3 diffuse;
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
}`,hp=`#include <common>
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
}`,up=`uniform vec3 diffuse;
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
}`,dp=`#define LAMBERT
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
}`,fp=`#define LAMBERT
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
}`,pp=`#define MATCAP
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
}`,mp=`#define MATCAP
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
}`,gp=`#define NORMAL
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
}`,xp=`#define NORMAL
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
}`,_p=`#define PHONG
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
}`,vp=`#define PHONG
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
}`,yp=`#define STANDARD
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
}`,Mp=`#define STANDARD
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
}`,bp=`#define TOON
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
}`,Sp=`#define TOON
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
}`,Ep=`uniform float size;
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
}`,Tp=`uniform vec3 diffuse;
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
}`,wp=`#include <common>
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
}`,Ap=`uniform vec3 color;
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
}`,Rp=`uniform float rotation;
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
}`,Cp=`uniform vec3 diffuse;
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
}`,Kt={alphahash_fragment:Ku,alphahash_pars_fragment:Ju,alphamap_fragment:Qu,alphamap_pars_fragment:ju,alphatest_fragment:td,alphatest_pars_fragment:ed,aomap_fragment:nd,aomap_pars_fragment:id,batching_pars_vertex:sd,batching_vertex:rd,begin_vertex:ad,beginnormal_vertex:od,bsdfs:ld,iridescence_fragment:cd,bumpmap_pars_fragment:hd,clipping_planes_fragment:ud,clipping_planes_pars_fragment:dd,clipping_planes_pars_vertex:fd,clipping_planes_vertex:pd,color_fragment:md,color_pars_fragment:gd,color_pars_vertex:xd,color_vertex:_d,common:vd,cube_uv_reflection_fragment:yd,defaultnormal_vertex:Md,displacementmap_pars_vertex:bd,displacementmap_vertex:Sd,emissivemap_fragment:Ed,emissivemap_pars_fragment:Td,colorspace_fragment:wd,colorspace_pars_fragment:Ad,envmap_fragment:Rd,envmap_common_pars_fragment:Cd,envmap_pars_fragment:Pd,envmap_pars_vertex:Id,envmap_physical_pars_fragment:Vd,envmap_vertex:Ld,fog_vertex:Dd,fog_pars_vertex:Ud,fog_fragment:Nd,fog_pars_fragment:Fd,gradientmap_pars_fragment:Bd,lightmap_pars_fragment:Od,lights_lambert_fragment:zd,lights_lambert_pars_fragment:kd,lights_pars_begin:Hd,lights_toon_fragment:Gd,lights_toon_pars_fragment:Wd,lights_phong_fragment:Xd,lights_phong_pars_fragment:qd,lights_physical_fragment:Yd,lights_physical_pars_fragment:Zd,lights_fragment_begin:$d,lights_fragment_maps:Kd,lights_fragment_end:Jd,logdepthbuf_fragment:Qd,logdepthbuf_pars_fragment:jd,logdepthbuf_pars_vertex:tf,logdepthbuf_vertex:ef,map_fragment:nf,map_pars_fragment:sf,map_particle_fragment:rf,map_particle_pars_fragment:af,metalnessmap_fragment:of,metalnessmap_pars_fragment:lf,morphinstance_vertex:cf,morphcolor_vertex:hf,morphnormal_vertex:uf,morphtarget_pars_vertex:df,morphtarget_vertex:ff,normal_fragment_begin:pf,normal_fragment_maps:mf,normal_pars_fragment:gf,normal_pars_vertex:xf,normal_vertex:_f,normalmap_pars_fragment:vf,clearcoat_normal_fragment_begin:yf,clearcoat_normal_fragment_maps:Mf,clearcoat_pars_fragment:bf,iridescence_pars_fragment:Sf,opaque_fragment:Ef,packing:Tf,premultiplied_alpha_fragment:wf,project_vertex:Af,dithering_fragment:Rf,dithering_pars_fragment:Cf,roughnessmap_fragment:Pf,roughnessmap_pars_fragment:If,shadowmap_pars_fragment:Lf,shadowmap_pars_vertex:Df,shadowmap_vertex:Uf,shadowmask_pars_fragment:Nf,skinbase_vertex:Ff,skinning_pars_vertex:Bf,skinning_vertex:Of,skinnormal_vertex:zf,specularmap_fragment:kf,specularmap_pars_fragment:Hf,tonemapping_fragment:Vf,tonemapping_pars_fragment:Gf,transmission_fragment:Wf,transmission_pars_fragment:Xf,uv_pars_fragment:qf,uv_pars_vertex:Yf,uv_vertex:Zf,worldpos_vertex:$f,background_vert:Kf,background_frag:Jf,backgroundCube_vert:Qf,backgroundCube_frag:jf,cube_vert:tp,cube_frag:ep,depth_vert:np,depth_frag:ip,distanceRGBA_vert:sp,distanceRGBA_frag:rp,equirect_vert:ap,equirect_frag:op,linedashed_vert:lp,linedashed_frag:cp,meshbasic_vert:hp,meshbasic_frag:up,meshlambert_vert:dp,meshlambert_frag:fp,meshmatcap_vert:pp,meshmatcap_frag:mp,meshnormal_vert:gp,meshnormal_frag:xp,meshphong_vert:_p,meshphong_frag:vp,meshphysical_vert:yp,meshphysical_frag:Mp,meshtoon_vert:bp,meshtoon_frag:Sp,points_vert:Ep,points_frag:Tp,shadow_vert:wp,shadow_frag:Ap,sprite_vert:Rp,sprite_frag:Cp},gt={common:{diffuse:{value:new jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new Wt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new jt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new jt(16777215)},opacity:{value:1},center:{value:new Wt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},Mn={basic:{uniforms:He([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.fog]),vertexShader:Kt.meshbasic_vert,fragmentShader:Kt.meshbasic_frag},lambert:{uniforms:He([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new jt(0)}}]),vertexShader:Kt.meshlambert_vert,fragmentShader:Kt.meshlambert_frag},phong:{uniforms:He([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new jt(0)},specular:{value:new jt(1118481)},shininess:{value:30}}]),vertexShader:Kt.meshphong_vert,fragmentShader:Kt.meshphong_frag},standard:{uniforms:He([gt.common,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.roughnessmap,gt.metalnessmap,gt.fog,gt.lights,{emissive:{value:new jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag},toon:{uniforms:He([gt.common,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.gradientmap,gt.fog,gt.lights,{emissive:{value:new jt(0)}}]),vertexShader:Kt.meshtoon_vert,fragmentShader:Kt.meshtoon_frag},matcap:{uniforms:He([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,{matcap:{value:null}}]),vertexShader:Kt.meshmatcap_vert,fragmentShader:Kt.meshmatcap_frag},points:{uniforms:He([gt.points,gt.fog]),vertexShader:Kt.points_vert,fragmentShader:Kt.points_frag},dashed:{uniforms:He([gt.common,gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Kt.linedashed_vert,fragmentShader:Kt.linedashed_frag},depth:{uniforms:He([gt.common,gt.displacementmap]),vertexShader:Kt.depth_vert,fragmentShader:Kt.depth_frag},normal:{uniforms:He([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,{opacity:{value:1}}]),vertexShader:Kt.meshnormal_vert,fragmentShader:Kt.meshnormal_frag},sprite:{uniforms:He([gt.sprite,gt.fog]),vertexShader:Kt.sprite_vert,fragmentShader:Kt.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Kt.background_vert,fragmentShader:Kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:Kt.backgroundCube_vert,fragmentShader:Kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Kt.cube_vert,fragmentShader:Kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Kt.equirect_vert,fragmentShader:Kt.equirect_frag},distanceRGBA:{uniforms:He([gt.common,gt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Kt.distanceRGBA_vert,fragmentShader:Kt.distanceRGBA_frag},shadow:{uniforms:He([gt.lights,gt.fog,{color:{value:new jt(0)},opacity:{value:1}}]),vertexShader:Kt.shadow_vert,fragmentShader:Kt.shadow_frag}};Mn.physical={uniforms:He([Mn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new Wt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new Wt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new jt(0)},specularColor:{value:new jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new Wt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag};var cr={r:0,b:0,g:0},ci=new an,Pp=new Ee;function Ip(i,t,e,n,s,r,o){let a=new jt(0),l=r===!0?0:1,c,h,d=null,u=0,p=null;function g(b){let M=b.isScene===!0?b.background:null;return M&&M.isTexture&&(M=(b.backgroundBlurriness>0?e:t).get(M)),M}function x(b){let M=!1,_=g(b);_===null?f(a,l):_&&_.isColor&&(f(_,1),M=!0);let I=i.xr.getEnvironmentBlendMode();I==="additive"?n.buffers.color.setClear(0,0,0,1,o):I==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(b,M){let _=g(M);_&&(_.isCubeTexture||_.mapping===Br)?(h===void 0&&(h=new rt(new Qt(1,1,1),new on({name:"BackgroundCubeMaterial",uniforms:Ki(Mn.backgroundCube.uniforms),vertexShader:Mn.backgroundCube.vertexShader,fragmentShader:Mn.backgroundCube.fragmentShader,side:ze,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(I,A,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ci.copy(M.backgroundRotation),ci.x*=-1,ci.y*=-1,ci.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(ci.y*=-1,ci.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Pp.makeRotationFromEuler(ci)),h.material.toneMapped=ie.getTransfer(_.colorSpace)!==fe,(d!==_||u!==_.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,d=_,u=_.version,p=i.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new rt(new Te(2,2),new on({name:"BackgroundMaterial",uniforms:Ki(Mn.background.uniforms),vertexShader:Mn.background.vertexShader,fragmentShader:Mn.background.fragmentShader,side:ti,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=ie.getTransfer(_.colorSpace)!==fe,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(d!==_||u!==_.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,d=_,u=_.version,p=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function f(b,M){b.getRGB(cr,th(i)),n.buffers.color.setClear(cr.r,cr.g,cr.b,M,o)}return{getClearColor:function(){return a},setClearColor:function(b,M=1){a.set(b),l=M,f(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,f(a,l)},render:x,addToRenderList:m}}function Lp(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(v,C,O,k,Y){let et=!1,X=d(k,O,C);r!==X&&(r=X,c(r.object)),et=p(v,k,O,Y),et&&g(v,k,O,Y),Y!==null&&t.update(Y,i.ELEMENT_ARRAY_BUFFER),(et||o)&&(o=!1,_(v,C,O,k),Y!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(Y).buffer))}function l(){return i.createVertexArray()}function c(v){return i.bindVertexArray(v)}function h(v){return i.deleteVertexArray(v)}function d(v,C,O){let k=O.wireframe===!0,Y=n[v.id];Y===void 0&&(Y={},n[v.id]=Y);let et=Y[C.id];et===void 0&&(et={},Y[C.id]=et);let X=et[k];return X===void 0&&(X=u(l()),et[k]=X),X}function u(v){let C=[],O=[],k=[];for(let Y=0;Y<e;Y++)C[Y]=0,O[Y]=0,k[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:O,attributeDivisors:k,object:v,attributes:{},index:null}}function p(v,C,O,k){let Y=r.attributes,et=C.attributes,X=0,at=O.getAttributes();for(let q in at)if(at[q].location>=0){let xt=Y[q],Rt=et[q];if(Rt===void 0&&(q==="instanceMatrix"&&v.instanceMatrix&&(Rt=v.instanceMatrix),q==="instanceColor"&&v.instanceColor&&(Rt=v.instanceColor)),xt===void 0||xt.attribute!==Rt||Rt&&xt.data!==Rt.data)return!0;X++}return r.attributesNum!==X||r.index!==k}function g(v,C,O,k){let Y={},et=C.attributes,X=0,at=O.getAttributes();for(let q in at)if(at[q].location>=0){let xt=et[q];xt===void 0&&(q==="instanceMatrix"&&v.instanceMatrix&&(xt=v.instanceMatrix),q==="instanceColor"&&v.instanceColor&&(xt=v.instanceColor));let Rt={};Rt.attribute=xt,xt&&xt.data&&(Rt.data=xt.data),Y[q]=Rt,X++}r.attributes=Y,r.attributesNum=X,r.index=k}function x(){let v=r.newAttributes;for(let C=0,O=v.length;C<O;C++)v[C]=0}function m(v){f(v,0)}function f(v,C){let O=r.newAttributes,k=r.enabledAttributes,Y=r.attributeDivisors;O[v]=1,k[v]===0&&(i.enableVertexAttribArray(v),k[v]=1),Y[v]!==C&&(i.vertexAttribDivisor(v,C),Y[v]=C)}function b(){let v=r.newAttributes,C=r.enabledAttributes;for(let O=0,k=C.length;O<k;O++)C[O]!==v[O]&&(i.disableVertexAttribArray(O),C[O]=0)}function M(v,C,O,k,Y,et,X){X===!0?i.vertexAttribIPointer(v,C,O,Y,et):i.vertexAttribPointer(v,C,O,k,Y,et)}function _(v,C,O,k){x();let Y=k.attributes,et=O.getAttributes(),X=C.defaultAttributeValues;for(let at in et){let q=et[at];if(q.location>=0){let ht=Y[at];if(ht===void 0&&(at==="instanceMatrix"&&v.instanceMatrix&&(ht=v.instanceMatrix),at==="instanceColor"&&v.instanceColor&&(ht=v.instanceColor)),ht!==void 0){let xt=ht.normalized,Rt=ht.itemSize,Ht=t.get(ht);if(Ht===void 0)continue;let te=Ht.buffer,Q=Ht.type,lt=Ht.bytesPerElement,Ct=Q===i.INT||Q===i.UNSIGNED_INT||ht.gpuType===jo;if(ht.isInterleavedBufferAttribute){let pt=ht.data,Nt=pt.stride,Ot=ht.offset;if(pt.isInstancedInterleavedBuffer){for(let St=0;St<q.locationSize;St++)f(q.location+St,pt.meshPerAttribute);v.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let St=0;St<q.locationSize;St++)m(q.location+St);i.bindBuffer(i.ARRAY_BUFFER,te);for(let St=0;St<q.locationSize;St++)M(q.location+St,Rt/q.locationSize,Q,xt,Nt*lt,(Ot+Rt/q.locationSize*St)*lt,Ct)}else{if(ht.isInstancedBufferAttribute){for(let pt=0;pt<q.locationSize;pt++)f(q.location+pt,ht.meshPerAttribute);v.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let pt=0;pt<q.locationSize;pt++)m(q.location+pt);i.bindBuffer(i.ARRAY_BUFFER,te);for(let pt=0;pt<q.locationSize;pt++)M(q.location+pt,Rt/q.locationSize,Q,xt,Rt*lt,Rt/q.locationSize*pt*lt,Ct)}}else if(X!==void 0){let xt=X[at];if(xt!==void 0)switch(xt.length){case 2:i.vertexAttrib2fv(q.location,xt);break;case 3:i.vertexAttrib3fv(q.location,xt);break;case 4:i.vertexAttrib4fv(q.location,xt);break;default:i.vertexAttrib1fv(q.location,xt)}}}}b()}function I(){P();for(let v in n){let C=n[v];for(let O in C){let k=C[O];for(let Y in k)h(k[Y].object),delete k[Y];delete C[O]}delete n[v]}}function A(v){if(n[v.id]===void 0)return;let C=n[v.id];for(let O in C){let k=C[O];for(let Y in k)h(k[Y].object),delete k[Y];delete C[O]}delete n[v.id]}function R(v){for(let C in n){let O=n[C];if(O[v.id]===void 0)continue;let k=O[v.id];for(let Y in k)h(k[Y].object),delete k[Y];delete O[v.id]}}function P(){S(),o=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:S,dispose:I,releaseStatesOfGeometry:A,releaseStatesOfProgram:R,initAttributes:x,enableAttribute:m,disableUnusedAttributes:b}}function Dp(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,d){d!==0&&(i.drawArraysInstanced(n,c,h,d),e.update(h,n,d))}function a(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let p=0;for(let g=0;g<d;g++)p+=h[g];e.update(p,n,1)}function l(c,h,d,u){if(d===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)o(c[g],h[g],u[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,d);let g=0;for(let x=0;x<d;x++)g+=h[x]*u[x];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Up(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let R=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==mn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let P=R===Ps&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==On&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Nn&&!P)}function l(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),I=g>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:b,maxVaryings:M,maxFragmentUniforms:_,vertexTextures:I,maxSamples:A}}function Np(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Un,a=new Zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let p=d.length!==0||u||n!==0||s;return s=u,n=d.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,p){let g=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,f=i.get(d);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let b=r?0:n,M=b*4,_=f.clippingState||null;l.value=_,_=h(g,u,M,p);for(let I=0;I!==M;++I)_[I]=e[I];f.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,p,g){let x=d!==null?d.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let f=p+x*4,b=u.matrixWorldInverse;a.getNormalMatrix(b),(m===null||m.length<f)&&(m=new Float32Array(f));for(let M=0,_=p;M!==x;++M,_+=4)o.copy(d[M]).applyMatrix4(b,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function Fp(i){let t=new WeakMap;function e(o,a){return a===Wa?o.mapping=qi:a===Xa&&(o.mapping=Yi),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Wa||a===Xa)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Ao(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Rr=class extends wr{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ki=4,hc=[.125,.215,.35,.446,.526,.582],pi=20,Aa=new Rr,uc=new jt,Ra=null,Ca=0,Pa=0,Ia=!1,ui=(1+Math.sqrt(5))/2,zi=1/ui,dc=[new D(-ui,zi,0),new D(ui,zi,0),new D(-zi,0,ui),new D(zi,0,ui),new D(0,ui,-zi),new D(0,ui,zi),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],Cr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Ra=this._renderer.getRenderTarget(),Ca=this._renderer.getActiveCubeFace(),Pa=this._renderer.getActiveMipmapLevel(),Ia=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=mc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=pc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ra,Ca,Pa),this._renderer.xr.enabled=Ia,t.scissorTest=!1,hr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===qi||t.mapping===Yi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ra=this._renderer.getRenderTarget(),Ca=this._renderer.getActiveCubeFace(),Pa=this._renderer.getActiveMipmapLevel(),Ia=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:bn,minFilter:bn,generateMipmaps:!1,type:Ps,format:mn,colorSpace:ns,depthBuffer:!1},s=fc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=fc(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Bp(r)),this._blurMaterial=Op(r,t,e)}return s}_compileMaterial(t){let e=new rt(this._lodPlanes[0],t);this._renderer.compile(e,Aa)}_sceneToCubeUV(t,e,n,s){let a=new De(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(uc),h.toneMapping=jn,h.autoClear=!1;let p=new Ft({name:"PMREM.Background",side:ze,depthWrite:!1,depthTest:!1}),g=new rt(new Qt,p),x=!1,m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,x=!0):(p.color.copy(uc),x=!0);for(let f=0;f<6;f++){let b=f%3;b===0?(a.up.set(0,l[f],0),a.lookAt(c[f],0,0)):b===1?(a.up.set(0,0,l[f]),a.lookAt(0,c[f],0)):(a.up.set(0,l[f],0),a.lookAt(0,0,c[f]));let M=this._cubeSize;hr(s,b*M,f>2?M:0,M,M),h.setRenderTarget(s),x&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=u,h.autoClear=d,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===qi||t.mapping===Yi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=mc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=pc());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new rt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;hr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Aa)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=dc[(s-r-1)%dc.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new rt(this._lodPlanes[s],c),u=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*pi-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):pi;m>pi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${pi}`);let f=[],b=0;for(let R=0;R<pi;++R){let P=R/x,S=Math.exp(-P*P/2);f.push(S),R===0?b+=S:R<m&&(b+=2*S)}for(let R=0;R<f.length;R++)f[R]=f[R]/b;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=f,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:M}=this;u.dTheta.value=g,u.mipInt.value=M-n;let _=this._sizeLods[s],I=3*_*(s>M-ki?s-M+ki:0),A=4*(this._cubeSize-_);hr(e,I,A,3*_,2*_),l.setRenderTarget(e),l.render(d,Aa)}};function Bp(i){let t=[],e=[],n=[],s=i,r=i-ki+1+hc.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-ki?l=hc[o-i+ki-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],p=6,g=6,x=3,m=2,f=1,b=new Float32Array(x*g*p),M=new Float32Array(m*g*p),_=new Float32Array(f*g*p);for(let A=0;A<p;A++){let R=A%3*2/3-1,P=A>2?0:-1,S=[R,P,0,R+2/3,P,0,R+2/3,P+1,0,R,P,0,R+2/3,P+1,0,R,P+1,0];b.set(S,x*g*A),M.set(u,m*g*A);let v=[A,A,A,A,A,A];_.set(v,f*g*A)}let I=new Ze;I.setAttribute("position",new rn(b,x)),I.setAttribute("uv",new rn(M,m)),I.setAttribute("faceIndex",new rn(_,f)),t.push(I),s>ki&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function fc(i,t,e){let n=new zn(i,t,e);return n.texture.mapping=Br,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function hr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Op(i,t,e){let n=new Float32Array(pi),s=new D(0,1,0);return new on({name:"SphericalGaussianBlur",defines:{n:pi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:rl(),fragmentShader:`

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
		`,blending:Qn,depthTest:!1,depthWrite:!1})}function pc(){return new on({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:rl(),fragmentShader:`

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
		`,blending:Qn,depthTest:!1,depthWrite:!1})}function mc(){return new on({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:rl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Qn,depthTest:!1,depthWrite:!1})}function rl(){return`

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
	`}function zp(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Wa||l===Xa,h=l===qi||l===Yi;if(c||h){let d=t.get(a),u=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new Cr(i)),d=c?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{let p=a.image;return c&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new Cr(i)),d=c?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function kp(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ys("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Hp(i,t,e,n){let s={},r=new WeakMap;function o(d){let u=d.target;u.index!==null&&t.remove(u.index);for(let g in u.attributes)t.remove(u.attributes[g]);for(let g in u.morphAttributes){let x=u.morphAttributes[g];for(let m=0,f=x.length;m<f;m++)t.remove(x[m])}u.removeEventListener("dispose",o),delete s[u.id];let p=r.get(u);p&&(t.remove(p),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(d,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function l(d){let u=d.attributes;for(let g in u)t.update(u[g],i.ARRAY_BUFFER);let p=d.morphAttributes;for(let g in p){let x=p[g];for(let m=0,f=x.length;m<f;m++)t.update(x[m],i.ARRAY_BUFFER)}}function c(d){let u=[],p=d.index,g=d.attributes.position,x=0;if(p!==null){let b=p.array;x=p.version;for(let M=0,_=b.length;M<_;M+=3){let I=b[M+0],A=b[M+1],R=b[M+2];u.push(I,A,A,R,R,I)}}else if(g!==void 0){let b=g.array;x=g.version;for(let M=0,_=b.length/3-1;M<_;M+=3){let I=M+0,A=M+1,R=M+2;u.push(I,A,A,R,R,I)}}else return;let m=new(Qc(u)?Tr:Er)(u,1);m.version=x;let f=r.get(d);f&&t.remove(f),r.set(d,m)}function h(d){let u=r.get(d);if(u){let p=d.index;p!==null&&u.version<p.version&&c(d)}else c(d);return r.get(d)}return{get:a,update:l,getWireframeAttribute:h}}function Vp(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,p){i.drawElements(n,p,r,u*o),e.update(p,n,1)}function c(u,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,u*o,g),e.update(p,n,g))}function h(u,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,u,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];e.update(m,n,1)}function d(u,p,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<u.length;f++)c(u[f]/o,p[f],x[f]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,u,0,x,0,g);let f=0;for(let b=0;b<g;b++)f+=p[b]*x[b];e.update(f,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function Gp(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Wp(i,t,e){let n=new WeakMap,s=new pe;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==d){let S=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",S)};u!==void 0&&u.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],M=0;p===!0&&(M=1),g===!0&&(M=2),x===!0&&(M=3);let _=a.attributes.position.count*M,I=1;_>t.maxTextureSize&&(I=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let A=new Float32Array(_*I*4*d),R=new br(A,_,I,d);R.type=Nn,R.needsUpdate=!0;let P=M*4;for(let v=0;v<d;v++){let C=m[v],O=f[v],k=b[v],Y=_*I*4*v;for(let et=0;et<C.count;et++){let X=et*P;p===!0&&(s.fromBufferAttribute(C,et),A[Y+X+0]=s.x,A[Y+X+1]=s.y,A[Y+X+2]=s.z,A[Y+X+3]=0),g===!0&&(s.fromBufferAttribute(O,et),A[Y+X+4]=s.x,A[Y+X+5]=s.y,A[Y+X+6]=s.z,A[Y+X+7]=0),x===!0&&(s.fromBufferAttribute(k,et),A[Y+X+8]=s.x,A[Y+X+9]=s.y,A[Y+X+10]=s.z,A[Y+X+11]=k.itemSize===4?s.w:1)}}u={count:d,texture:R,size:new Wt(_,I)},n.set(a,u),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let g=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Xp(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,d=t.get(l,h);if(s.get(d)!==c&&(t.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return d}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var Pr=class extends Qe{constructor(t,e,n,s,r,o,a,l,c,h=Vi){if(h!==Vi&&h!==$i)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Vi&&(n=xi),n===void 0&&h===$i&&(n=Zi),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:gn,this.minFilter=l!==void 0?l:gn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},nh=new Qe,gc=new Pr(1,1),ih=new br,sh=new Eo,rh=new Ar,xc=[],_c=[],vc=new Float32Array(16),yc=new Float32Array(9),Mc=new Float32Array(4);function is(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=xc[s];if(r===void 0&&(r=new Float32Array(s),xc[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Pe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ie(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function zr(i,t){let e=_c[t];e===void 0&&(e=new Int32Array(t),_c[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function qp(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Yp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;i.uniform2fv(this.addr,t),Ie(e,t)}}function Zp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Pe(e,t))return;i.uniform3fv(this.addr,t),Ie(e,t)}}function $p(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;i.uniform4fv(this.addr,t),Ie(e,t)}}function Kp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ie(e,t)}else{if(Pe(e,n))return;Mc.set(n),i.uniformMatrix2fv(this.addr,!1,Mc),Ie(e,n)}}function Jp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ie(e,t)}else{if(Pe(e,n))return;yc.set(n),i.uniformMatrix3fv(this.addr,!1,yc),Ie(e,n)}}function Qp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ie(e,t)}else{if(Pe(e,n))return;vc.set(n),i.uniformMatrix4fv(this.addr,!1,vc),Ie(e,n)}}function jp(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function tm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;i.uniform2iv(this.addr,t),Ie(e,t)}}function em(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;i.uniform3iv(this.addr,t),Ie(e,t)}}function nm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;i.uniform4iv(this.addr,t),Ie(e,t)}}function im(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function sm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;i.uniform2uiv(this.addr,t),Ie(e,t)}}function rm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;i.uniform3uiv(this.addr,t),Ie(e,t)}}function am(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;i.uniform4uiv(this.addr,t),Ie(e,t)}}function om(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(gc.compareFunction=Jc,r=gc):r=nh,e.setTexture2D(t||r,s)}function lm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||sh,s)}function cm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||rh,s)}function hm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||ih,s)}function um(i){switch(i){case 5126:return qp;case 35664:return Yp;case 35665:return Zp;case 35666:return $p;case 35674:return Kp;case 35675:return Jp;case 35676:return Qp;case 5124:case 35670:return jp;case 35667:case 35671:return tm;case 35668:case 35672:return em;case 35669:case 35673:return nm;case 5125:return im;case 36294:return sm;case 36295:return rm;case 36296:return am;case 35678:case 36198:case 36298:case 36306:case 35682:return om;case 35679:case 36299:case 36307:return lm;case 35680:case 36300:case 36308:case 36293:return cm;case 36289:case 36303:case 36311:case 36292:return hm}}function dm(i,t){i.uniform1fv(this.addr,t)}function fm(i,t){let e=is(t,this.size,2);i.uniform2fv(this.addr,e)}function pm(i,t){let e=is(t,this.size,3);i.uniform3fv(this.addr,e)}function mm(i,t){let e=is(t,this.size,4);i.uniform4fv(this.addr,e)}function gm(i,t){let e=is(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function xm(i,t){let e=is(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function _m(i,t){let e=is(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function vm(i,t){i.uniform1iv(this.addr,t)}function ym(i,t){i.uniform2iv(this.addr,t)}function Mm(i,t){i.uniform3iv(this.addr,t)}function bm(i,t){i.uniform4iv(this.addr,t)}function Sm(i,t){i.uniform1uiv(this.addr,t)}function Em(i,t){i.uniform2uiv(this.addr,t)}function Tm(i,t){i.uniform3uiv(this.addr,t)}function wm(i,t){i.uniform4uiv(this.addr,t)}function Am(i,t,e){let n=this.cache,s=t.length,r=zr(e,s);Pe(n,r)||(i.uniform1iv(this.addr,r),Ie(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||nh,r[o])}function Rm(i,t,e){let n=this.cache,s=t.length,r=zr(e,s);Pe(n,r)||(i.uniform1iv(this.addr,r),Ie(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||sh,r[o])}function Cm(i,t,e){let n=this.cache,s=t.length,r=zr(e,s);Pe(n,r)||(i.uniform1iv(this.addr,r),Ie(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||rh,r[o])}function Pm(i,t,e){let n=this.cache,s=t.length,r=zr(e,s);Pe(n,r)||(i.uniform1iv(this.addr,r),Ie(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||ih,r[o])}function Im(i){switch(i){case 5126:return dm;case 35664:return fm;case 35665:return pm;case 35666:return mm;case 35674:return gm;case 35675:return xm;case 35676:return _m;case 5124:case 35670:return vm;case 35667:case 35671:return ym;case 35668:case 35672:return Mm;case 35669:case 35673:return bm;case 5125:return Sm;case 36294:return Em;case 36295:return Tm;case 36296:return wm;case 35678:case 36198:case 36298:case 36306:case 35682:return Am;case 35679:case 36299:case 36307:return Rm;case 35680:case 36300:case 36308:case 36293:return Cm;case 36289:case 36303:case 36311:case 36292:return Pm}}var Ro=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=um(e.type)}},Co=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Im(e.type)}},Po=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},La=/(\w+)(\])?(\[|\.)?/g;function bc(i,t){i.seq.push(t),i.map[t.id]=t}function Lm(i,t,e){let n=i.name,s=n.length;for(La.lastIndex=0;;){let r=La.exec(n),o=La.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){bc(e,c===void 0?new Ro(a,i,t):new Co(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new Po(a),bc(e,d)),e=d}}}var Wi=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Lm(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Sc(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Dm=37297,Um=0;function Nm(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Ec=new Zt;function Fm(i){ie._getMatrix(Ec,ie.workingColorSpace,i);let t=`mat3( ${Ec.elements.map(e=>e.toFixed(4))} )`;switch(ie.getTransfer(i)){case Or:return[t,"LinearTransferOETF"];case fe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Tc(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Nm(i.getShaderSource(t),o)}else return s}function Bm(i,t){let e=Fm(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Om(i,t){let e;switch(t){case lu:e="Linear";break;case cu:e="Reinhard";break;case hu:e="Cineon";break;case uu:e="ACESFilmic";break;case fu:e="AgX";break;case pu:e="Neutral";break;case du:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ur=new D;function zm(){ie.getLuminanceCoefficients(ur);let i=ur.x.toFixed(4),t=ur.y.toFixed(4),e=ur.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function km(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ms).join(`
`)}function Hm(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Vm(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Ms(i){return i!==""}function wc(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ac(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Gm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Io(i){return i.replace(Gm,Xm)}var Wm=new Map;function Xm(i,t){let e=Kt[t];if(e===void 0){let n=Wm.get(t);if(n!==void 0)e=Kt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Io(e)}var qm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Rc(i){return i.replace(qm,Ym)}function Ym(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Cc(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Zm(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Bc?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Hh?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Dn&&(t="SHADOWMAP_TYPE_VSM"),t}function $m(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case qi:case Yi:t="ENVMAP_TYPE_CUBE";break;case Br:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Km(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Yi:t="ENVMAP_MODE_REFRACTION";break}return t}function Jm(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Oc:t="ENVMAP_BLENDING_MULTIPLY";break;case au:t="ENVMAP_BLENDING_MIX";break;case ou:t="ENVMAP_BLENDING_ADD";break}return t}function Qm(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function jm(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Zm(e),c=$m(e),h=Km(e),d=Jm(e),u=Qm(e),p=km(e),g=Hm(r),x=s.createProgram(),m,f,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ms).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ms).join(`
`),f.length>0&&(f+=`
`)):(m=[Cc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ms).join(`
`),f=[Cc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==jn?"#define TONE_MAPPING":"",e.toneMapping!==jn?Kt.tonemapping_pars_fragment:"",e.toneMapping!==jn?Om("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Kt.colorspace_pars_fragment,Bm("linearToOutputTexel",e.outputColorSpace),zm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ms).join(`
`)),o=Io(o),o=wc(o,e),o=Ac(o,e),a=Io(a),a=wc(a,e),a=Ac(a,e),o=Rc(o),a=Rc(a),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",e.glslVersion===Gl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Gl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let M=b+m+o,_=b+f+a,I=Sc(s,s.VERTEX_SHADER,M),A=Sc(s,s.FRAGMENT_SHADER,_);s.attachShader(x,I),s.attachShader(x,A),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function R(C){if(i.debug.checkShaderErrors){let O=s.getProgramInfoLog(x).trim(),k=s.getShaderInfoLog(I).trim(),Y=s.getShaderInfoLog(A).trim(),et=!0,X=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(et=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,I,A);else{let at=Tc(s,I,"vertex"),q=Tc(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+O+`
`+at+`
`+q)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(k===""||Y==="")&&(X=!1);X&&(C.diagnostics={runnable:et,programLog:O,vertexShader:{log:k,prefix:m},fragmentShader:{log:Y,prefix:f}})}s.deleteShader(I),s.deleteShader(A),P=new Wi(s,x),S=Vm(s,x)}let P;this.getUniforms=function(){return P===void 0&&R(this),P};let S;this.getAttributes=function(){return S===void 0&&R(this),S};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(x,Dm)),v},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Um++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=I,this.fragmentShader=A,this}var t0=0,Lo=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Do(t),e.set(t,n)),n}},Do=class{constructor(t){this.id=t0++,this.code=t,this.usedTimes=0}};function e0(i,t,e,n,s,r,o){let a=new Sr,l=new Lo,c=new Set,h=[],d=s.logarithmicDepthBuffer,u=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,v,C,O,k){let Y=O.fog,et=k.geometry,X=S.isMeshStandardMaterial?O.environment:null,at=(S.isMeshStandardMaterial?e:t).get(S.envMap||X),q=at&&at.mapping===Br?at.image.height:null,ht=g[S.type];S.precision!==null&&(p=s.getMaxPrecision(S.precision),p!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));let xt=et.morphAttributes.position||et.morphAttributes.normal||et.morphAttributes.color,Rt=xt!==void 0?xt.length:0,Ht=0;et.morphAttributes.position!==void 0&&(Ht=1),et.morphAttributes.normal!==void 0&&(Ht=2),et.morphAttributes.color!==void 0&&(Ht=3);let te,Q,lt,Ct;if(ht){let de=Mn[ht];te=de.vertexShader,Q=de.fragmentShader}else te=S.vertexShader,Q=S.fragmentShader,l.update(S),lt=l.getVertexShaderID(S),Ct=l.getFragmentShaderID(S);let pt=i.getRenderTarget(),Nt=i.state.buffers.depth.getReversed(),Ot=k.isInstancedMesh===!0,St=k.isBatchedMesh===!0,L=!!S.map,N=!!S.matcap,H=!!at,T=!!S.aoMap,K=!!S.lightMap,$=!!S.bumpMap,tt=!!S.normalMap,ot=!!S.displacementMap,Et=!!S.emissiveMap,mt=!!S.metalnessMap,w=!!S.roughnessMap,y=S.anisotropy>0,z=S.clearcoat>0,j=S.dispersion>0,it=S.iridescence>0,J=S.sheen>0,Dt=S.transmission>0,vt=y&&!!S.anisotropyMap,Tt=z&&!!S.clearcoatMap,ne=z&&!!S.clearcoatNormalMap,ut=z&&!!S.clearcoatRoughnessMap,wt=it&&!!S.iridescenceMap,zt=it&&!!S.iridescenceThicknessMap,Gt=J&&!!S.sheenColorMap,At=J&&!!S.sheenRoughnessMap,ee=!!S.specularMap,$t=!!S.specularColorMap,me=!!S.specularIntensityMap,U=Dt&&!!S.transmissionMap,_t=Dt&&!!S.thicknessMap,Z=!!S.gradientMap,nt=!!S.alphaMap,bt=S.alphaTest>0,yt=!!S.alphaHash,qt=!!S.extensions,Se=jn;S.toneMapped&&(pt===null||pt.isXRRenderTarget===!0)&&(Se=i.toneMapping);let Fe={shaderID:ht,shaderType:S.type,shaderName:S.name,vertexShader:te,fragmentShader:Q,defines:S.defines,customVertexShaderID:lt,customFragmentShaderID:Ct,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,batching:St,batchingColor:St&&k._colorsTexture!==null,instancing:Ot,instancingColor:Ot&&k.instanceColor!==null,instancingMorph:Ot&&k.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:pt===null?i.outputColorSpace:pt.isXRRenderTarget===!0?pt.texture.colorSpace:ns,alphaToCoverage:!!S.alphaToCoverage,map:L,matcap:N,envMap:H,envMapMode:H&&at.mapping,envMapCubeUVHeight:q,aoMap:T,lightMap:K,bumpMap:$,normalMap:tt,displacementMap:u&&ot,emissiveMap:Et,normalMapObjectSpace:tt&&S.normalMapType===_u,normalMapTangentSpace:tt&&S.normalMapType===Kc,metalnessMap:mt,roughnessMap:w,anisotropy:y,anisotropyMap:vt,clearcoat:z,clearcoatMap:Tt,clearcoatNormalMap:ne,clearcoatRoughnessMap:ut,dispersion:j,iridescence:it,iridescenceMap:wt,iridescenceThicknessMap:zt,sheen:J,sheenColorMap:Gt,sheenRoughnessMap:At,specularMap:ee,specularColorMap:$t,specularIntensityMap:me,transmission:Dt,transmissionMap:U,thicknessMap:_t,gradientMap:Z,opaque:S.transparent===!1&&S.blending===Hi&&S.alphaToCoverage===!1,alphaMap:nt,alphaTest:bt,alphaHash:yt,combine:S.combine,mapUv:L&&x(S.map.channel),aoMapUv:T&&x(S.aoMap.channel),lightMapUv:K&&x(S.lightMap.channel),bumpMapUv:$&&x(S.bumpMap.channel),normalMapUv:tt&&x(S.normalMap.channel),displacementMapUv:ot&&x(S.displacementMap.channel),emissiveMapUv:Et&&x(S.emissiveMap.channel),metalnessMapUv:mt&&x(S.metalnessMap.channel),roughnessMapUv:w&&x(S.roughnessMap.channel),anisotropyMapUv:vt&&x(S.anisotropyMap.channel),clearcoatMapUv:Tt&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:ne&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ut&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:wt&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:zt&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:Gt&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:At&&x(S.sheenRoughnessMap.channel),specularMapUv:ee&&x(S.specularMap.channel),specularColorMapUv:$t&&x(S.specularColorMap.channel),specularIntensityMapUv:me&&x(S.specularIntensityMap.channel),transmissionMapUv:U&&x(S.transmissionMap.channel),thicknessMapUv:_t&&x(S.thicknessMap.channel),alphaMapUv:nt&&x(S.alphaMap.channel),vertexTangents:!!et.attributes.tangent&&(tt||y),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!et.attributes.color&&et.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!et.attributes.uv&&(L||nt),fog:!!Y,useFog:S.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Nt,skinning:k.isSkinnedMesh===!0,morphTargets:et.morphAttributes.position!==void 0,morphNormals:et.morphAttributes.normal!==void 0,morphColors:et.morphAttributes.color!==void 0,morphTargetsCount:Rt,morphTextureStride:Ht,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:Se,decodeVideoTexture:L&&S.map.isVideoTexture===!0&&ie.getTransfer(S.map.colorSpace)===fe,decodeVideoTextureEmissive:Et&&S.emissiveMap.isVideoTexture===!0&&ie.getTransfer(S.emissiveMap.colorSpace)===fe,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===be,flipSided:S.side===ze,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:qt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qt&&S.extensions.multiDraw===!0||St)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Fe.vertexUv1s=c.has(1),Fe.vertexUv2s=c.has(2),Fe.vertexUv3s=c.has(3),c.clear(),Fe}function f(S){let v=[];if(S.shaderID?v.push(S.shaderID):(v.push(S.customVertexShaderID),v.push(S.customFragmentShaderID)),S.defines!==void 0)for(let C in S.defines)v.push(C),v.push(S.defines[C]);return S.isRawShaderMaterial===!1&&(b(v,S),M(v,S),v.push(i.outputColorSpace)),v.push(S.customProgramCacheKey),v.join()}function b(S,v){S.push(v.precision),S.push(v.outputColorSpace),S.push(v.envMapMode),S.push(v.envMapCubeUVHeight),S.push(v.mapUv),S.push(v.alphaMapUv),S.push(v.lightMapUv),S.push(v.aoMapUv),S.push(v.bumpMapUv),S.push(v.normalMapUv),S.push(v.displacementMapUv),S.push(v.emissiveMapUv),S.push(v.metalnessMapUv),S.push(v.roughnessMapUv),S.push(v.anisotropyMapUv),S.push(v.clearcoatMapUv),S.push(v.clearcoatNormalMapUv),S.push(v.clearcoatRoughnessMapUv),S.push(v.iridescenceMapUv),S.push(v.iridescenceThicknessMapUv),S.push(v.sheenColorMapUv),S.push(v.sheenRoughnessMapUv),S.push(v.specularMapUv),S.push(v.specularColorMapUv),S.push(v.specularIntensityMapUv),S.push(v.transmissionMapUv),S.push(v.thicknessMapUv),S.push(v.combine),S.push(v.fogExp2),S.push(v.sizeAttenuation),S.push(v.morphTargetsCount),S.push(v.morphAttributeCount),S.push(v.numDirLights),S.push(v.numPointLights),S.push(v.numSpotLights),S.push(v.numSpotLightMaps),S.push(v.numHemiLights),S.push(v.numRectAreaLights),S.push(v.numDirLightShadows),S.push(v.numPointLightShadows),S.push(v.numSpotLightShadows),S.push(v.numSpotLightShadowsWithMaps),S.push(v.numLightProbes),S.push(v.shadowMapType),S.push(v.toneMapping),S.push(v.numClippingPlanes),S.push(v.numClipIntersection),S.push(v.depthPacking)}function M(S,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reverseDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),S.push(a.mask)}function _(S){let v=g[S.type],C;if(v){let O=Mn[v];C=Wu.clone(O.uniforms)}else C=S.uniforms;return C}function I(S,v){let C;for(let O=0,k=h.length;O<k;O++){let Y=h[O];if(Y.cacheKey===v){C=Y,++C.usedTimes;break}}return C===void 0&&(C=new jm(i,v,S,r),h.push(C)),C}function A(S){if(--S.usedTimes===0){let v=h.indexOf(S);h[v]=h[h.length-1],h.pop(),S.destroy()}}function R(S){l.remove(S)}function P(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:_,acquireProgram:I,releaseProgram:A,releaseShaderCache:R,programs:h,dispose:P}}function n0(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function i0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Pc(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Ic(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d,u,p,g,x,m){let f=i[t];return f===void 0?(f={id:d.id,object:d,geometry:u,material:p,groupOrder:g,renderOrder:d.renderOrder,z:x,group:m},i[t]=f):(f.id=d.id,f.object=d,f.geometry=u,f.material=p,f.groupOrder=g,f.renderOrder=d.renderOrder,f.z=x,f.group=m),t++,f}function a(d,u,p,g,x,m){let f=o(d,u,p,g,x,m);p.transmission>0?n.push(f):p.transparent===!0?s.push(f):e.push(f)}function l(d,u,p,g,x,m){let f=o(d,u,p,g,x,m);p.transmission>0?n.unshift(f):p.transparent===!0?s.unshift(f):e.unshift(f)}function c(d,u){e.length>1&&e.sort(d||i0),n.length>1&&n.sort(u||Pc),s.length>1&&s.sort(u||Pc)}function h(){for(let d=t,u=i.length;d<u;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function s0(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Ic,i.set(n,[o])):s>=r.length?(o=new Ic,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function r0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new jt};break;case"SpotLight":e={position:new D,direction:new D,color:new jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new jt,groundColor:new jt};break;case"RectAreaLight":e={color:new jt,position:new D,halfWidth:new D,halfHeight:new D};break}return i[t.id]=e,e}}}function a0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var o0=0;function l0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function c0(i){let t=new r0,e=a0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);let s=new D,r=new Ee,o=new Ee;function a(c){let h=0,d=0,u=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let p=0,g=0,x=0,m=0,f=0,b=0,M=0,_=0,I=0,A=0,R=0;c.sort(l0);for(let S=0,v=c.length;S<v;S++){let C=c[S],O=C.color,k=C.intensity,Y=C.distance,et=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=O.r*k,d+=O.g*k,u+=O.b*k;else if(C.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(C.sh.coefficients[X],k);R++}else if(C.isDirectionalLight){let X=t.get(C);if(X.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let at=C.shadow,q=e.get(C);q.shadowIntensity=at.intensity,q.shadowBias=at.bias,q.shadowNormalBias=at.normalBias,q.shadowRadius=at.radius,q.shadowMapSize=at.mapSize,n.directionalShadow[p]=q,n.directionalShadowMap[p]=et,n.directionalShadowMatrix[p]=C.shadow.matrix,b++}n.directional[p]=X,p++}else if(C.isSpotLight){let X=t.get(C);X.position.setFromMatrixPosition(C.matrixWorld),X.color.copy(O).multiplyScalar(k),X.distance=Y,X.coneCos=Math.cos(C.angle),X.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),X.decay=C.decay,n.spot[x]=X;let at=C.shadow;if(C.map&&(n.spotLightMap[I]=C.map,I++,at.updateMatrices(C),C.castShadow&&A++),n.spotLightMatrix[x]=at.matrix,C.castShadow){let q=e.get(C);q.shadowIntensity=at.intensity,q.shadowBias=at.bias,q.shadowNormalBias=at.normalBias,q.shadowRadius=at.radius,q.shadowMapSize=at.mapSize,n.spotShadow[x]=q,n.spotShadowMap[x]=et,_++}x++}else if(C.isRectAreaLight){let X=t.get(C);X.color.copy(O).multiplyScalar(k),X.halfWidth.set(C.width*.5,0,0),X.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=X,m++}else if(C.isPointLight){let X=t.get(C);if(X.color.copy(C.color).multiplyScalar(C.intensity),X.distance=C.distance,X.decay=C.decay,C.castShadow){let at=C.shadow,q=e.get(C);q.shadowIntensity=at.intensity,q.shadowBias=at.bias,q.shadowNormalBias=at.normalBias,q.shadowRadius=at.radius,q.shadowMapSize=at.mapSize,q.shadowCameraNear=at.camera.near,q.shadowCameraFar=at.camera.far,n.pointShadow[g]=q,n.pointShadowMap[g]=et,n.pointShadowMatrix[g]=C.shadow.matrix,M++}n.point[g]=X,g++}else if(C.isHemisphereLight){let X=t.get(C);X.skyColor.copy(C.color).multiplyScalar(k),X.groundColor.copy(C.groundColor).multiplyScalar(k),n.hemi[f]=X,f++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=gt.LTC_FLOAT_1,n.rectAreaLTC2=gt.LTC_FLOAT_2):(n.rectAreaLTC1=gt.LTC_HALF_1,n.rectAreaLTC2=gt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let P=n.hash;(P.directionalLength!==p||P.pointLength!==g||P.spotLength!==x||P.rectAreaLength!==m||P.hemiLength!==f||P.numDirectionalShadows!==b||P.numPointShadows!==M||P.numSpotShadows!==_||P.numSpotMaps!==I||P.numLightProbes!==R)&&(n.directional.length=p,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=_+I-A,n.spotLightMap.length=I,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=R,P.directionalLength=p,P.pointLength=g,P.spotLength=x,P.rectAreaLength=m,P.hemiLength=f,P.numDirectionalShadows=b,P.numPointShadows=M,P.numSpotShadows=_,P.numSpotMaps=I,P.numLightProbes=R,n.version=o0++)}function l(c,h){let d=0,u=0,p=0,g=0,x=0,m=h.matrixWorldInverse;for(let f=0,b=c.length;f<b;f++){let M=c[f];if(M.isDirectionalLight){let _=n.directional[d];_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),d++}else if(M.isSpotLight){let _=n.spot[p];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),p++}else if(M.isRectAreaLight){let _=n.rectArea[g];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(M.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(M.width*.5,0,0),_.halfHeight.set(0,M.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){let _=n.point[u];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),u++}else if(M.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(M.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:n}}function Lc(i){let t=new c0(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function h0(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Lc(i),t.set(s,[a])):r>=o.length?(a=new Lc(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Uo=class extends vi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=gu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},No=class extends vi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},u0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,d0=`uniform sampler2D shadow_pass;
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
}`;function f0(i,t,e){let n=new ws,s=new Wt,r=new Wt,o=new pe,a=new Uo({depthPacking:xu}),l=new No,c={},h=e.maxTextureSize,d={[ti]:ze,[ze]:ti,[be]:be},u=new on({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Wt},radius:{value:4}},vertexShader:u0,fragmentShader:d0}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let g=new Ze;g.setAttribute("position",new rn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new rt(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Bc;let f=this.type;this.render=function(A,R,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let S=i.getRenderTarget(),v=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),O=i.state;O.setBlending(Qn),O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let k=f!==Dn&&this.type===Dn,Y=f===Dn&&this.type!==Dn;for(let et=0,X=A.length;et<X;et++){let at=A[et],q=at.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",at,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let ht=q.getFrameExtents();if(s.multiply(ht),r.copy(q.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ht.x),s.x=r.x*ht.x,q.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ht.y),s.y=r.y*ht.y,q.mapSize.y=r.y)),q.map===null||k===!0||Y===!0){let Rt=this.type!==Dn?{minFilter:gn,magFilter:gn}:{};q.map!==null&&q.map.dispose(),q.map=new zn(s.x,s.y,Rt),q.map.texture.name=at.name+".shadowMap",q.camera.updateProjectionMatrix()}i.setRenderTarget(q.map),i.clear();let xt=q.getViewportCount();for(let Rt=0;Rt<xt;Rt++){let Ht=q.getViewport(Rt);o.set(r.x*Ht.x,r.y*Ht.y,r.x*Ht.z,r.y*Ht.w),O.viewport(o),q.updateMatrices(at,Rt),n=q.getFrustum(),_(R,P,q.camera,at,this.type)}q.isPointLightShadow!==!0&&this.type===Dn&&b(q,P),q.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(S,v,C)};function b(A,R){let P=t.update(x);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new zn(s.x,s.y)),u.uniforms.shadow_pass.value=A.map.texture,u.uniforms.resolution.value=A.mapSize,u.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(R,null,P,u,x,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(R,null,P,p,x,null)}function M(A,R,P,S){let v=null,C=P.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(C!==void 0)v=C;else if(v=P.isPointLight===!0?l:a,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let O=v.uuid,k=R.uuid,Y=c[O];Y===void 0&&(Y={},c[O]=Y);let et=Y[k];et===void 0&&(et=v.clone(),Y[k]=et,R.addEventListener("dispose",I)),v=et}if(v.visible=R.visible,v.wireframe=R.wireframe,S===Dn?v.side=R.shadowSide!==null?R.shadowSide:R.side:v.side=R.shadowSide!==null?R.shadowSide:d[R.side],v.alphaMap=R.alphaMap,v.alphaTest=R.alphaTest,v.map=R.map,v.clipShadows=R.clipShadows,v.clippingPlanes=R.clippingPlanes,v.clipIntersection=R.clipIntersection,v.displacementMap=R.displacementMap,v.displacementScale=R.displacementScale,v.displacementBias=R.displacementBias,v.wireframeLinewidth=R.wireframeLinewidth,v.linewidth=R.linewidth,P.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let O=i.properties.get(v);O.light=P}return v}function _(A,R,P,S,v){if(A.visible===!1)return;if(A.layers.test(R.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&v===Dn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,A.matrixWorld);let k=t.update(A),Y=A.material;if(Array.isArray(Y)){let et=k.groups;for(let X=0,at=et.length;X<at;X++){let q=et[X],ht=Y[q.materialIndex];if(ht&&ht.visible){let xt=M(A,ht,S,v);A.onBeforeShadow(i,A,R,P,k,xt,q),i.renderBufferDirect(P,null,k,xt,A,q),A.onAfterShadow(i,A,R,P,k,xt,q)}}}else if(Y.visible){let et=M(A,Y,S,v);A.onBeforeShadow(i,A,R,P,k,et,null),i.renderBufferDirect(P,null,k,et,A,null),A.onAfterShadow(i,A,R,P,k,et,null)}}let O=A.children;for(let k=0,Y=O.length;k<Y;k++)_(O[k],R,P,S,v)}function I(A){A.target.removeEventListener("dispose",I);for(let P in c){let S=c[P],v=A.target.uuid;v in S&&(S[v].dispose(),delete S[v])}}}var p0={[Ba]:Oa,[za]:Va,[ka]:Ga,[Xi]:Ha,[Oa]:Ba,[Va]:za,[Ga]:ka,[Ha]:Xi};function m0(i,t){function e(){let U=!1,_t=new pe,Z=null,nt=new pe(0,0,0,0);return{setMask:function(bt){Z!==bt&&!U&&(i.colorMask(bt,bt,bt,bt),Z=bt)},setLocked:function(bt){U=bt},setClear:function(bt,yt,qt,Se,Fe){Fe===!0&&(bt*=Se,yt*=Se,qt*=Se),_t.set(bt,yt,qt,Se),nt.equals(_t)===!1&&(i.clearColor(bt,yt,qt,Se),nt.copy(_t))},reset:function(){U=!1,Z=null,nt.set(-1,0,0,0)}}}function n(){let U=!1,_t=!1,Z=null,nt=null,bt=null;return{setReversed:function(yt){if(_t!==yt){let qt=t.get("EXT_clip_control");_t?qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.ZERO_TO_ONE_EXT):qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.NEGATIVE_ONE_TO_ONE_EXT);let Se=bt;bt=null,this.setClear(Se)}_t=yt},getReversed:function(){return _t},setTest:function(yt){yt?pt(i.DEPTH_TEST):Nt(i.DEPTH_TEST)},setMask:function(yt){Z!==yt&&!U&&(i.depthMask(yt),Z=yt)},setFunc:function(yt){if(_t&&(yt=p0[yt]),nt!==yt){switch(yt){case Ba:i.depthFunc(i.NEVER);break;case Oa:i.depthFunc(i.ALWAYS);break;case za:i.depthFunc(i.LESS);break;case Xi:i.depthFunc(i.LEQUAL);break;case ka:i.depthFunc(i.EQUAL);break;case Ha:i.depthFunc(i.GEQUAL);break;case Va:i.depthFunc(i.GREATER);break;case Ga:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}nt=yt}},setLocked:function(yt){U=yt},setClear:function(yt){bt!==yt&&(_t&&(yt=1-yt),i.clearDepth(yt),bt=yt)},reset:function(){U=!1,Z=null,nt=null,bt=null,_t=!1}}}function s(){let U=!1,_t=null,Z=null,nt=null,bt=null,yt=null,qt=null,Se=null,Fe=null;return{setTest:function(de){U||(de?pt(i.STENCIL_TEST):Nt(i.STENCIL_TEST))},setMask:function(de){_t!==de&&!U&&(i.stencilMask(de),_t=de)},setFunc:function(de,hn,wn){(Z!==de||nt!==hn||bt!==wn)&&(i.stencilFunc(de,hn,wn),Z=de,nt=hn,bt=wn)},setOp:function(de,hn,wn){(yt!==de||qt!==hn||Se!==wn)&&(i.stencilOp(de,hn,wn),yt=de,qt=hn,Se=wn)},setLocked:function(de){U=de},setClear:function(de){Fe!==de&&(i.clearStencil(de),Fe=de)},reset:function(){U=!1,_t=null,Z=null,nt=null,bt=null,yt=null,qt=null,Se=null,Fe=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},d={},u=new WeakMap,p=[],g=null,x=!1,m=null,f=null,b=null,M=null,_=null,I=null,A=null,R=new jt(0,0,0),P=0,S=!1,v=null,C=null,O=null,k=null,Y=null,et=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,at=0,q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(at=parseFloat(/^WebGL (\d)/.exec(q)[1]),X=at>=1):q.indexOf("OpenGL ES")!==-1&&(at=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),X=at>=2);let ht=null,xt={},Rt=i.getParameter(i.SCISSOR_BOX),Ht=i.getParameter(i.VIEWPORT),te=new pe().fromArray(Rt),Q=new pe().fromArray(Ht);function lt(U,_t,Z,nt){let bt=new Uint8Array(4),yt=i.createTexture();i.bindTexture(U,yt),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let qt=0;qt<Z;qt++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(_t,0,i.RGBA,1,1,nt,0,i.RGBA,i.UNSIGNED_BYTE,bt):i.texImage2D(_t+qt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,bt);return yt}let Ct={};Ct[i.TEXTURE_2D]=lt(i.TEXTURE_2D,i.TEXTURE_2D,1),Ct[i.TEXTURE_CUBE_MAP]=lt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ct[i.TEXTURE_2D_ARRAY]=lt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ct[i.TEXTURE_3D]=lt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),pt(i.DEPTH_TEST),o.setFunc(Xi),$(!1),tt(Ul),pt(i.CULL_FACE),T(Qn);function pt(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function Nt(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function Ot(U,_t){return d[U]!==_t?(i.bindFramebuffer(U,_t),d[U]=_t,U===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=_t),U===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=_t),!0):!1}function St(U,_t){let Z=p,nt=!1;if(U){Z=u.get(_t),Z===void 0&&(Z=[],u.set(_t,Z));let bt=U.textures;if(Z.length!==bt.length||Z[0]!==i.COLOR_ATTACHMENT0){for(let yt=0,qt=bt.length;yt<qt;yt++)Z[yt]=i.COLOR_ATTACHMENT0+yt;Z.length=bt.length,nt=!0}}else Z[0]!==i.BACK&&(Z[0]=i.BACK,nt=!0);nt&&i.drawBuffers(Z)}function L(U){return g!==U?(i.useProgram(U),g=U,!0):!1}let N={[di]:i.FUNC_ADD,[Gh]:i.FUNC_SUBTRACT,[Wh]:i.FUNC_REVERSE_SUBTRACT};N[Xh]=i.MIN,N[qh]=i.MAX;let H={[Yh]:i.ZERO,[Zh]:i.ONE,[$h]:i.SRC_COLOR,[Na]:i.SRC_ALPHA,[eu]:i.SRC_ALPHA_SATURATE,[jh]:i.DST_COLOR,[Jh]:i.DST_ALPHA,[Kh]:i.ONE_MINUS_SRC_COLOR,[Fa]:i.ONE_MINUS_SRC_ALPHA,[tu]:i.ONE_MINUS_DST_COLOR,[Qh]:i.ONE_MINUS_DST_ALPHA,[nu]:i.CONSTANT_COLOR,[iu]:i.ONE_MINUS_CONSTANT_COLOR,[su]:i.CONSTANT_ALPHA,[ru]:i.ONE_MINUS_CONSTANT_ALPHA};function T(U,_t,Z,nt,bt,yt,qt,Se,Fe,de){if(U===Qn){x===!0&&(Nt(i.BLEND),x=!1);return}if(x===!1&&(pt(i.BLEND),x=!0),U!==Vh){if(U!==m||de!==S){if((f!==di||_!==di)&&(i.blendEquation(i.FUNC_ADD),f=di,_=di),de)switch(U){case Hi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Nl:i.blendFunc(i.ONE,i.ONE);break;case Fl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Bl:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Hi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Nl:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Fl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Bl:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}b=null,M=null,I=null,A=null,R.set(0,0,0),P=0,m=U,S=de}return}bt=bt||_t,yt=yt||Z,qt=qt||nt,(_t!==f||bt!==_)&&(i.blendEquationSeparate(N[_t],N[bt]),f=_t,_=bt),(Z!==b||nt!==M||yt!==I||qt!==A)&&(i.blendFuncSeparate(H[Z],H[nt],H[yt],H[qt]),b=Z,M=nt,I=yt,A=qt),(Se.equals(R)===!1||Fe!==P)&&(i.blendColor(Se.r,Se.g,Se.b,Fe),R.copy(Se),P=Fe),m=U,S=!1}function K(U,_t){U.side===be?Nt(i.CULL_FACE):pt(i.CULL_FACE);let Z=U.side===ze;_t&&(Z=!Z),$(Z),U.blending===Hi&&U.transparent===!1?T(Qn):T(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let nt=U.stencilWrite;a.setTest(nt),nt&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Et(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?pt(i.SAMPLE_ALPHA_TO_COVERAGE):Nt(i.SAMPLE_ALPHA_TO_COVERAGE)}function $(U){v!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),v=U)}function tt(U){U!==zh?(pt(i.CULL_FACE),U!==C&&(U===Ul?i.cullFace(i.BACK):U===kh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Nt(i.CULL_FACE),C=U}function ot(U){U!==O&&(X&&i.lineWidth(U),O=U)}function Et(U,_t,Z){U?(pt(i.POLYGON_OFFSET_FILL),(k!==_t||Y!==Z)&&(i.polygonOffset(_t,Z),k=_t,Y=Z)):Nt(i.POLYGON_OFFSET_FILL)}function mt(U){U?pt(i.SCISSOR_TEST):Nt(i.SCISSOR_TEST)}function w(U){U===void 0&&(U=i.TEXTURE0+et-1),ht!==U&&(i.activeTexture(U),ht=U)}function y(U,_t,Z){Z===void 0&&(ht===null?Z=i.TEXTURE0+et-1:Z=ht);let nt=xt[Z];nt===void 0&&(nt={type:void 0,texture:void 0},xt[Z]=nt),(nt.type!==U||nt.texture!==_t)&&(ht!==Z&&(i.activeTexture(Z),ht=Z),i.bindTexture(U,_t||Ct[U]),nt.type=U,nt.texture=_t)}function z(){let U=xt[ht];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function j(){try{i.compressedTexImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function it(){try{i.compressedTexImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function J(){try{i.texSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Dt(){try{i.texSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function vt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Tt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ne(){try{i.texStorage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ut(){try{i.texStorage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function wt(){try{i.texImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function zt(){try{i.texImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Gt(U){te.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),te.copy(U))}function At(U){Q.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),Q.copy(U))}function ee(U,_t){let Z=c.get(_t);Z===void 0&&(Z=new WeakMap,c.set(_t,Z));let nt=Z.get(U);nt===void 0&&(nt=i.getUniformBlockIndex(_t,U.name),Z.set(U,nt))}function $t(U,_t){let nt=c.get(_t).get(U);l.get(_t)!==nt&&(i.uniformBlockBinding(_t,nt,U.__bindingPointIndex),l.set(_t,nt))}function me(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},ht=null,xt={},d={},u=new WeakMap,p=[],g=null,x=!1,m=null,f=null,b=null,M=null,_=null,I=null,A=null,R=new jt(0,0,0),P=0,S=!1,v=null,C=null,O=null,k=null,Y=null,te.set(0,0,i.canvas.width,i.canvas.height),Q.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:pt,disable:Nt,bindFramebuffer:Ot,drawBuffers:St,useProgram:L,setBlending:T,setMaterial:K,setFlipSided:$,setCullFace:tt,setLineWidth:ot,setPolygonOffset:Et,setScissorTest:mt,activeTexture:w,bindTexture:y,unbindTexture:z,compressedTexImage2D:j,compressedTexImage3D:it,texImage2D:wt,texImage3D:zt,updateUBOMapping:ee,uniformBlockBinding:$t,texStorage2D:ne,texStorage3D:ut,texSubImage2D:J,texSubImage3D:Dt,compressedTexSubImage2D:vt,compressedTexSubImage3D:Tt,scissor:Gt,viewport:At,reset:me}}function Dc(i,t,e,n){let s=g0(n);switch(e){case Gc:return i*t;case Xc:return i*t;case qc:return i*t*2;case Yc:return i*t/s.components*s.byteLength;case nl:return i*t/s.components*s.byteLength;case Zc:return i*t*2/s.components*s.byteLength;case il:return i*t*2/s.components*s.byteLength;case Wc:return i*t*3/s.components*s.byteLength;case mn:return i*t*4/s.components*s.byteLength;case sl:return i*t*4/s.components*s.byteLength;case fr:case pr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case mr:case gr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Za:case Ka:return Math.max(i,16)*Math.max(t,8)/4;case Ya:case $a:return Math.max(i,8)*Math.max(t,8)/2;case Ja:case Qa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ja:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case to:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case eo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case no:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case io:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case so:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ro:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ao:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case oo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case lo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case co:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ho:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case uo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case fo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case po:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case xr:case mo:case go:return Math.ceil(i/4)*Math.ceil(t/4)*16;case $c:case xo:return Math.ceil(i/4)*Math.ceil(t/4)*8;case _o:case vo:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function g0(i){switch(i){case On:case kc:return{byteLength:1,components:1};case Es:case Hc:case Ps:return{byteLength:2,components:1};case tl:case el:return{byteLength:2,components:4};case xi:case jo:case Nn:return{byteLength:4,components:1};case Vc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function x0(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Wt,h=new WeakMap,d,u=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,y){return p?new OffscreenCanvas(w,y):yr("canvas")}function x(w,y,z){let j=1,it=mt(w);if((it.width>z||it.height>z)&&(j=z/Math.max(it.width,it.height)),j<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let J=Math.floor(j*it.width),Dt=Math.floor(j*it.height);d===void 0&&(d=g(J,Dt));let vt=y?g(J,Dt):d;return vt.width=J,vt.height=Dt,vt.getContext("2d").drawImage(w,0,0,J,Dt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+J+"x"+Dt+")."),vt}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),w;return w}function m(w){return w.generateMipmaps}function f(w){i.generateMipmap(w)}function b(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(w,y,z,j,it=!1){if(w!==null){if(i[w]!==void 0)return i[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let J=y;if(y===i.RED&&(z===i.FLOAT&&(J=i.R32F),z===i.HALF_FLOAT&&(J=i.R16F),z===i.UNSIGNED_BYTE&&(J=i.R8)),y===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(J=i.R8UI),z===i.UNSIGNED_SHORT&&(J=i.R16UI),z===i.UNSIGNED_INT&&(J=i.R32UI),z===i.BYTE&&(J=i.R8I),z===i.SHORT&&(J=i.R16I),z===i.INT&&(J=i.R32I)),y===i.RG&&(z===i.FLOAT&&(J=i.RG32F),z===i.HALF_FLOAT&&(J=i.RG16F),z===i.UNSIGNED_BYTE&&(J=i.RG8)),y===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(J=i.RG8UI),z===i.UNSIGNED_SHORT&&(J=i.RG16UI),z===i.UNSIGNED_INT&&(J=i.RG32UI),z===i.BYTE&&(J=i.RG8I),z===i.SHORT&&(J=i.RG16I),z===i.INT&&(J=i.RG32I)),y===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(J=i.RGB8UI),z===i.UNSIGNED_SHORT&&(J=i.RGB16UI),z===i.UNSIGNED_INT&&(J=i.RGB32UI),z===i.BYTE&&(J=i.RGB8I),z===i.SHORT&&(J=i.RGB16I),z===i.INT&&(J=i.RGB32I)),y===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),z===i.UNSIGNED_INT&&(J=i.RGBA32UI),z===i.BYTE&&(J=i.RGBA8I),z===i.SHORT&&(J=i.RGBA16I),z===i.INT&&(J=i.RGBA32I)),y===i.RGB&&z===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),y===i.RGBA){let Dt=it?Or:ie.getTransfer(j);z===i.FLOAT&&(J=i.RGBA32F),z===i.HALF_FLOAT&&(J=i.RGBA16F),z===i.UNSIGNED_BYTE&&(J=Dt===fe?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function _(w,y){let z;return w?y===null||y===xi||y===Zi?z=i.DEPTH24_STENCIL8:y===Nn?z=i.DEPTH32F_STENCIL8:y===Es&&(z=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===xi||y===Zi?z=i.DEPTH_COMPONENT24:y===Nn?z=i.DEPTH_COMPONENT32F:y===Es&&(z=i.DEPTH_COMPONENT16),z}function I(w,y){return m(w)===!0||w.isFramebufferTexture&&w.minFilter!==gn&&w.minFilter!==bn?Math.log2(Math.max(y.width,y.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?y.mipmaps.length:1}function A(w){let y=w.target;y.removeEventListener("dispose",A),P(y),y.isVideoTexture&&h.delete(y)}function R(w){let y=w.target;y.removeEventListener("dispose",R),v(y)}function P(w){let y=n.get(w);if(y.__webglInit===void 0)return;let z=w.source,j=u.get(z);if(j){let it=j[y.__cacheKey];it.usedTimes--,it.usedTimes===0&&S(w),Object.keys(j).length===0&&u.delete(z)}n.remove(w)}function S(w){let y=n.get(w);i.deleteTexture(y.__webglTexture);let z=w.source,j=u.get(z);delete j[y.__cacheKey],o.memory.textures--}function v(w){let y=n.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),n.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(y.__webglFramebuffer[j]))for(let it=0;it<y.__webglFramebuffer[j].length;it++)i.deleteFramebuffer(y.__webglFramebuffer[j][it]);else i.deleteFramebuffer(y.__webglFramebuffer[j]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[j])}else{if(Array.isArray(y.__webglFramebuffer))for(let j=0;j<y.__webglFramebuffer.length;j++)i.deleteFramebuffer(y.__webglFramebuffer[j]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let j=0;j<y.__webglColorRenderbuffer.length;j++)y.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[j]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let z=w.textures;for(let j=0,it=z.length;j<it;j++){let J=n.get(z[j]);J.__webglTexture&&(i.deleteTexture(J.__webglTexture),o.memory.textures--),n.remove(z[j])}n.remove(w)}let C=0;function O(){C=0}function k(){let w=C;return w>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+s.maxTextures),C+=1,w}function Y(w){let y=[];return y.push(w.wrapS),y.push(w.wrapT),y.push(w.wrapR||0),y.push(w.magFilter),y.push(w.minFilter),y.push(w.anisotropy),y.push(w.internalFormat),y.push(w.format),y.push(w.type),y.push(w.generateMipmaps),y.push(w.premultiplyAlpha),y.push(w.flipY),y.push(w.unpackAlignment),y.push(w.colorSpace),y.join()}function et(w,y){let z=n.get(w);if(w.isVideoTexture&&ot(w),w.isRenderTargetTexture===!1&&w.version>0&&z.__version!==w.version){let j=w.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Q(z,w,y);return}}e.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+y)}function X(w,y){let z=n.get(w);if(w.version>0&&z.__version!==w.version){Q(z,w,y);return}e.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+y)}function at(w,y){let z=n.get(w);if(w.version>0&&z.__version!==w.version){Q(z,w,y);return}e.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+y)}function q(w,y){let z=n.get(w);if(w.version>0&&z.__version!==w.version){lt(z,w,y);return}e.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+y)}let ht={[Ss]:i.REPEAT,[mi]:i.CLAMP_TO_EDGE,[qa]:i.MIRRORED_REPEAT},xt={[gn]:i.NEAREST,[mu]:i.NEAREST_MIPMAP_NEAREST,[Xs]:i.NEAREST_MIPMAP_LINEAR,[bn]:i.LINEAR,[ia]:i.LINEAR_MIPMAP_NEAREST,[gi]:i.LINEAR_MIPMAP_LINEAR},Rt={[vu]:i.NEVER,[Tu]:i.ALWAYS,[yu]:i.LESS,[Jc]:i.LEQUAL,[Mu]:i.EQUAL,[Eu]:i.GEQUAL,[bu]:i.GREATER,[Su]:i.NOTEQUAL};function Ht(w,y){if(y.type===Nn&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===bn||y.magFilter===ia||y.magFilter===Xs||y.magFilter===gi||y.minFilter===bn||y.minFilter===ia||y.minFilter===Xs||y.minFilter===gi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(w,i.TEXTURE_WRAP_S,ht[y.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,ht[y.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,ht[y.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,xt[y.magFilter]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,xt[y.minFilter]),y.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,Rt[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===gn||y.minFilter!==Xs&&y.minFilter!==gi||y.type===Nn&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let z=t.get("EXT_texture_filter_anisotropic");i.texParameterf(w,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function te(w,y){let z=!1;w.__webglInit===void 0&&(w.__webglInit=!0,y.addEventListener("dispose",A));let j=y.source,it=u.get(j);it===void 0&&(it={},u.set(j,it));let J=Y(y);if(J!==w.__cacheKey){it[J]===void 0&&(it[J]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,z=!0),it[J].usedTimes++;let Dt=it[w.__cacheKey];Dt!==void 0&&(it[w.__cacheKey].usedTimes--,Dt.usedTimes===0&&S(y)),w.__cacheKey=J,w.__webglTexture=it[J].texture}return z}function Q(w,y,z){let j=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(j=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(j=i.TEXTURE_3D);let it=te(w,y),J=y.source;e.bindTexture(j,w.__webglTexture,i.TEXTURE0+z);let Dt=n.get(J);if(J.version!==Dt.__version||it===!0){e.activeTexture(i.TEXTURE0+z);let vt=ie.getPrimaries(ie.workingColorSpace),Tt=y.colorSpace===Jn?null:ie.getPrimaries(y.colorSpace),ne=y.colorSpace===Jn||vt===Tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne);let ut=x(y.image,!1,s.maxTextureSize);ut=Et(y,ut);let wt=r.convert(y.format,y.colorSpace),zt=r.convert(y.type),Gt=M(y.internalFormat,wt,zt,y.colorSpace,y.isVideoTexture);Ht(j,y);let At,ee=y.mipmaps,$t=y.isVideoTexture!==!0,me=Dt.__version===void 0||it===!0,U=J.dataReady,_t=I(y,ut);if(y.isDepthTexture)Gt=_(y.format===$i,y.type),me&&($t?e.texStorage2D(i.TEXTURE_2D,1,Gt,ut.width,ut.height):e.texImage2D(i.TEXTURE_2D,0,Gt,ut.width,ut.height,0,wt,zt,null));else if(y.isDataTexture)if(ee.length>0){$t&&me&&e.texStorage2D(i.TEXTURE_2D,_t,Gt,ee[0].width,ee[0].height);for(let Z=0,nt=ee.length;Z<nt;Z++)At=ee[Z],$t?U&&e.texSubImage2D(i.TEXTURE_2D,Z,0,0,At.width,At.height,wt,zt,At.data):e.texImage2D(i.TEXTURE_2D,Z,Gt,At.width,At.height,0,wt,zt,At.data);y.generateMipmaps=!1}else $t?(me&&e.texStorage2D(i.TEXTURE_2D,_t,Gt,ut.width,ut.height),U&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ut.width,ut.height,wt,zt,ut.data)):e.texImage2D(i.TEXTURE_2D,0,Gt,ut.width,ut.height,0,wt,zt,ut.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){$t&&me&&e.texStorage3D(i.TEXTURE_2D_ARRAY,_t,Gt,ee[0].width,ee[0].height,ut.depth);for(let Z=0,nt=ee.length;Z<nt;Z++)if(At=ee[Z],y.format!==mn)if(wt!==null)if($t){if(U)if(y.layerUpdates.size>0){let bt=Dc(At.width,At.height,y.format,y.type);for(let yt of y.layerUpdates){let qt=At.data.subarray(yt*bt/At.data.BYTES_PER_ELEMENT,(yt+1)*bt/At.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,yt,At.width,At.height,1,wt,qt)}y.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,0,At.width,At.height,ut.depth,wt,At.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Z,Gt,At.width,At.height,ut.depth,0,At.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else $t?U&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,0,At.width,At.height,ut.depth,wt,zt,At.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Z,Gt,At.width,At.height,ut.depth,0,wt,zt,At.data)}else{$t&&me&&e.texStorage2D(i.TEXTURE_2D,_t,Gt,ee[0].width,ee[0].height);for(let Z=0,nt=ee.length;Z<nt;Z++)At=ee[Z],y.format!==mn?wt!==null?$t?U&&e.compressedTexSubImage2D(i.TEXTURE_2D,Z,0,0,At.width,At.height,wt,At.data):e.compressedTexImage2D(i.TEXTURE_2D,Z,Gt,At.width,At.height,0,At.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):$t?U&&e.texSubImage2D(i.TEXTURE_2D,Z,0,0,At.width,At.height,wt,zt,At.data):e.texImage2D(i.TEXTURE_2D,Z,Gt,At.width,At.height,0,wt,zt,At.data)}else if(y.isDataArrayTexture)if($t){if(me&&e.texStorage3D(i.TEXTURE_2D_ARRAY,_t,Gt,ut.width,ut.height,ut.depth),U)if(y.layerUpdates.size>0){let Z=Dc(ut.width,ut.height,y.format,y.type);for(let nt of y.layerUpdates){let bt=ut.data.subarray(nt*Z/ut.data.BYTES_PER_ELEMENT,(nt+1)*Z/ut.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,nt,ut.width,ut.height,1,wt,zt,bt)}y.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ut.width,ut.height,ut.depth,wt,zt,ut.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Gt,ut.width,ut.height,ut.depth,0,wt,zt,ut.data);else if(y.isData3DTexture)$t?(me&&e.texStorage3D(i.TEXTURE_3D,_t,Gt,ut.width,ut.height,ut.depth),U&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ut.width,ut.height,ut.depth,wt,zt,ut.data)):e.texImage3D(i.TEXTURE_3D,0,Gt,ut.width,ut.height,ut.depth,0,wt,zt,ut.data);else if(y.isFramebufferTexture){if(me)if($t)e.texStorage2D(i.TEXTURE_2D,_t,Gt,ut.width,ut.height);else{let Z=ut.width,nt=ut.height;for(let bt=0;bt<_t;bt++)e.texImage2D(i.TEXTURE_2D,bt,Gt,Z,nt,0,wt,zt,null),Z>>=1,nt>>=1}}else if(ee.length>0){if($t&&me){let Z=mt(ee[0]);e.texStorage2D(i.TEXTURE_2D,_t,Gt,Z.width,Z.height)}for(let Z=0,nt=ee.length;Z<nt;Z++)At=ee[Z],$t?U&&e.texSubImage2D(i.TEXTURE_2D,Z,0,0,wt,zt,At):e.texImage2D(i.TEXTURE_2D,Z,Gt,wt,zt,At);y.generateMipmaps=!1}else if($t){if(me){let Z=mt(ut);e.texStorage2D(i.TEXTURE_2D,_t,Gt,Z.width,Z.height)}U&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,wt,zt,ut)}else e.texImage2D(i.TEXTURE_2D,0,Gt,wt,zt,ut);m(y)&&f(j),Dt.__version=J.version,y.onUpdate&&y.onUpdate(y)}w.__version=y.version}function lt(w,y,z){if(y.image.length!==6)return;let j=te(w,y),it=y.source;e.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+z);let J=n.get(it);if(it.version!==J.__version||j===!0){e.activeTexture(i.TEXTURE0+z);let Dt=ie.getPrimaries(ie.workingColorSpace),vt=y.colorSpace===Jn?null:ie.getPrimaries(y.colorSpace),Tt=y.colorSpace===Jn||Dt===vt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt);let ne=y.isCompressedTexture||y.image[0].isCompressedTexture,ut=y.image[0]&&y.image[0].isDataTexture,wt=[];for(let nt=0;nt<6;nt++)!ne&&!ut?wt[nt]=x(y.image[nt],!0,s.maxCubemapSize):wt[nt]=ut?y.image[nt].image:y.image[nt],wt[nt]=Et(y,wt[nt]);let zt=wt[0],Gt=r.convert(y.format,y.colorSpace),At=r.convert(y.type),ee=M(y.internalFormat,Gt,At,y.colorSpace),$t=y.isVideoTexture!==!0,me=J.__version===void 0||j===!0,U=it.dataReady,_t=I(y,zt);Ht(i.TEXTURE_CUBE_MAP,y);let Z;if(ne){$t&&me&&e.texStorage2D(i.TEXTURE_CUBE_MAP,_t,ee,zt.width,zt.height);for(let nt=0;nt<6;nt++){Z=wt[nt].mipmaps;for(let bt=0;bt<Z.length;bt++){let yt=Z[bt];y.format!==mn?Gt!==null?$t?U&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,bt,0,0,yt.width,yt.height,Gt,yt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,bt,ee,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$t?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,bt,0,0,yt.width,yt.height,Gt,At,yt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,bt,ee,yt.width,yt.height,0,Gt,At,yt.data)}}}else{if(Z=y.mipmaps,$t&&me){Z.length>0&&_t++;let nt=mt(wt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,_t,ee,nt.width,nt.height)}for(let nt=0;nt<6;nt++)if(ut){$t?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,wt[nt].width,wt[nt].height,Gt,At,wt[nt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,ee,wt[nt].width,wt[nt].height,0,Gt,At,wt[nt].data);for(let bt=0;bt<Z.length;bt++){let qt=Z[bt].image[nt].image;$t?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,bt+1,0,0,qt.width,qt.height,Gt,At,qt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,bt+1,ee,qt.width,qt.height,0,Gt,At,qt.data)}}else{$t?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,Gt,At,wt[nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,ee,Gt,At,wt[nt]);for(let bt=0;bt<Z.length;bt++){let yt=Z[bt];$t?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,bt+1,0,0,Gt,At,yt.image[nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,bt+1,ee,Gt,At,yt.image[nt])}}}m(y)&&f(i.TEXTURE_CUBE_MAP),J.__version=it.version,y.onUpdate&&y.onUpdate(y)}w.__version=y.version}function Ct(w,y,z,j,it,J){let Dt=r.convert(z.format,z.colorSpace),vt=r.convert(z.type),Tt=M(z.internalFormat,Dt,vt,z.colorSpace),ne=n.get(y),ut=n.get(z);if(ut.__renderTarget=y,!ne.__hasExternalTextures){let wt=Math.max(1,y.width>>J),zt=Math.max(1,y.height>>J);it===i.TEXTURE_3D||it===i.TEXTURE_2D_ARRAY?e.texImage3D(it,J,Tt,wt,zt,y.depth,0,Dt,vt,null):e.texImage2D(it,J,Tt,wt,zt,0,Dt,vt,null)}e.bindFramebuffer(i.FRAMEBUFFER,w),tt(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,j,it,ut.__webglTexture,0,$(y)):(it===i.TEXTURE_2D||it>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,j,it,ut.__webglTexture,J),e.bindFramebuffer(i.FRAMEBUFFER,null)}function pt(w,y,z){if(i.bindRenderbuffer(i.RENDERBUFFER,w),y.depthBuffer){let j=y.depthTexture,it=j&&j.isDepthTexture?j.type:null,J=_(y.stencilBuffer,it),Dt=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=$(y);tt(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,vt,J,y.width,y.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,vt,J,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,J,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Dt,i.RENDERBUFFER,w)}else{let j=y.textures;for(let it=0;it<j.length;it++){let J=j[it],Dt=r.convert(J.format,J.colorSpace),vt=r.convert(J.type),Tt=M(J.internalFormat,Dt,vt,J.colorSpace),ne=$(y);z&&tt(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ne,Tt,y.width,y.height):tt(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ne,Tt,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,Tt,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Nt(w,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,w),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let j=n.get(y.depthTexture);j.__renderTarget=y,(!j.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),et(y.depthTexture,0);let it=j.__webglTexture,J=$(y);if(y.depthTexture.format===Vi)tt(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,it,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,it,0);else if(y.depthTexture.format===$i)tt(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,it,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,it,0);else throw new Error("Unknown depthTexture format")}function Ot(w){let y=n.get(w),z=w.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==w.depthTexture){let j=w.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),j){let it=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,j.removeEventListener("dispose",it)};j.addEventListener("dispose",it),y.__depthDisposeCallback=it}y.__boundDepthTexture=j}if(w.depthTexture&&!y.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");Nt(y.__webglFramebuffer,w)}else if(z){y.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[j]),y.__webglDepthbuffer[j]===void 0)y.__webglDepthbuffer[j]=i.createRenderbuffer(),pt(y.__webglDepthbuffer[j],w,!1);else{let it=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=y.__webglDepthbuffer[j];i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,J)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),pt(y.__webglDepthbuffer,w,!1);else{let j=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,it),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,it)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function St(w,y,z){let j=n.get(w);y!==void 0&&Ct(j.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&Ot(w)}function L(w){let y=w.texture,z=n.get(w),j=n.get(y);w.addEventListener("dispose",R);let it=w.textures,J=w.isWebGLCubeRenderTarget===!0,Dt=it.length>1;if(Dt||(j.__webglTexture===void 0&&(j.__webglTexture=i.createTexture()),j.__version=y.version,o.memory.textures++),J){z.__webglFramebuffer=[];for(let vt=0;vt<6;vt++)if(y.mipmaps&&y.mipmaps.length>0){z.__webglFramebuffer[vt]=[];for(let Tt=0;Tt<y.mipmaps.length;Tt++)z.__webglFramebuffer[vt][Tt]=i.createFramebuffer()}else z.__webglFramebuffer[vt]=i.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){z.__webglFramebuffer=[];for(let vt=0;vt<y.mipmaps.length;vt++)z.__webglFramebuffer[vt]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(Dt)for(let vt=0,Tt=it.length;vt<Tt;vt++){let ne=n.get(it[vt]);ne.__webglTexture===void 0&&(ne.__webglTexture=i.createTexture(),o.memory.textures++)}if(w.samples>0&&tt(w)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let vt=0;vt<it.length;vt++){let Tt=it[vt];z.__webglColorRenderbuffer[vt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[vt]);let ne=r.convert(Tt.format,Tt.colorSpace),ut=r.convert(Tt.type),wt=M(Tt.internalFormat,ne,ut,Tt.colorSpace,w.isXRRenderTarget===!0),zt=$(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,zt,wt,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,z.__webglColorRenderbuffer[vt])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),pt(z.__webglDepthRenderbuffer,w,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(J){e.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture),Ht(i.TEXTURE_CUBE_MAP,y);for(let vt=0;vt<6;vt++)if(y.mipmaps&&y.mipmaps.length>0)for(let Tt=0;Tt<y.mipmaps.length;Tt++)Ct(z.__webglFramebuffer[vt][Tt],w,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Tt);else Ct(z.__webglFramebuffer[vt],w,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0);m(y)&&f(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Dt){for(let vt=0,Tt=it.length;vt<Tt;vt++){let ne=it[vt],ut=n.get(ne);e.bindTexture(i.TEXTURE_2D,ut.__webglTexture),Ht(i.TEXTURE_2D,ne),Ct(z.__webglFramebuffer,w,ne,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,0),m(ne)&&f(i.TEXTURE_2D)}e.unbindTexture()}else{let vt=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(vt=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(vt,j.__webglTexture),Ht(vt,y),y.mipmaps&&y.mipmaps.length>0)for(let Tt=0;Tt<y.mipmaps.length;Tt++)Ct(z.__webglFramebuffer[Tt],w,y,i.COLOR_ATTACHMENT0,vt,Tt);else Ct(z.__webglFramebuffer,w,y,i.COLOR_ATTACHMENT0,vt,0);m(y)&&f(vt),e.unbindTexture()}w.depthBuffer&&Ot(w)}function N(w){let y=w.textures;for(let z=0,j=y.length;z<j;z++){let it=y[z];if(m(it)){let J=b(w),Dt=n.get(it).__webglTexture;e.bindTexture(J,Dt),f(J),e.unbindTexture()}}}let H=[],T=[];function K(w){if(w.samples>0){if(tt(w)===!1){let y=w.textures,z=w.width,j=w.height,it=i.COLOR_BUFFER_BIT,J=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Dt=n.get(w),vt=y.length>1;if(vt)for(let Tt=0;Tt<y.length;Tt++)e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let Tt=0;Tt<y.length;Tt++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(it|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(it|=i.STENCIL_BUFFER_BIT)),vt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Dt.__webglColorRenderbuffer[Tt]);let ne=n.get(y[Tt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ne,0)}i.blitFramebuffer(0,0,z,j,0,0,z,j,it,i.NEAREST),l===!0&&(H.length=0,T.length=0,H.push(i.COLOR_ATTACHMENT0+Tt),w.depthBuffer&&w.resolveDepthBuffer===!1&&(H.push(J),T.push(J),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,T)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,H))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),vt)for(let Tt=0;Tt<y.length;Tt++){e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,Dt.__webglColorRenderbuffer[Tt]);let ne=n.get(y[Tt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.TEXTURE_2D,ne,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&l){let y=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function $(w){return Math.min(s.maxSamples,w.samples)}function tt(w){let y=n.get(w);return w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function ot(w){let y=o.render.frame;h.get(w)!==y&&(h.set(w,y),w.update())}function Et(w,y){let z=w.colorSpace,j=w.format,it=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||z!==ns&&z!==Jn&&(ie.getTransfer(z)===fe?(j!==mn||it!==On)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),y}function mt(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=O,this.setTexture2D=et,this.setTexture2DArray=X,this.setTexture3D=at,this.setTextureCube=q,this.rebindTextures=St,this.setupRenderTarget=L,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=K,this.setupDepthRenderbuffer=Ot,this.setupFrameBufferTexture=Ct,this.useMultisampledRTT=tt}function _0(i,t){function e(n,s=Jn){let r,o=ie.getTransfer(s);if(n===On)return i.UNSIGNED_BYTE;if(n===tl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===el)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Vc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===kc)return i.BYTE;if(n===Hc)return i.SHORT;if(n===Es)return i.UNSIGNED_SHORT;if(n===jo)return i.INT;if(n===xi)return i.UNSIGNED_INT;if(n===Nn)return i.FLOAT;if(n===Ps)return i.HALF_FLOAT;if(n===Gc)return i.ALPHA;if(n===Wc)return i.RGB;if(n===mn)return i.RGBA;if(n===Xc)return i.LUMINANCE;if(n===qc)return i.LUMINANCE_ALPHA;if(n===Vi)return i.DEPTH_COMPONENT;if(n===$i)return i.DEPTH_STENCIL;if(n===Yc)return i.RED;if(n===nl)return i.RED_INTEGER;if(n===Zc)return i.RG;if(n===il)return i.RG_INTEGER;if(n===sl)return i.RGBA_INTEGER;if(n===fr||n===pr||n===mr||n===gr)if(o===fe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===fr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===pr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===mr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===fr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===pr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===mr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===gr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ya||n===Za||n===$a||n===Ka)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ya)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Za)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===$a)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ka)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ja||n===Qa||n===ja)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ja||n===Qa)return o===fe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ja)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===to||n===eo||n===no||n===io||n===so||n===ro||n===ao||n===oo||n===lo||n===co||n===ho||n===uo||n===fo||n===po)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===to)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===eo)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===no)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===io)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===so)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ro)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ao)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===oo)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===lo)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===co)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ho)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===uo)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===fo)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===po)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===xr||n===mo||n===go)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===xr)return o===fe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===mo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===go)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===$c||n===xo||n===_o||n===vo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===xr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===xo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===_o)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===vo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Zi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Fo=class extends De{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},ae=class extends Ge{constructor(){super(),this.isGroup=!0,this.type="Group"}},v0={type:"move"},bs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ae,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ae,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ae,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),f=this._getHandJoint(c,x);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),p=.02,g=.005;c.inputState.pinching&&u>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(v0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ae;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},y0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,M0=`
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

}`,Bo=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new Qe,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new on({vertexShader:y0,fragmentShader:M0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new rt(new Te(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Oo=class extends ei{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,p=null,g=null,x=new Bo,m=e.getContextAttributes(),f=null,b=null,M=[],_=[],I=new Wt,A=null,R=new De;R.viewport=new pe;let P=new De;P.viewport=new pe;let S=[R,P],v=new Fo,C=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let lt=M[Q];return lt===void 0&&(lt=new bs,M[Q]=lt),lt.getTargetRaySpace()},this.getControllerGrip=function(Q){let lt=M[Q];return lt===void 0&&(lt=new bs,M[Q]=lt),lt.getGripSpace()},this.getHand=function(Q){let lt=M[Q];return lt===void 0&&(lt=new bs,M[Q]=lt),lt.getHandSpace()};function k(Q){let lt=_.indexOf(Q.inputSource);if(lt===-1)return;let Ct=M[lt];Ct!==void 0&&(Ct.update(Q.inputSource,Q.frame,c||o),Ct.dispatchEvent({type:Q.type,data:Q.inputSource}))}function Y(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",Y),s.removeEventListener("inputsourceschange",et);for(let Q=0;Q<M.length;Q++){let lt=_[Q];lt!==null&&(_[Q]=null,M[Q].disconnect(lt))}C=null,O=null,x.reset(),t.setRenderTarget(f),p=null,u=null,d=null,s=null,b=null,te.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){a=Q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(f=t.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",Y),s.addEventListener("inputsourceschange",et),m.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(I),s.renderState.layers===void 0){let lt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,lt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new zn(p.framebufferWidth,p.framebufferHeight,{format:mn,type:On,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let lt=null,Ct=null,pt=null;m.depth&&(pt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,lt=m.stencil?$i:Vi,Ct=m.stencil?Zi:xi);let Nt={colorFormat:e.RGBA8,depthFormat:pt,scaleFactor:r};d=new XRWebGLBinding(s,e),u=d.createProjectionLayer(Nt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),b=new zn(u.textureWidth,u.textureHeight,{format:mn,type:On,depthTexture:new Pr(u.textureWidth,u.textureHeight,Ct,void 0,void 0,void 0,void 0,void 0,void 0,lt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),te.setContext(s),te.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function et(Q){for(let lt=0;lt<Q.removed.length;lt++){let Ct=Q.removed[lt],pt=_.indexOf(Ct);pt>=0&&(_[pt]=null,M[pt].disconnect(Ct))}for(let lt=0;lt<Q.added.length;lt++){let Ct=Q.added[lt],pt=_.indexOf(Ct);if(pt===-1){for(let Ot=0;Ot<M.length;Ot++)if(Ot>=_.length){_.push(Ct),pt=Ot;break}else if(_[Ot]===null){_[Ot]=Ct,pt=Ot;break}if(pt===-1)break}let Nt=M[pt];Nt&&Nt.connect(Ct)}}let X=new D,at=new D;function q(Q,lt,Ct){X.setFromMatrixPosition(lt.matrixWorld),at.setFromMatrixPosition(Ct.matrixWorld);let pt=X.distanceTo(at),Nt=lt.projectionMatrix.elements,Ot=Ct.projectionMatrix.elements,St=Nt[14]/(Nt[10]-1),L=Nt[14]/(Nt[10]+1),N=(Nt[9]+1)/Nt[5],H=(Nt[9]-1)/Nt[5],T=(Nt[8]-1)/Nt[0],K=(Ot[8]+1)/Ot[0],$=St*T,tt=St*K,ot=pt/(-T+K),Et=ot*-T;if(lt.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(Et),Q.translateZ(ot),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),Nt[10]===-1)Q.projectionMatrix.copy(lt.projectionMatrix),Q.projectionMatrixInverse.copy(lt.projectionMatrixInverse);else{let mt=St+ot,w=L+ot,y=$-Et,z=tt+(pt-Et),j=N*L/w*mt,it=H*L/w*mt;Q.projectionMatrix.makePerspective(y,z,j,it,mt,w),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function ht(Q,lt){lt===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(lt.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let lt=Q.near,Ct=Q.far;x.texture!==null&&(x.depthNear>0&&(lt=x.depthNear),x.depthFar>0&&(Ct=x.depthFar)),v.near=P.near=R.near=lt,v.far=P.far=R.far=Ct,(C!==v.near||O!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),C=v.near,O=v.far),R.layers.mask=Q.layers.mask|2,P.layers.mask=Q.layers.mask|4,v.layers.mask=R.layers.mask|P.layers.mask;let pt=Q.parent,Nt=v.cameras;ht(v,pt);for(let Ot=0;Ot<Nt.length;Ot++)ht(Nt[Ot],pt);Nt.length===2?q(v,R,P):v.projectionMatrix.copy(R.projectionMatrix),xt(Q,v,pt)};function xt(Q,lt,Ct){Ct===null?Q.matrix.copy(lt.matrixWorld):(Q.matrix.copy(Ct.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(lt.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(lt.projectionMatrix),Q.projectionMatrixInverse.copy(lt.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=Mo*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(Q){l=Q,u!==null&&(u.fixedFoveation=Q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Q)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(v)};let Rt=null;function Ht(Q,lt){if(h=lt.getViewerPose(c||o),g=lt,h!==null){let Ct=h.views;p!==null&&(t.setRenderTargetFramebuffer(b,p.framebuffer),t.setRenderTarget(b));let pt=!1;Ct.length!==v.cameras.length&&(v.cameras.length=0,pt=!0);for(let Ot=0;Ot<Ct.length;Ot++){let St=Ct[Ot],L=null;if(p!==null)L=p.getViewport(St);else{let H=d.getViewSubImage(u,St);L=H.viewport,Ot===0&&(t.setRenderTargetTextures(b,H.colorTexture,u.ignoreDepthValues?void 0:H.depthStencilTexture),t.setRenderTarget(b))}let N=S[Ot];N===void 0&&(N=new De,N.layers.enable(Ot),N.viewport=new pe,S[Ot]=N),N.matrix.fromArray(St.transform.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale),N.projectionMatrix.fromArray(St.projectionMatrix),N.projectionMatrixInverse.copy(N.projectionMatrix).invert(),N.viewport.set(L.x,L.y,L.width,L.height),Ot===0&&(v.matrix.copy(N.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),pt===!0&&v.cameras.push(N)}let Nt=s.enabledFeatures;if(Nt&&Nt.includes("depth-sensing")){let Ot=d.getDepthInformation(Ct[0]);Ot&&Ot.isValid&&Ot.texture&&x.init(t,Ot,s.renderState)}}for(let Ct=0;Ct<M.length;Ct++){let pt=_[Ct],Nt=M[Ct];pt!==null&&Nt!==void 0&&Nt.update(pt,lt,c||o)}Rt&&Rt(Q,lt),lt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:lt}),g=null}let te=new eh;te.setAnimationLoop(Ht),this.setAnimationLoop=function(Q){Rt=Q},this.dispose=function(){}}},hi=new an,b0=new Ee;function S0(i,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,th(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,b,M,_){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),d(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f)):f.isMeshStandardMaterial?(r(m,f),u(m,f),f.isMeshPhysicalMaterial&&p(m,f,_)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),x(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(o(m,f),f.isLineDashedMaterial&&a(m,f)):f.isPointsMaterial?l(m,f,b,M):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===ze&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===ze&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let b=t.get(f),M=b.envMap,_=b.envMapRotation;M&&(m.envMap.value=M,hi.copy(_),hi.x*=-1,hi.y*=-1,hi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(hi.y*=-1,hi.z*=-1),m.envMapRotation.value.setFromMatrix4(b0.makeRotationFromEuler(hi)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function o(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function a(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,b,M){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*b,m.scale.value=M*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function d(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function u(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,b){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===ze&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function x(m,f){let b=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function E0(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,M){let _=M.program;n.uniformBlockBinding(b,_)}function c(b,M){let _=s[b.id];_===void 0&&(g(b),_=h(b),s[b.id]=_,b.addEventListener("dispose",m));let I=M.program;n.updateUBOMapping(b,I);let A=t.render.frame;r[b.id]!==A&&(u(b),r[b.id]=A)}function h(b){let M=d();b.__bindingPointIndex=M;let _=i.createBuffer(),I=b.__size,A=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,I,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,_),_}function d(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(b){let M=s[b.id],_=b.uniforms,I=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let A=0,R=_.length;A<R;A++){let P=Array.isArray(_[A])?_[A]:[_[A]];for(let S=0,v=P.length;S<v;S++){let C=P[S];if(p(C,A,S,I)===!0){let O=C.__offset,k=Array.isArray(C.value)?C.value:[C.value],Y=0;for(let et=0;et<k.length;et++){let X=k[et],at=x(X);typeof X=="number"||typeof X=="boolean"?(C.__data[0]=X,i.bufferSubData(i.UNIFORM_BUFFER,O+Y,C.__data)):X.isMatrix3?(C.__data[0]=X.elements[0],C.__data[1]=X.elements[1],C.__data[2]=X.elements[2],C.__data[3]=0,C.__data[4]=X.elements[3],C.__data[5]=X.elements[4],C.__data[6]=X.elements[5],C.__data[7]=0,C.__data[8]=X.elements[6],C.__data[9]=X.elements[7],C.__data[10]=X.elements[8],C.__data[11]=0):(X.toArray(C.__data,Y),Y+=at.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,O,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(b,M,_,I){let A=b.value,R=M+"_"+_;if(I[R]===void 0)return typeof A=="number"||typeof A=="boolean"?I[R]=A:I[R]=A.clone(),!0;{let P=I[R];if(typeof A=="number"||typeof A=="boolean"){if(P!==A)return I[R]=A,!0}else if(P.equals(A)===!1)return P.copy(A),!0}return!1}function g(b){let M=b.uniforms,_=0,I=16;for(let R=0,P=M.length;R<P;R++){let S=Array.isArray(M[R])?M[R]:[M[R]];for(let v=0,C=S.length;v<C;v++){let O=S[v],k=Array.isArray(O.value)?O.value:[O.value];for(let Y=0,et=k.length;Y<et;Y++){let X=k[Y],at=x(X),q=_%I,ht=q%at.boundary,xt=q+ht;_+=ht,xt!==0&&I-xt<at.storage&&(_+=I-xt),O.__data=new Float32Array(at.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=_,_+=at.storage}}}let A=_%I;return A>0&&(_+=I-A),b.__size=_,b.__cache={},this}function x(b){let M={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(M.boundary=4,M.storage=4):b.isVector2?(M.boundary=8,M.storage=8):b.isVector3||b.isColor?(M.boundary=16,M.storage=12):b.isVector4?(M.boundary=16,M.storage=16):b.isMatrix3?(M.boundary=48,M.storage=48):b.isMatrix4?(M.boundary=64,M.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),M}function m(b){let M=b.target;M.removeEventListener("dispose",m);let _=o.indexOf(M.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function f(){for(let b in s)i.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:l,update:c,dispose:f}}var Ir=class{constructor(t={}){let{canvas:e=Au(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,f=null,b=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Me,this.toneMapping=jn,this.toneMappingExposure=1;let _=this,I=!1,A=0,R=0,P=null,S=-1,v=null,C=new pe,O=new pe,k=null,Y=new jt(0),et=0,X=e.width,at=e.height,q=1,ht=null,xt=null,Rt=new pe(0,0,X,at),Ht=new pe(0,0,X,at),te=!1,Q=new ws,lt=!1,Ct=!1,pt=new Ee,Nt=new Ee,Ot=new D,St=new pe,L={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},N=!1;function H(){return P===null?q:1}let T=n;function K(E,F){return e.getContext(E,F)}try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Qo}`),e.addEventListener("webglcontextlost",nt,!1),e.addEventListener("webglcontextrestored",bt,!1),e.addEventListener("webglcontextcreationerror",yt,!1),T===null){let F="webgl2";if(T=K(F,E),T===null)throw K(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let $,tt,ot,Et,mt,w,y,z,j,it,J,Dt,vt,Tt,ne,ut,wt,zt,Gt,At,ee,$t,me,U;function _t(){$=new kp(T),$.init(),$t=new _0(T,$),tt=new Up(T,$,t,$t),ot=new m0(T,$),tt.reverseDepthBuffer&&u&&ot.buffers.depth.setReversed(!0),Et=new Gp(T),mt=new n0,w=new x0(T,$,ot,mt,tt,$t,Et),y=new Fp(_),z=new zp(_),j=new $u(T),me=new Lp(T,j),it=new Hp(T,j,Et,me),J=new Xp(T,it,j,Et),Gt=new Wp(T,tt,w),ut=new Np(mt),Dt=new e0(_,y,z,$,tt,me,ut),vt=new S0(_,mt),Tt=new s0,ne=new h0($),zt=new Ip(_,y,z,ot,J,p,l),wt=new f0(_,J,tt),U=new E0(T,Et,tt,ot),At=new Dp(T,$,Et),ee=new Vp(T,$,Et),Et.programs=Dt.programs,_.capabilities=tt,_.extensions=$,_.properties=mt,_.renderLists=Tt,_.shadowMap=wt,_.state=ot,_.info=Et}_t();let Z=new Oo(_,T);this.xr=Z,this.getContext=function(){return T},this.getContextAttributes=function(){return T.getContextAttributes()},this.forceContextLoss=function(){let E=$.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=$.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(E){E!==void 0&&(q=E,this.setSize(X,at,!1))},this.getSize=function(E){return E.set(X,at)},this.setSize=function(E,F,V=!0){if(Z.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=E,at=F,e.width=Math.floor(E*q),e.height=Math.floor(F*q),V===!0&&(e.style.width=E+"px",e.style.height=F+"px"),this.setViewport(0,0,E,F)},this.getDrawingBufferSize=function(E){return E.set(X*q,at*q).floor()},this.setDrawingBufferSize=function(E,F,V){X=E,at=F,q=V,e.width=Math.floor(E*V),e.height=Math.floor(F*V),this.setViewport(0,0,E,F)},this.getCurrentViewport=function(E){return E.copy(C)},this.getViewport=function(E){return E.copy(Rt)},this.setViewport=function(E,F,V,G){E.isVector4?Rt.set(E.x,E.y,E.z,E.w):Rt.set(E,F,V,G),ot.viewport(C.copy(Rt).multiplyScalar(q).round())},this.getScissor=function(E){return E.copy(Ht)},this.setScissor=function(E,F,V,G){E.isVector4?Ht.set(E.x,E.y,E.z,E.w):Ht.set(E,F,V,G),ot.scissor(O.copy(Ht).multiplyScalar(q).round())},this.getScissorTest=function(){return te},this.setScissorTest=function(E){ot.setScissorTest(te=E)},this.setOpaqueSort=function(E){ht=E},this.setTransparentSort=function(E){xt=E},this.getClearColor=function(E){return E.copy(zt.getClearColor())},this.setClearColor=function(){zt.setClearColor.apply(zt,arguments)},this.getClearAlpha=function(){return zt.getClearAlpha()},this.setClearAlpha=function(){zt.setClearAlpha.apply(zt,arguments)},this.clear=function(E=!0,F=!0,V=!0){let G=0;if(E){let B=!1;if(P!==null){let dt=P.texture.format;B=dt===sl||dt===il||dt===nl}if(B){let dt=P.texture.type,Mt=dt===On||dt===xi||dt===Es||dt===Zi||dt===tl||dt===el,Pt=zt.getClearColor(),It=zt.getClearAlpha(),Xt=Pt.r,Yt=Pt.g,Lt=Pt.b;Mt?(g[0]=Xt,g[1]=Yt,g[2]=Lt,g[3]=It,T.clearBufferuiv(T.COLOR,0,g)):(x[0]=Xt,x[1]=Yt,x[2]=Lt,x[3]=It,T.clearBufferiv(T.COLOR,0,x))}else G|=T.COLOR_BUFFER_BIT}F&&(G|=T.DEPTH_BUFFER_BIT),V&&(G|=T.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),T.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",nt,!1),e.removeEventListener("webglcontextrestored",bt,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),Tt.dispose(),ne.dispose(),mt.dispose(),y.dispose(),z.dispose(),J.dispose(),me.dispose(),U.dispose(),Dt.dispose(),Z.dispose(),Z.removeEventListener("sessionstart",wl),Z.removeEventListener("sessionend",Al),si.stop()};function nt(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function bt(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;let E=Et.autoReset,F=wt.enabled,V=wt.autoUpdate,G=wt.needsUpdate,B=wt.type;_t(),Et.autoReset=E,wt.enabled=F,wt.autoUpdate=V,wt.needsUpdate=G,wt.type=B}function yt(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function qt(E){let F=E.target;F.removeEventListener("dispose",qt),Se(F)}function Se(E){Fe(E),mt.remove(E)}function Fe(E){let F=mt.get(E).programs;F!==void 0&&(F.forEach(function(V){Dt.releaseProgram(V)}),E.isShaderMaterial&&Dt.releaseShaderCache(E))}this.renderBufferDirect=function(E,F,V,G,B,dt){F===null&&(F=L);let Mt=B.isMesh&&B.matrixWorld.determinant()<0,Pt=Fh(E,F,V,G,B);ot.setMaterial(G,Mt);let It=V.index,Xt=1;if(G.wireframe===!0){if(It=it.getWireframeAttribute(V),It===void 0)return;Xt=2}let Yt=V.drawRange,Lt=V.attributes.position,re=Yt.start*Xt,ge=(Yt.start+Yt.count)*Xt;dt!==null&&(re=Math.max(re,dt.start*Xt),ge=Math.min(ge,(dt.start+dt.count)*Xt)),It!==null?(re=Math.max(re,0),ge=Math.min(ge,It.count)):Lt!=null&&(re=Math.max(re,0),ge=Math.min(ge,Lt.count));let _e=ge-re;if(_e<0||_e===1/0)return;me.setup(B,G,Pt,V,It);let qe,le=At;if(It!==null&&(qe=j.get(It),le=ee,le.setIndex(qe)),B.isMesh)G.wireframe===!0?(ot.setLineWidth(G.wireframeLinewidth*H()),le.setMode(T.LINES)):le.setMode(T.TRIANGLES);else if(B.isLine){let Ut=G.linewidth;Ut===void 0&&(Ut=1),ot.setLineWidth(Ut*H()),B.isLineSegments?le.setMode(T.LINES):B.isLineLoop?le.setMode(T.LINE_LOOP):le.setMode(T.LINE_STRIP)}else B.isPoints?le.setMode(T.POINTS):B.isSprite&&le.setMode(T.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)le.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if($.get("WEBGL_multi_draw"))le.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let Ut=B._multiDrawStarts,An=B._multiDrawCounts,ce=B._multiDrawCount,un=It?j.get(It).bytesPerElement:1,Ti=mt.get(G).currentProgram.getUniforms();for(let $e=0;$e<ce;$e++)Ti.setValue(T,"_gl_DrawID",$e),le.render(Ut[$e]/un,An[$e])}else if(B.isInstancedMesh)le.renderInstances(re,_e,B.count);else if(V.isInstancedBufferGeometry){let Ut=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,An=Math.min(V.instanceCount,Ut);le.renderInstances(re,_e,An)}else le.render(re,_e)};function de(E,F,V){E.transparent===!0&&E.side===be&&E.forceSinglePass===!1?(E.side=ze,E.needsUpdate=!0,Ws(E,F,V),E.side=ti,E.needsUpdate=!0,Ws(E,F,V),E.side=be):Ws(E,F,V)}this.compile=function(E,F,V=null){V===null&&(V=E),f=ne.get(V),f.init(F),M.push(f),V.traverseVisible(function(B){B.isLight&&B.layers.test(F.layers)&&(f.pushLight(B),B.castShadow&&f.pushShadow(B))}),E!==V&&E.traverseVisible(function(B){B.isLight&&B.layers.test(F.layers)&&(f.pushLight(B),B.castShadow&&f.pushShadow(B))}),f.setupLights();let G=new Set;return E.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let dt=B.material;if(dt)if(Array.isArray(dt))for(let Mt=0;Mt<dt.length;Mt++){let Pt=dt[Mt];de(Pt,V,B),G.add(Pt)}else de(dt,V,B),G.add(dt)}),M.pop(),f=null,G},this.compileAsync=function(E,F,V=null){let G=this.compile(E,F,V);return new Promise(B=>{function dt(){if(G.forEach(function(Mt){mt.get(Mt).currentProgram.isReady()&&G.delete(Mt)}),G.size===0){B(E);return}setTimeout(dt,10)}$.get("KHR_parallel_shader_compile")!==null?dt():setTimeout(dt,10)})};let hn=null;function wn(E){hn&&hn(E)}function wl(){si.stop()}function Al(){si.start()}let si=new eh;si.setAnimationLoop(wn),typeof self<"u"&&si.setContext(self),this.setAnimationLoop=function(E){hn=E,Z.setAnimationLoop(E),E===null?si.stop():si.start()},Z.addEventListener("sessionstart",wl),Z.addEventListener("sessionend",Al),this.render=function(E,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),Z.enabled===!0&&Z.isPresenting===!0&&(Z.cameraAutoUpdate===!0&&Z.updateCamera(F),F=Z.getCamera()),E.isScene===!0&&E.onBeforeRender(_,E,F,P),f=ne.get(E,M.length),f.init(F),M.push(f),Nt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),Q.setFromProjectionMatrix(Nt),Ct=this.localClippingEnabled,lt=ut.init(this.clippingPlanes,Ct),m=Tt.get(E,b.length),m.init(),b.push(m),Z.enabled===!0&&Z.isPresenting===!0){let dt=_.xr.getDepthSensingMesh();dt!==null&&na(dt,F,-1/0,_.sortObjects)}na(E,F,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(ht,xt),N=Z.enabled===!1||Z.isPresenting===!1||Z.hasDepthSensing()===!1,N&&zt.addToRenderList(m,E),this.info.render.frame++,lt===!0&&ut.beginShadows();let V=f.state.shadowsArray;wt.render(V,E,F),lt===!0&&ut.endShadows(),this.info.autoReset===!0&&this.info.reset();let G=m.opaque,B=m.transmissive;if(f.setupLights(),F.isArrayCamera){let dt=F.cameras;if(B.length>0)for(let Mt=0,Pt=dt.length;Mt<Pt;Mt++){let It=dt[Mt];Cl(G,B,E,It)}N&&zt.render(E);for(let Mt=0,Pt=dt.length;Mt<Pt;Mt++){let It=dt[Mt];Rl(m,E,It,It.viewport)}}else B.length>0&&Cl(G,B,E,F),N&&zt.render(E),Rl(m,E,F);P!==null&&(w.updateMultisampleRenderTarget(P),w.updateRenderTargetMipmap(P)),E.isScene===!0&&E.onAfterRender(_,E,F),me.resetDefaultState(),S=-1,v=null,M.pop(),M.length>0?(f=M[M.length-1],lt===!0&&ut.setGlobalState(_.clippingPlanes,f.state.camera)):f=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function na(E,F,V,G){if(E.visible===!1)return;if(E.layers.test(F.layers)){if(E.isGroup)V=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(F);else if(E.isLight)f.pushLight(E),E.castShadow&&f.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||Q.intersectsSprite(E)){G&&St.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Nt);let Mt=J.update(E),Pt=E.material;Pt.visible&&m.push(E,Mt,Pt,V,St.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||Q.intersectsObject(E))){let Mt=J.update(E),Pt=E.material;if(G&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),St.copy(E.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),St.copy(Mt.boundingSphere.center)),St.applyMatrix4(E.matrixWorld).applyMatrix4(Nt)),Array.isArray(Pt)){let It=Mt.groups;for(let Xt=0,Yt=It.length;Xt<Yt;Xt++){let Lt=It[Xt],re=Pt[Lt.materialIndex];re&&re.visible&&m.push(E,Mt,re,V,St.z,Lt)}}else Pt.visible&&m.push(E,Mt,Pt,V,St.z,null)}}let dt=E.children;for(let Mt=0,Pt=dt.length;Mt<Pt;Mt++)na(dt[Mt],F,V,G)}function Rl(E,F,V,G){let B=E.opaque,dt=E.transmissive,Mt=E.transparent;f.setupLightsView(V),lt===!0&&ut.setGlobalState(_.clippingPlanes,V),G&&ot.viewport(C.copy(G)),B.length>0&&Gs(B,F,V),dt.length>0&&Gs(dt,F,V),Mt.length>0&&Gs(Mt,F,V),ot.buffers.depth.setTest(!0),ot.buffers.depth.setMask(!0),ot.buffers.color.setMask(!0),ot.setPolygonOffset(!1)}function Cl(E,F,V,G){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[G.id]===void 0&&(f.state.transmissionRenderTarget[G.id]=new zn(1,1,{generateMipmaps:!0,type:$.has("EXT_color_buffer_half_float")||$.has("EXT_color_buffer_float")?Ps:On,minFilter:gi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ie.workingColorSpace}));let dt=f.state.transmissionRenderTarget[G.id],Mt=G.viewport||C;dt.setSize(Mt.z,Mt.w);let Pt=_.getRenderTarget();_.setRenderTarget(dt),_.getClearColor(Y),et=_.getClearAlpha(),et<1&&_.setClearColor(16777215,.5),_.clear(),N&&zt.render(V);let It=_.toneMapping;_.toneMapping=jn;let Xt=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),f.setupLightsView(G),lt===!0&&ut.setGlobalState(_.clippingPlanes,G),Gs(E,V,G),w.updateMultisampleRenderTarget(dt),w.updateRenderTargetMipmap(dt),$.has("WEBGL_multisampled_render_to_texture")===!1){let Yt=!1;for(let Lt=0,re=F.length;Lt<re;Lt++){let ge=F[Lt],_e=ge.object,qe=ge.geometry,le=ge.material,Ut=ge.group;if(le.side===be&&_e.layers.test(G.layers)){let An=le.side;le.side=ze,le.needsUpdate=!0,Pl(_e,V,G,qe,le,Ut),le.side=An,le.needsUpdate=!0,Yt=!0}}Yt===!0&&(w.updateMultisampleRenderTarget(dt),w.updateRenderTargetMipmap(dt))}_.setRenderTarget(Pt),_.setClearColor(Y,et),Xt!==void 0&&(G.viewport=Xt),_.toneMapping=It}function Gs(E,F,V){let G=F.isScene===!0?F.overrideMaterial:null;for(let B=0,dt=E.length;B<dt;B++){let Mt=E[B],Pt=Mt.object,It=Mt.geometry,Xt=G===null?Mt.material:G,Yt=Mt.group;Pt.layers.test(V.layers)&&Pl(Pt,F,V,It,Xt,Yt)}}function Pl(E,F,V,G,B,dt){E.onBeforeRender(_,F,V,G,B,dt),E.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),B.onBeforeRender(_,F,V,G,E,dt),B.transparent===!0&&B.side===be&&B.forceSinglePass===!1?(B.side=ze,B.needsUpdate=!0,_.renderBufferDirect(V,F,G,B,E,dt),B.side=ti,B.needsUpdate=!0,_.renderBufferDirect(V,F,G,B,E,dt),B.side=be):_.renderBufferDirect(V,F,G,B,E,dt),E.onAfterRender(_,F,V,G,B,dt)}function Ws(E,F,V){F.isScene!==!0&&(F=L);let G=mt.get(E),B=f.state.lights,dt=f.state.shadowsArray,Mt=B.state.version,Pt=Dt.getParameters(E,B.state,dt,F,V),It=Dt.getProgramCacheKey(Pt),Xt=G.programs;G.environment=E.isMeshStandardMaterial?F.environment:null,G.fog=F.fog,G.envMap=(E.isMeshStandardMaterial?z:y).get(E.envMap||G.environment),G.envMapRotation=G.environment!==null&&E.envMap===null?F.environmentRotation:E.envMapRotation,Xt===void 0&&(E.addEventListener("dispose",qt),Xt=new Map,G.programs=Xt);let Yt=Xt.get(It);if(Yt!==void 0){if(G.currentProgram===Yt&&G.lightsStateVersion===Mt)return Ll(E,Pt),Yt}else Pt.uniforms=Dt.getUniforms(E),E.onBeforeCompile(Pt,_),Yt=Dt.acquireProgram(Pt,It),Xt.set(It,Yt),G.uniforms=Pt.uniforms;let Lt=G.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Lt.clippingPlanes=ut.uniform),Ll(E,Pt),G.needsLights=Oh(E),G.lightsStateVersion=Mt,G.needsLights&&(Lt.ambientLightColor.value=B.state.ambient,Lt.lightProbe.value=B.state.probe,Lt.directionalLights.value=B.state.directional,Lt.directionalLightShadows.value=B.state.directionalShadow,Lt.spotLights.value=B.state.spot,Lt.spotLightShadows.value=B.state.spotShadow,Lt.rectAreaLights.value=B.state.rectArea,Lt.ltc_1.value=B.state.rectAreaLTC1,Lt.ltc_2.value=B.state.rectAreaLTC2,Lt.pointLights.value=B.state.point,Lt.pointLightShadows.value=B.state.pointShadow,Lt.hemisphereLights.value=B.state.hemi,Lt.directionalShadowMap.value=B.state.directionalShadowMap,Lt.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Lt.spotShadowMap.value=B.state.spotShadowMap,Lt.spotLightMatrix.value=B.state.spotLightMatrix,Lt.spotLightMap.value=B.state.spotLightMap,Lt.pointShadowMap.value=B.state.pointShadowMap,Lt.pointShadowMatrix.value=B.state.pointShadowMatrix),G.currentProgram=Yt,G.uniformsList=null,Yt}function Il(E){if(E.uniformsList===null){let F=E.currentProgram.getUniforms();E.uniformsList=Wi.seqWithValue(F.seq,E.uniforms)}return E.uniformsList}function Ll(E,F){let V=mt.get(E);V.outputColorSpace=F.outputColorSpace,V.batching=F.batching,V.batchingColor=F.batchingColor,V.instancing=F.instancing,V.instancingColor=F.instancingColor,V.instancingMorph=F.instancingMorph,V.skinning=F.skinning,V.morphTargets=F.morphTargets,V.morphNormals=F.morphNormals,V.morphColors=F.morphColors,V.morphTargetsCount=F.morphTargetsCount,V.numClippingPlanes=F.numClippingPlanes,V.numIntersection=F.numClipIntersection,V.vertexAlphas=F.vertexAlphas,V.vertexTangents=F.vertexTangents,V.toneMapping=F.toneMapping}function Fh(E,F,V,G,B){F.isScene!==!0&&(F=L),w.resetTextureUnits();let dt=F.fog,Mt=G.isMeshStandardMaterial?F.environment:null,Pt=P===null?_.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:ns,It=(G.isMeshStandardMaterial?z:y).get(G.envMap||Mt),Xt=G.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Yt=!!V.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Lt=!!V.morphAttributes.position,re=!!V.morphAttributes.normal,ge=!!V.morphAttributes.color,_e=jn;G.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(_e=_.toneMapping);let qe=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,le=qe!==void 0?qe.length:0,Ut=mt.get(G),An=f.state.lights;if(lt===!0&&(Ct===!0||E!==v)){let nn=E===v&&G.id===S;ut.setState(G,E,nn)}let ce=!1;G.version===Ut.__version?(Ut.needsLights&&Ut.lightsStateVersion!==An.state.version||Ut.outputColorSpace!==Pt||B.isBatchedMesh&&Ut.batching===!1||!B.isBatchedMesh&&Ut.batching===!0||B.isBatchedMesh&&Ut.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Ut.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Ut.instancing===!1||!B.isInstancedMesh&&Ut.instancing===!0||B.isSkinnedMesh&&Ut.skinning===!1||!B.isSkinnedMesh&&Ut.skinning===!0||B.isInstancedMesh&&Ut.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Ut.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Ut.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Ut.instancingMorph===!1&&B.morphTexture!==null||Ut.envMap!==It||G.fog===!0&&Ut.fog!==dt||Ut.numClippingPlanes!==void 0&&(Ut.numClippingPlanes!==ut.numPlanes||Ut.numIntersection!==ut.numIntersection)||Ut.vertexAlphas!==Xt||Ut.vertexTangents!==Yt||Ut.morphTargets!==Lt||Ut.morphNormals!==re||Ut.morphColors!==ge||Ut.toneMapping!==_e||Ut.morphTargetsCount!==le)&&(ce=!0):(ce=!0,Ut.__version=G.version);let un=Ut.currentProgram;ce===!0&&(un=Ws(G,F,B));let Ti=!1,$e=!1,ds=!1,ve=un.getUniforms(),yn=Ut.uniforms;if(ot.useProgram(un.program)&&(Ti=!0,$e=!0,ds=!0),G.id!==S&&(S=G.id,$e=!0),Ti||v!==E){ot.buffers.depth.getReversed()?(pt.copy(E.projectionMatrix),Cu(pt),Pu(pt),ve.setValue(T,"projectionMatrix",pt)):ve.setValue(T,"projectionMatrix",E.projectionMatrix),ve.setValue(T,"viewMatrix",E.matrixWorldInverse);let Gn=ve.map.cameraPosition;Gn!==void 0&&Gn.setValue(T,Ot.setFromMatrixPosition(E.matrixWorld)),tt.logarithmicDepthBuffer&&ve.setValue(T,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&ve.setValue(T,"isOrthographic",E.isOrthographicCamera===!0),v!==E&&(v=E,$e=!0,ds=!0)}if(B.isSkinnedMesh){ve.setOptional(T,B,"bindMatrix"),ve.setOptional(T,B,"bindMatrixInverse");let nn=B.skeleton;nn&&(nn.boneTexture===null&&nn.computeBoneTexture(),ve.setValue(T,"boneTexture",nn.boneTexture,w))}B.isBatchedMesh&&(ve.setOptional(T,B,"batchingTexture"),ve.setValue(T,"batchingTexture",B._matricesTexture,w),ve.setOptional(T,B,"batchingIdTexture"),ve.setValue(T,"batchingIdTexture",B._indirectTexture,w),ve.setOptional(T,B,"batchingColorTexture"),B._colorsTexture!==null&&ve.setValue(T,"batchingColorTexture",B._colorsTexture,w));let fs=V.morphAttributes;if((fs.position!==void 0||fs.normal!==void 0||fs.color!==void 0)&&Gt.update(B,V,un),($e||Ut.receiveShadow!==B.receiveShadow)&&(Ut.receiveShadow=B.receiveShadow,ve.setValue(T,"receiveShadow",B.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(yn.envMap.value=It,yn.flipEnvMap.value=It.isCubeTexture&&It.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&F.environment!==null&&(yn.envMapIntensity.value=F.environmentIntensity),$e&&(ve.setValue(T,"toneMappingExposure",_.toneMappingExposure),Ut.needsLights&&Bh(yn,ds),dt&&G.fog===!0&&vt.refreshFogUniforms(yn,dt),vt.refreshMaterialUniforms(yn,G,q,at,f.state.transmissionRenderTarget[E.id]),Wi.upload(T,Il(Ut),yn,w)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Wi.upload(T,Il(Ut),yn,w),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&ve.setValue(T,"center",B.center),ve.setValue(T,"modelViewMatrix",B.modelViewMatrix),ve.setValue(T,"normalMatrix",B.normalMatrix),ve.setValue(T,"modelMatrix",B.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){let nn=G.uniformsGroups;for(let Gn=0,Wn=nn.length;Gn<Wn;Gn++){let Dl=nn[Gn];U.update(Dl,un),U.bind(Dl,un)}}return un}function Bh(E,F){E.ambientLightColor.needsUpdate=F,E.lightProbe.needsUpdate=F,E.directionalLights.needsUpdate=F,E.directionalLightShadows.needsUpdate=F,E.pointLights.needsUpdate=F,E.pointLightShadows.needsUpdate=F,E.spotLights.needsUpdate=F,E.spotLightShadows.needsUpdate=F,E.rectAreaLights.needsUpdate=F,E.hemisphereLights.needsUpdate=F}function Oh(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(E,F,V){mt.get(E.texture).__webglTexture=F,mt.get(E.depthTexture).__webglTexture=V;let G=mt.get(E);G.__hasExternalTextures=!0,G.__autoAllocateDepthBuffer=V===void 0,G.__autoAllocateDepthBuffer||$.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),G.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,F){let V=mt.get(E);V.__webglFramebuffer=F,V.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(E,F=0,V=0){P=E,A=F,R=V;let G=!0,B=null,dt=!1,Mt=!1;if(E){let It=mt.get(E);if(It.__useDefaultFramebuffer!==void 0)ot.bindFramebuffer(T.FRAMEBUFFER,null),G=!1;else if(It.__webglFramebuffer===void 0)w.setupRenderTarget(E);else if(It.__hasExternalTextures)w.rebindTextures(E,mt.get(E.texture).__webglTexture,mt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Lt=E.depthTexture;if(It.__boundDepthTexture!==Lt){if(Lt!==null&&mt.has(Lt)&&(E.width!==Lt.image.width||E.height!==Lt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");w.setupDepthRenderbuffer(E)}}let Xt=E.texture;(Xt.isData3DTexture||Xt.isDataArrayTexture||Xt.isCompressedArrayTexture)&&(Mt=!0);let Yt=mt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Yt[F])?B=Yt[F][V]:B=Yt[F],dt=!0):E.samples>0&&w.useMultisampledRTT(E)===!1?B=mt.get(E).__webglMultisampledFramebuffer:Array.isArray(Yt)?B=Yt[V]:B=Yt,C.copy(E.viewport),O.copy(E.scissor),k=E.scissorTest}else C.copy(Rt).multiplyScalar(q).floor(),O.copy(Ht).multiplyScalar(q).floor(),k=te;if(ot.bindFramebuffer(T.FRAMEBUFFER,B)&&G&&ot.drawBuffers(E,B),ot.viewport(C),ot.scissor(O),ot.setScissorTest(k),dt){let It=mt.get(E.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_CUBE_MAP_POSITIVE_X+F,It.__webglTexture,V)}else if(Mt){let It=mt.get(E.texture),Xt=F||0;T.framebufferTextureLayer(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,It.__webglTexture,V||0,Xt)}S=-1},this.readRenderTargetPixels=function(E,F,V,G,B,dt,Mt){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pt=mt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Mt!==void 0&&(Pt=Pt[Mt]),Pt){ot.bindFramebuffer(T.FRAMEBUFFER,Pt);try{let It=E.texture,Xt=It.format,Yt=It.type;if(!tt.textureFormatReadable(Xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!tt.textureTypeReadable(Yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=E.width-G&&V>=0&&V<=E.height-B&&T.readPixels(F,V,G,B,$t.convert(Xt),$t.convert(Yt),dt)}finally{let It=P!==null?mt.get(P).__webglFramebuffer:null;ot.bindFramebuffer(T.FRAMEBUFFER,It)}}},this.readRenderTargetPixelsAsync=async function(E,F,V,G,B,dt,Mt){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pt=mt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Mt!==void 0&&(Pt=Pt[Mt]),Pt){let It=E.texture,Xt=It.format,Yt=It.type;if(!tt.textureFormatReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!tt.textureTypeReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(F>=0&&F<=E.width-G&&V>=0&&V<=E.height-B){ot.bindFramebuffer(T.FRAMEBUFFER,Pt);let Lt=T.createBuffer();T.bindBuffer(T.PIXEL_PACK_BUFFER,Lt),T.bufferData(T.PIXEL_PACK_BUFFER,dt.byteLength,T.STREAM_READ),T.readPixels(F,V,G,B,$t.convert(Xt),$t.convert(Yt),0);let re=P!==null?mt.get(P).__webglFramebuffer:null;ot.bindFramebuffer(T.FRAMEBUFFER,re);let ge=T.fenceSync(T.SYNC_GPU_COMMANDS_COMPLETE,0);return T.flush(),await Ru(T,ge,4),T.bindBuffer(T.PIXEL_PACK_BUFFER,Lt),T.getBufferSubData(T.PIXEL_PACK_BUFFER,0,dt),T.deleteBuffer(Lt),T.deleteSync(ge),dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,F=null,V=0){E.isTexture!==!0&&(ys("WebGLRenderer: copyFramebufferToTexture function signature has changed."),F=arguments[0]||null,E=arguments[1]);let G=Math.pow(2,-V),B=Math.floor(E.image.width*G),dt=Math.floor(E.image.height*G),Mt=F!==null?F.x:0,Pt=F!==null?F.y:0;w.setTexture2D(E,0),T.copyTexSubImage2D(T.TEXTURE_2D,V,0,0,Mt,Pt,B,dt),ot.unbindTexture()},this.copyTextureToTexture=function(E,F,V=null,G=null,B=0){E.isTexture!==!0&&(ys("WebGLRenderer: copyTextureToTexture function signature has changed."),G=arguments[0]||null,E=arguments[1],F=arguments[2],B=arguments[3]||0,V=null);let dt,Mt,Pt,It,Xt,Yt,Lt,re,ge,_e=E.isCompressedTexture?E.mipmaps[B]:E.image;V!==null?(dt=V.max.x-V.min.x,Mt=V.max.y-V.min.y,Pt=V.isBox3?V.max.z-V.min.z:1,It=V.min.x,Xt=V.min.y,Yt=V.isBox3?V.min.z:0):(dt=_e.width,Mt=_e.height,Pt=_e.depth||1,It=0,Xt=0,Yt=0),G!==null?(Lt=G.x,re=G.y,ge=G.z):(Lt=0,re=0,ge=0);let qe=$t.convert(F.format),le=$t.convert(F.type),Ut;F.isData3DTexture?(w.setTexture3D(F,0),Ut=T.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(w.setTexture2DArray(F,0),Ut=T.TEXTURE_2D_ARRAY):(w.setTexture2D(F,0),Ut=T.TEXTURE_2D),T.pixelStorei(T.UNPACK_FLIP_Y_WEBGL,F.flipY),T.pixelStorei(T.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),T.pixelStorei(T.UNPACK_ALIGNMENT,F.unpackAlignment);let An=T.getParameter(T.UNPACK_ROW_LENGTH),ce=T.getParameter(T.UNPACK_IMAGE_HEIGHT),un=T.getParameter(T.UNPACK_SKIP_PIXELS),Ti=T.getParameter(T.UNPACK_SKIP_ROWS),$e=T.getParameter(T.UNPACK_SKIP_IMAGES);T.pixelStorei(T.UNPACK_ROW_LENGTH,_e.width),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,_e.height),T.pixelStorei(T.UNPACK_SKIP_PIXELS,It),T.pixelStorei(T.UNPACK_SKIP_ROWS,Xt),T.pixelStorei(T.UNPACK_SKIP_IMAGES,Yt);let ds=E.isDataArrayTexture||E.isData3DTexture,ve=F.isDataArrayTexture||F.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){let yn=mt.get(E),fs=mt.get(F),nn=mt.get(yn.__renderTarget),Gn=mt.get(fs.__renderTarget);ot.bindFramebuffer(T.READ_FRAMEBUFFER,nn.__webglFramebuffer),ot.bindFramebuffer(T.DRAW_FRAMEBUFFER,Gn.__webglFramebuffer);for(let Wn=0;Wn<Pt;Wn++)ds&&T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,mt.get(E).__webglTexture,B,Yt+Wn),E.isDepthTexture?(ve&&T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,mt.get(F).__webglTexture,B,ge+Wn),T.blitFramebuffer(It,Xt,dt,Mt,Lt,re,dt,Mt,T.DEPTH_BUFFER_BIT,T.NEAREST)):ve?T.copyTexSubImage3D(Ut,B,Lt,re,ge+Wn,It,Xt,dt,Mt):T.copyTexSubImage2D(Ut,B,Lt,re,ge+Wn,It,Xt,dt,Mt);ot.bindFramebuffer(T.READ_FRAMEBUFFER,null),ot.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else ve?E.isDataTexture||E.isData3DTexture?T.texSubImage3D(Ut,B,Lt,re,ge,dt,Mt,Pt,qe,le,_e.data):F.isCompressedArrayTexture?T.compressedTexSubImage3D(Ut,B,Lt,re,ge,dt,Mt,Pt,qe,_e.data):T.texSubImage3D(Ut,B,Lt,re,ge,dt,Mt,Pt,qe,le,_e):E.isDataTexture?T.texSubImage2D(T.TEXTURE_2D,B,Lt,re,dt,Mt,qe,le,_e.data):E.isCompressedTexture?T.compressedTexSubImage2D(T.TEXTURE_2D,B,Lt,re,_e.width,_e.height,qe,_e.data):T.texSubImage2D(T.TEXTURE_2D,B,Lt,re,dt,Mt,qe,le,_e);T.pixelStorei(T.UNPACK_ROW_LENGTH,An),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,ce),T.pixelStorei(T.UNPACK_SKIP_PIXELS,un),T.pixelStorei(T.UNPACK_SKIP_ROWS,Ti),T.pixelStorei(T.UNPACK_SKIP_IMAGES,$e),B===0&&F.generateMipmaps&&T.generateMipmap(Ut),ot.unbindTexture()},this.copyTextureToTexture3D=function(E,F,V=null,G=null,B=0){return E.isTexture!==!0&&(ys("WebGLRenderer: copyTextureToTexture3D function signature has changed."),V=arguments[0]||null,G=arguments[1]||null,E=arguments[2],F=arguments[3],B=arguments[4]||0),ys('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,F,V,G,B)},this.initRenderTarget=function(E){mt.get(E).__webglFramebuffer===void 0&&w.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?w.setTextureCube(E,0):E.isData3DTexture?w.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?w.setTexture2DArray(E,0):w.setTexture2D(E,0),ot.unbindTexture()},this.resetState=function(){A=0,R=0,P=null,ot.reset(),me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=ie._getDrawingBufferColorSpace(t),e.unpackColorSpace=ie._getUnpackColorSpace()}};var Lr=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new jt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},As=class extends Ge{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new an,this.environmentIntensity=1,this.environmentRotation=new an,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var je=class extends Qe{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Dr=class i extends Ze{constructor(t=[new Wt(0,-.5),new Wt(.5,0),new Wt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Ve(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,d=new D,u=new Wt,p=new D,g=new D,x=new D,m=0,f=0;for(let b=0;b<=t.length-1;b++)switch(b){case 0:m=t[b+1].x-t[b].x,f=t[b+1].y-t[b].y,p.x=f*1,p.y=-m,p.z=f*0,x.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:m=t[b+1].x-t[b].x,f=t[b+1].y-t[b].y,p.x=f*1,p.y=-m,p.z=f*0,g.copy(p),p.x+=x.x,p.y+=x.y,p.z+=x.z,p.normalize(),l.push(p.x,p.y,p.z),x.copy(g)}for(let b=0;b<=e;b++){let M=n+b*h*s,_=Math.sin(M),I=Math.cos(M);for(let A=0;A<=t.length-1;A++){d.x=t[A].x*_,d.y=t[A].y,d.z=t[A].x*I,o.push(d.x,d.y,d.z),u.x=b/e,u.y=A/(t.length-1),a.push(u.x,u.y);let R=l[3*A+0]*_,P=l[3*A+1],S=l[3*A+0]*I;c.push(R,P,S)}}for(let b=0;b<e;b++)for(let M=0;M<t.length-1;M++){let _=M+b*t.length,I=_,A=_+t.length,R=_+t.length+1,P=_+1;r.push(I,A,P),r.push(R,P,A)}this.setIndex(r),this.setAttribute("position",new he(o,3)),this.setAttribute("uv",new he(a,2)),this.setAttribute("normal",new he(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Ji=class i extends Ze{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new D,h=new Wt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){let p=n+d/e*s;c.x=t*Math.cos(p),c.y=t*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new he(o,3)),this.setAttribute("normal",new he(a,3)),this.setAttribute("uv",new he(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},xe=class i extends Ze{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],p=[],g=0,x=[],m=n/2,f=0;b(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new he(d,3)),this.setAttribute("normal",new he(u,3)),this.setAttribute("uv",new he(p,2));function b(){let _=new D,I=new D,A=0,R=(e-t)/n;for(let P=0;P<=r;P++){let S=[],v=P/r,C=v*(e-t)+t;for(let O=0;O<=s;O++){let k=O/s,Y=k*l+a,et=Math.sin(Y),X=Math.cos(Y);I.x=C*et,I.y=-v*n+m,I.z=C*X,d.push(I.x,I.y,I.z),_.set(et,R,X).normalize(),u.push(_.x,_.y,_.z),p.push(k,1-v),S.push(g++)}x.push(S)}for(let P=0;P<s;P++)for(let S=0;S<r;S++){let v=x[S][P],C=x[S+1][P],O=x[S+1][P+1],k=x[S][P+1];(t>0||S!==0)&&(h.push(v,C,k),A+=3),(e>0||S!==r-1)&&(h.push(C,O,k),A+=3)}c.addGroup(f,A,0),f+=A}function M(_){let I=g,A=new Wt,R=new D,P=0,S=_===!0?t:e,v=_===!0?1:-1;for(let O=1;O<=s;O++)d.push(0,m*v,0),u.push(0,v,0),p.push(.5,.5),g++;let C=g;for(let O=0;O<=s;O++){let Y=O/s*l+a,et=Math.cos(Y),X=Math.sin(Y);R.x=S*X,R.y=m*v,R.z=S*et,d.push(R.x,R.y,R.z),u.push(0,v,0),A.x=et*.5+.5,A.y=X*.5*v+.5,p.push(A.x,A.y),g++}for(let O=0;O<s;O++){let k=I+O,Y=C+O;_===!0?h.push(Y,Y+1,k):h.push(Y+1,Y,k),P+=3}c.addGroup(f,P,_===!0?1:2),f+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Qi=class i extends xe{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},zo=class i extends Ze{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new he(r,3)),this.setAttribute("normal",new he(r.slice(),3)),this.setAttribute("uv",new he(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(b){let M=new D,_=new D,I=new D;for(let A=0;A<e.length;A+=3)p(e[A+0],M),p(e[A+1],_),p(e[A+2],I),l(M,_,I,b)}function l(b,M,_,I){let A=I+1,R=[];for(let P=0;P<=A;P++){R[P]=[];let S=b.clone().lerp(_,P/A),v=M.clone().lerp(_,P/A),C=A-P;for(let O=0;O<=C;O++)O===0&&P===A?R[P][O]=S:R[P][O]=S.clone().lerp(v,O/C)}for(let P=0;P<A;P++)for(let S=0;S<2*(A-P)-1;S++){let v=Math.floor(S/2);S%2===0?(u(R[P][v+1]),u(R[P+1][v]),u(R[P][v])):(u(R[P][v+1]),u(R[P+1][v+1]),u(R[P+1][v]))}}function c(b){let M=new D;for(let _=0;_<r.length;_+=3)M.x=r[_+0],M.y=r[_+1],M.z=r[_+2],M.normalize().multiplyScalar(b),r[_+0]=M.x,r[_+1]=M.y,r[_+2]=M.z}function h(){let b=new D;for(let M=0;M<r.length;M+=3){b.x=r[M+0],b.y=r[M+1],b.z=r[M+2];let _=m(b)/2/Math.PI+.5,I=f(b)/Math.PI+.5;o.push(_,1-I)}g(),d()}function d(){for(let b=0;b<o.length;b+=6){let M=o[b+0],_=o[b+2],I=o[b+4],A=Math.max(M,_,I),R=Math.min(M,_,I);A>.9&&R<.1&&(M<.2&&(o[b+0]+=1),_<.2&&(o[b+2]+=1),I<.2&&(o[b+4]+=1))}}function u(b){r.push(b.x,b.y,b.z)}function p(b,M){let _=b*3;M.x=t[_+0],M.y=t[_+1],M.z=t[_+2]}function g(){let b=new D,M=new D,_=new D,I=new D,A=new Wt,R=new Wt,P=new Wt;for(let S=0,v=0;S<r.length;S+=9,v+=6){b.set(r[S+0],r[S+1],r[S+2]),M.set(r[S+3],r[S+4],r[S+5]),_.set(r[S+6],r[S+7],r[S+8]),A.set(o[v+0],o[v+1]),R.set(o[v+2],o[v+3]),P.set(o[v+4],o[v+5]),I.copy(b).add(M).add(_).divideScalar(3);let C=m(I);x(A,v+0,b,C),x(R,v+2,M,C),x(P,v+4,_,C)}}function x(b,M,_,I){I<0&&b.x===1&&(o[M]=b.x-1),_.x===0&&_.z===0&&(o[M]=I/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function f(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var Rs=class i extends zo{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},kn=class i extends Ze{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],d=t,u=(e-t)/s,p=new D,g=new Wt;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){let f=r+m/n*o;p.x=d*Math.cos(f),p.y=d*Math.sin(f),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/e+1)/2,g.y=(p.y/e+1)/2,h.push(g.x,g.y)}d+=u}for(let x=0;x<s;x++){let m=x*(n+1);for(let f=0;f<n;f++){let b=f+m,M=b,_=b+n+1,I=b+n+2,A=b+1;a.push(M,_,A),a.push(_,I,A)}}this.setIndex(a),this.setAttribute("position",new he(l,3)),this.setAttribute("normal",new he(c,3)),this.setAttribute("uv",new he(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Ae=class i extends Ze{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],d=new D,u=new D,p=[],g=[],x=[],m=[];for(let f=0;f<=n;f++){let b=[],M=f/n,_=0;f===0&&o===0?_=.5/e:f===n&&l===Math.PI&&(_=-.5/e);for(let I=0;I<=e;I++){let A=I/e;d.x=-t*Math.cos(s+A*r)*Math.sin(o+M*a),d.y=t*Math.cos(o+M*a),d.z=t*Math.sin(s+A*r)*Math.sin(o+M*a),g.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),m.push(A+_,1-M),b.push(c++)}h.push(b)}for(let f=0;f<n;f++)for(let b=0;b<e;b++){let M=h[f][b+1],_=h[f][b],I=h[f+1][b],A=h[f+1][b+1];(f!==0||o>0)&&p.push(M,_,A),(f!==n-1||l<Math.PI)&&p.push(_,I,A)}this.setIndex(p),this.setAttribute("position",new he(g,3)),this.setAttribute("normal",new he(x,3)),this.setAttribute("uv",new he(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var xn=class i extends Ze{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new D,d=new D,u=new D;for(let p=0;p<=n;p++)for(let g=0;g<=s;g++){let x=g/s*r,m=p/n*Math.PI*2;d.x=(t+e*Math.cos(m))*Math.cos(x),d.y=(t+e*Math.cos(m))*Math.sin(x),d.z=e*Math.sin(m),a.push(d.x,d.y,d.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),u.subVectors(d,h).normalize(),l.push(u.x,u.y,u.z),c.push(g/s),c.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=s;g++){let x=(s+1)*p+g-1,m=(s+1)*(p-1)+g-1,f=(s+1)*(p-1)+g,b=(s+1)*p+g;o.push(x,m,b),o.push(m,f,b)}this.setIndex(o),this.setAttribute("position",new he(a,3)),this.setAttribute("normal",new he(l,3)),this.setAttribute("uv",new he(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var oe=class extends vi{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new jt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Kc,this.normalScale=new Wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new an,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function dr(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function T0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var ji=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ko=class extends ji{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ol,endingEnd:Ol}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case zl:r=t,a=2*e-n;break;case kl:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case zl:o=t,l=2*n-e;break;case kl:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,p=this._weightNext,g=(n-e)/(s-e),x=g*g,m=x*g,f=-u*m+2*u*x-u*g,b=(1+u)*m+(-1.5-2*u)*x+(-.5+u)*g+1,M=(-1-p)*m+(1.5+p)*x+.5*g,_=p*m-p*x;for(let I=0;I!==a;++I)r[I]=f*o[h+I]+b*o[c+I]+M*o[l+I]+_*o[d+I];return r}},Ho=class extends ji{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),d=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*d+o[l+u]*h;return r}},Vo=class extends ji{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},_n=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=dr(e,this.TimeBufferType),this.values=dr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:dr(t.times,Array),values:dr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Vo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ho(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ko(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case _r:e=this.InterpolantFactoryMethodDiscrete;break;case yo:e=this.InterpolantFactoryMethodLinear;break;case sa:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return _r;case this.InterpolantFactoryMethodLinear:return yo;case this.InterpolantFactoryMethodSmooth:return sa}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&T0(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===sa,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let d=a*n,u=d-n,p=d+n;for(let g=0;g!==n;++g){let x=e[d+g];if(x!==e[u+g]||x!==e[p+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*n,u=o*n;for(let p=0;p!==n;++p)e[u+p]=e[d+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};_n.prototype.TimeBufferType=Float32Array;_n.prototype.ValueBufferType=Float32Array;_n.prototype.DefaultInterpolation=yo;var yi=class extends _n{constructor(t,e,n){super(t,e,n)}};yi.prototype.ValueTypeName="bool";yi.prototype.ValueBufferType=Array;yi.prototype.DefaultInterpolation=_r;yi.prototype.InterpolantFactoryMethodLinear=void 0;yi.prototype.InterpolantFactoryMethodSmooth=void 0;var Go=class extends _n{};Go.prototype.ValueTypeName="color";var Wo=class extends _n{};Wo.prototype.ValueTypeName="number";var Xo=class extends ji{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Sn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ur=class extends _n{InterpolantFactoryMethodLinear(t){return new Xo(this.times,this.values,this.getValueSize(),t)}};Ur.prototype.ValueTypeName="quaternion";Ur.prototype.InterpolantFactoryMethodSmooth=void 0;var Mi=class extends _n{constructor(t,e,n){super(t,e,n)}};Mi.prototype.ValueTypeName="string";Mi.prototype.ValueBufferType=Array;Mi.prototype.DefaultInterpolation=_r;Mi.prototype.InterpolantFactoryMethodLinear=void 0;Mi.prototype.InterpolantFactoryMethodSmooth=void 0;var qo=class extends _n{};qo.prototype.ValueTypeName="vector";var Yo=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let p=c[d],g=c[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}},w0=new Yo,Zo=class{constructor(t){this.manager=t!==void 0?t:w0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Zo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Cs=class extends Ge{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new jt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},ts=class extends Cs{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ge.DEFAULT_UP),this.updateMatrix(),this.groundColor=new jt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Da=new Ee,Uc=new D,Nc=new D,Nr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Wt(512,512),this.map=null,this.mapPass=null,this.matrix=new Ee,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ws,this._frameExtents=new Wt(1,1),this._viewportCount=1,this._viewports=[new pe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Uc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Uc),Nc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Nc),e.updateMatrixWorld(),Da.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Da),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Da)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Fc=new Ee,vs=new D,Ua=new D,$o=class extends Nr{constructor(){super(new De(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Wt(4,2),this._viewportCount=6,this._viewports=[new pe(2,1,1,1),new pe(0,1,1,1),new pe(3,1,1,1),new pe(1,1,1,1),new pe(3,0,1,1),new pe(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),vs.setFromMatrixPosition(t.matrixWorld),n.position.copy(vs),Ua.copy(n.position),Ua.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Ua),n.updateMatrixWorld(),s.makeTranslation(-vs.x,-vs.y,-vs.z),Fc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Fc)}},Fr=class extends Cs{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new $o}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Ko=class extends Nr{constructor(){super(new Rr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},es=class extends Cs{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ge.DEFAULT_UP),this.updateMatrix(),this.target=new Ge,this.shadow=new Ko}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var al="\\[\\]\\.:\\/",A0=new RegExp("["+al+"]","g"),ol="[^"+al+"]",R0="[^"+al.replace("\\.","")+"]",C0=/((?:WC+[\/:])*)/.source.replace("WC",ol),P0=/(WCOD+)?/.source.replace("WCOD",R0),I0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ol),L0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ol),D0=new RegExp("^"+C0+P0+I0+L0+"$"),U0=["material","materials","bones","map"],Jo=class{constructor(t,e,n){let s=n||ye.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ye=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(A0,"")}static parseTrackName(t){let e=D0.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);U0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ye.Composite=Jo;ye.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ye.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ye.prototype.GetterByBindingType=[ye.prototype._getValue_direct,ye.prototype._getValue_array,ye.prototype._getValue_arrayElement,ye.prototype._getValue_toArray];ye.prototype.SetterByBindingTypeAndVersioning=[[ye.prototype._setValue_direct,ye.prototype._setValue_direct_setNeedsUpdate,ye.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_array,ye.prototype._setValue_array_setNeedsUpdate,ye.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_arrayElement,ye.prototype._setValue_arrayElement_setNeedsUpdate,ye.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_fromArray,ye.prototype._setValue_fromArray_setNeedsUpdate,ye.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var eg=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Qo}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Qo);var ah="mojhon.pad.settings.v2",N0="mojhon.pad.settings.v1",oh="mojhon.pad.best.v1",kr={1:[50,50,60,0,.3,.05],2:[80,50,150,120,.3,0],3:[160,120,220,0,.33,0],4:[240,200,220,0,.3,0],5:[380,240,0,0,0,0],6:[450,300,0,0,0,0],7:[500,360,0,0,0,0],8:[560,420,0,0,0,0]},Hr={1:[35,35,20,0,.5,.05],2:[60,50,35,35,.5,0],3:[110,75,30,30,1,.25],4:[150,80,0,0,0,0],5:[200,90,0,0,0,0],6:[250,120,0,0,0,0],7:[310,160,0,0,0,0],8:[380,210,0,0,0,0]},Vr={classic:{label:"\u7ECF\u5178",alcCurve:10},linear:{label:"\u7EBF\u6027",alcCurve:0},steady:{label:"\u7A33\u5B9A",alcCurve:15},fine:{label:"\u7CBE\u51C6\u7784\u51C6",alcCurve:12},highVel:{label:"\u9AD8\u901F\u54CD\u5E94",alcCurve:5}},En={none:{label:"\u65E0 (0%)",val:0},small:{label:"\u5C0F (5%)",val:.05},large:{label:"\u5927 (12%)",val:.12}},as={"43_classic":{t:"4-3 \u7ECF\u5178\uFF08\u63A8\u8350\uFF09",lookSens:4,adsSens:3,curve:"classic",lookDzPreset:"small",alcEnabled:!1},"43_linear_none":{t:"4-3 \u7EBF\u6027\uFF08\u65E0\u6B7B\u533A\uFF09",lookSens:4,adsSens:3,curve:"linear",lookDzPreset:"none",alcEnabled:!1},"43_linear_small":{t:"4-3 \u7EBF\u6027\uFF08\u5C0F\u6B7B\u533A\uFF09",lookSens:4,adsSens:3,curve:"linear",lookDzPreset:"small",alcEnabled:!1},"44_classic":{t:"4-4 \u7ECF\u5178",lookSens:4,adsSens:4,curve:"classic",lookDzPreset:"small",alcEnabled:!1},"33_classic":{t:"3-3 \u7ECF\u5178\uFF08\u7A33\u5065\uFF09",lookSens:3,adsSens:3,curve:"classic",lookDzPreset:"small",alcEnabled:!1},"54_linear":{t:"5-4 \u7EBF\u6027\uFF08\u9AD8\u901F\uFF09",lookSens:5,adsSens:4,curve:"linear",lookDzPreset:"small",alcEnabled:!1},"43_steady":{t:"4-3 \u7A33\u5B9A",lookSens:4,adsSens:3,curve:"steady",lookDzPreset:"small",alcEnabled:!1},"43_fine":{t:"4-3 \u7CBE\u51C6\u7784\u51C6",lookSens:4,adsSens:3,curve:"fine",lookDzPreset:"small",alcEnabled:!1},"43_highvel":{t:"4-3 \u9AD8\u901F\u54CD\u5E94",lookSens:4,adsSens:3,curve:"highVel",lookDzPreset:"small",alcEnabled:!1}},F0={feelPreset:"43_classic",lookSens:4,adsSens:3,curve:"classic",lookDzPreset:"small",moveDzPreset:"small",alcEnabled:!1,dzLook:.05,dzMove:.08,outerThreshold:.02,alcCurve:10,yawSpeed:240,pitchSpeed:200,extraYaw:220,extraPitch:0,rampTime:.3,rampDelay:0,adsYaw:110,adsPitch:75,adsExtraYaw:30,adsExtraPitch:30,adsRampTime:1,adsRampDelay:.25,sensHip:240,sensAds:110,assist:"console",autoSprint:!0,fov:100,invertY:!1,rumble:.8,telemetry:!0,stackDamage:!0,crouchMode:"toggle",meleeStyle:"blade",combatLevel:"normal",volume:.6},rs={normal:{label:"\u6807\u51C6",menuLabel:"\u6807\u51C6\uFF08\u5E38\u89C4\uFF09",duelBase:2,duelCap:5,waveBase:2,waveCap:7,armorBonus:0,speedMul:1,coverTimeMul:1,burstCount:3,burstInterval:.24,waveFireMul:1,projSpeed:38,spreadMul:1,dmgBonus:0},hard:{label:"\u9AD8\u5F3A\u5EA6",menuLabel:"\u9AD8\u5F3A\u5EA6\uFF08\u591A\u654C\uFF09",duelBase:4,duelCap:8,waveBase:4,waveCap:10,armorBonus:1,speedMul:1.15,coverTimeMul:.78,burstCount:4,burstInterval:.2,waveFireMul:.8,projSpeed:42,spreadMul:.85,dmgBonus:2},insane:{label:"\u72C2\u66B4",menuLabel:"\u72C2\u66B4\uFF08\u6EE1\u7F16\uFF09",duelBase:6,duelCap:10,waveBase:6,waveCap:14,armorBonus:1,speedMul:1.28,coverTimeMul:.6,burstCount:5,burstInterval:.17,waveFireMul:.65,projSpeed:46,spreadMul:.72,dmgBonus:3}},ll=[{min:18e3,grade:"S",title:"\u58A8\u5C06\u67AA\u738B",color:"#f59e0b"},{min:12e3,grade:"A",title:"\u795E\u67AA\u5927\u5E08",color:"#a855f7"},{min:6e3,grade:"B",title:"\u9776\u573A\u597D\u624B",color:"#3b82f6"},{min:0,grade:"C",title:"\u65B0\u5175\u62A5\u5230",color:"#64748b"}];function lh(i){return ll.find(t=>i>=t.min)||ll[ll.length-1]}function Hn(){return rs[st.combatLevel]||rs.normal}var st={...F0};function Gr(){let i=kr[st.lookSens]||kr[4],t=Hr[st.adsSens]||Hr[3],e=Vr[st.curve]||Vr.classic,n=En[st.lookDzPreset]||En.small,s=En[st.moveDzPreset]||En.small;st.dzLook=n.val,st.dzMove=Math.max(.05,s.val||.05),st.outerThreshold=.02,st.alcCurve=e.alcCurve,[st.yawSpeed,st.pitchSpeed,st.extraYaw,st.extraPitch,st.rampTime,st.rampDelay]=i,[st.adsYaw,st.adsPitch,st.adsExtraYaw,st.adsExtraPitch,st.adsRampTime,st.adsRampDelay]=t,st.sensHip=i[0],st.sensAds=t[0]}function cl(i){if(i==="custom"){st.feelPreset="custom",st.alcEnabled=!0,ln();return}let t=as[i];t&&(st.feelPreset=i,st.lookSens=t.lookSens,st.adsSens=t.adsSens,st.curve=t.curve,st.lookDzPreset=t.lookDzPreset,st.alcEnabled=!1,Gr(),ln())}function os(){if(st.alcEnabled)return{dzLook:st.dzLook,dzMove:st.dzMove,outerThreshold:st.outerThreshold,curveType:null,alcCurve:st.alcCurve,yaw:st.yawSpeed,pitch:st.pitchSpeed,extraYaw:st.extraYaw,extraPitch:st.extraPitch,rampTime:st.rampTime,rampDelay:st.rampDelay,adsYaw:st.adsYaw,adsPitch:st.adsPitch,adsExtraYaw:st.adsExtraYaw,adsExtraPitch:st.adsExtraPitch,adsRampTime:st.adsRampTime,adsRampDelay:st.adsRampDelay};let i=kr[st.lookSens]||kr[4],t=Hr[st.adsSens]||Hr[3],e=En[st.lookDzPreset]||En.small,n=En[st.moveDzPreset]||En.small;return{dzLook:e.val,dzMove:n.val,outerThreshold:.02,curveType:st.curve,alcCurve:null,yaw:i[0],pitch:i[1],extraYaw:i[2],extraPitch:i[3],rampTime:i[4],rampDelay:i[5],adsYaw:t[0],adsPitch:t[1],adsExtraYaw:t[2],adsExtraPitch:t[3],adsRampTime:t[4],adsRampDelay:t[5]}}function ch(){try{let i=localStorage.getItem(ah);if(i){Object.assign(st,JSON.parse(i));return}let t=localStorage.getItem(N0);if(t){let e=JSON.parse(t);for(let n of["assist","autoSprint","fov","invertY","rumble","telemetry","stackDamage","crouchMode","meleeStyle","combatLevel","volume"])e[n]!==void 0&&(st[n]=e[n]);ln()}}catch{}}function ln(){try{localStorage.setItem(ah,JSON.stringify(st))}catch{}}function hl(){try{return JSON.parse(localStorage.getItem(oh))||{}}catch{return{}}}function hh(i,t){let e=hl();if(!e[i]||t>e[i]){e[i]=t;try{localStorage.setItem(oh,JSON.stringify(e))}catch{}return!0}return!1}var Jt={A:0,B:1,X:2,Y:3,LB:4,RB:5,LT:6,RT:7,BACK:8,START:9,L3:10,R3:11,UP:12,DOWN:13,LEFT:14,RIGHT:15};function uh(i,t,e,n=.98){let s=Math.hypot(i,t);if(s<=e)return[0,0,0,!1];let r=Math.max(.05,n-e),o=Math.min(1,(s-e)/r),a=s>=n-.005;return[i/s*o,t/s*o,o,a]}function dh(i,t,e=null){if(i<=0)return 0;if(e!=null){if(e<=0)return i;let n=1+e/10*1.15;return Math.pow(i,n)}return t==="linear"?i:t==="steady"?Math.pow(i,2.65):t==="fine"?.65*Math.pow(i,2.35)+.35*Math.pow(i,1.45):t==="highVel"?Math.min(1,Math.pow(i,1.15)*(1+.06*Math.max(0,(i-.85)/.15))):Math.pow(i,2.05)}var ul=class{constructor(){this.connected=!1,this.id="",this.index=-1,this.standard=!1,this.lx=0,this.ly=0,this.rx=0,this.ry=0,this.rawLx=0,this.rawLy=0,this.rawRx=0,this.rawRy=0,this.lmag=0,this.rmag=0,this.rAtOuter=!1,this.lt=0,this.rt=0,this.down=new Array(17).fill(!1),this.prev=new Array(17).fill(!1),this.pressed=new Array(17).fill(!1),this.released=new Array(17).fill(!1),this.lastActive=0,this.anyPressed=!1,this.rumbleUntil=0,this._gp=null,this.fake=null}_pick(){if(this.fake)return this.fake;let t=navigator.getGamepads&&navigator.getGamepads()||[],e=null,n=-1;for(let s of t){if(!s||!s.connected)continue;let r=s.mapping==="standard"?1e3:0;s.index===this.index&&(r+=500),r+=s.timestamp?s.timestamp%100/1e3:0,(s.buttons.some(a=>a.pressed)||s.axes.some(a=>Math.abs(a)>.3))&&(r+=2e3),r>n&&(n=r,e=s)}return e}update(){let t=this._pick();if(this.anyPressed=!1,!t){this.connected=!1,this.lx=this.ly=this.rx=this.ry=0,this.lmag=this.rmag=0,this.rAtOuter=!1,this.lt=this.rt=0;for(let l=0;l<17;l++)this.prev[l]=this.down[l],this.down[l]=!1,this.pressed[l]=!1,this.released[l]=this.prev[l];return}this._gp=t,this.connected=!0,this.index=t.index,this.id=t.id,this.standard=t.mapping==="standard"||!!this.fake;let e=t.axes;this.rawLx=e[0]||0,this.rawLy=e[1]||0,this.rawRx=e[2]||0,this.rawRy=e[3]||0;let n=os(),s=Math.max(.5,1-(n.outerThreshold||.02)),r=uh(this.rawLx,this.rawLy,n.dzMove,.98);this.lx=r[0],this.ly=r[1],this.lmag=r[2],r=uh(this.rawRx,this.rawRy,n.dzLook,s),this.rx=r[0],this.ry=r[1],this.rmag=r[2],this.rAtOuter=r[3];let o=t.buttons,a=l=>o[l]?o[l].value:0;this.lt=a(Jt.LT),this.rt=a(Jt.RT);for(let l=0;l<17;l++){let c=o[l]?!!o[l].pressed:!1;l===Jt.LT&&(c=this.lt>(this.down[l]?.08:.15)),l===Jt.RT&&(c=this.rt>(this.down[l]?.08:.15)),this.prev[l]=this.down[l],this.down[l]=c,this.pressed[l]=c&&!this.prev[l],this.released[l]=!c&&this.prev[l],this.pressed[l]&&(this.anyPressed=!0)}(this.anyPressed||this.lmag>.2||this.rmag>.2)&&(this.lastActive=performance.now())}rumble(t,e,n=60){let s=st.rumble;if(s<=0)return;let r=this._gp,o=r&&r.vibrationActuator;if(!o||!o.playEffect)return;let a=performance.now();if(!(a<this.rumbleUntil-20&&n<40)){this.rumbleUntil=a+n;try{let l=o.playEffect("dual-rumble",{startDelay:0,duration:n,strongMagnitude:Math.min(1,t*s),weakMagnitude:Math.min(1,e*s)});l&&l.catch&&l.catch(()=>{})}catch{}}}},ft=new ul;var Ce=null,bi=null,dl=null;function ls(){if(Ce){Ce.state==="suspended"&&Ce.resume();return}try{Ce=new(window.AudioContext||window.webkitAudioContext),bi=Ce.createGain(),bi.gain.value=st.volume;let i=Ce.createDynamicsCompressor();bi.connect(i),i.connect(Ce.destination),dl=Ce.createBuffer(1,Ce.sampleRate*1,Ce.sampleRate);let t=dl.getChannelData(0);for(let e=0;e<t.length;e++)t[e]=Math.random()*2-1}catch{Ce=null}}function fh(i){bi&&(bi.gain.value=i)}function we(i,t,e,n,s="lowpass",r){if(!Ce)return;let o=Ce.currentTime,a=Ce.createBufferSource();a.buffer=dl;let l=Ce.createBiquadFilter();l.type=s,l.frequency.setValueAtTime(t,o),l.Q.value=e,r&&l.frequency.exponentialRampToValueAtTime(r,o+i);let c=Ce.createGain();c.gain.setValueAtTime(n,o),c.gain.exponentialRampToValueAtTime(.001,o+i),a.connect(l),l.connect(c),c.connect(bi),a.start(o,Math.random()*.5),a.stop(o+i+.02)}function Bt(i,t,e,n,s){if(!Ce)return;let r=Ce.currentTime,o=Ce.createOscillator();o.type=e,o.frequency.setValueAtTime(i,r),s&&o.frequency.exponentialRampToValueAtTime(s,r+t);let a=Ce.createGain();a.gain.setValueAtTime(n,r),a.gain.exponentialRampToValueAtTime(.001,r+t),o.connect(a),a.connect(bi),o.start(r),o.stop(r+t+.02)}var se={shoot(i){i==="shotgun"?(we(.28,1800,.7,.9,"lowpass",200),Bt(90,.2,"sawtooth",.5,40)):i==="pistol"?(we(.16,3200,1,.7,"lowpass",400),Bt(160,.12,"square",.3,60)):i==="smg"?(we(.07,4500,1,.45,"bandpass",1200),Bt(220,.05,"square",.18,110)):(we(.1,3800,1,.55,"lowpass",500),Bt(140,.08,"square",.22,70))},hit(i){Bt(i?1900:1100,.06,"triangle",i?.45:.3),i&&Bt(2800,.09,"sine",.25)},shieldBreak(){we(.35,6e3,2,.6,"highpass"),Bt(500,.3,"sawtooth",.3,120)},kill(i=1){let t=580+Math.min(i,5)*65;Bt(t,.08,"triangle",.32),setTimeout(()=>Bt(t*1.25,.09,"triangle",.32),55),setTimeout(()=>Bt(t*1.5,.16,"sine",.35),115),Bt(110,.14,"sine",.4,55)},enemyShoot(){we(.08,1600,1.2,.32,"bandpass",600),Bt(190,.07,"sawtooth",.15,95)},reload(i=!1){i?(we(.04,2400,3,.35,"bandpass"),setTimeout(()=>Bt(520,.045,"triangle",.28,720),220),setTimeout(()=>we(.05,1900,3,.42,"bandpass"),520)):(we(.05,2e3,3,.4,"bandpass"),setTimeout(()=>Bt(300,.05,"square",.3,200),700),setTimeout(()=>we(.06,1500,3,.45,"bandpass"),1100))},pickup(i=1){let t=460+i*110;Bt(t,.06,"triangle",.26),setTimeout(()=>Bt(t*1.35,.09,"sine",.28),55),we(.04,2600,2,.18,"bandpass")},startGong(){Bt(220,.25,"triangle",.4,330),setTimeout(()=>Bt(440,.22,"triangle",.35,660),80),setTimeout(()=>Bt(880,.3,"sine",.35),160),we(.14,2200,1.5,.3,"bandpass")},bossSpawn(){Bt(110,.35,"sawtooth",.38,85),setTimeout(()=>Bt(82,.45,"sawtooth",.42,58),180)},goldKill(){Bt(1046,.08,"sine",.36),setTimeout(()=>Bt(1318,.09,"sine",.36),60),setTimeout(()=>Bt(1568,.18,"triangle",.38),120)},fever(){Bt(523,.08,"triangle",.32),setTimeout(()=>Bt(659,.08,"triangle",.32),75),setTimeout(()=>Bt(784,.08,"triangle",.34),150),setTimeout(()=>Bt(1046,.22,"sine",.38),225)},empty(){Bt(1200,.03,"square",.2)},jump(){we(.1,600,1,.2,"lowpass")},land(){we(.12,300,1,.5,"lowpass"),Bt(70,.12,"sine",.4,40)},slide(){we(.5,1200,1,.18,"bandpass",500)},pad(){Bt(250,.4,"sine",.5,1100)},melee(){we(.12,2500,1,.5,"bandpass",500)},meleeSwing(i){i==="blade"?(we(.16,3600,1.4,.45,"bandpass",850),Bt(1600,.14,"sine",.22,480)):i==="neon"?(we(.14,4200,1.8,.4,"bandpass",1200),Bt(2200,.03,"triangle",.25),setTimeout(()=>Bt(2600,.03,"triangle",.25),55)):(we(.18,1200,.8,.55,"lowpass",300),Bt(180,.14,"triangle",.25,70))},meleeHit(i){Bt(110,.22,"sawtooth",.55,38),Bt(75,.2,"sine",.6,32),we(.18,1800,.7,.75,"lowpass",240),i==="blade"?Bt(950,.15,"triangle",.35,320):i==="neon"&&Bt(1450,.12,"triangle",.3,620)},hurt(){Bt(120,.2,"sawtooth",.4,60),we(.15,500,1,.4)},swap(){Bt(400,.05,"square",.2),setTimeout(()=>Bt(600,.05,"square",.2),50)},ui(){Bt(800,.05,"triangle",.2)},uiOk(){Bt(600,.06,"triangle",.25),setTimeout(()=>Bt(900,.08,"triangle",.25),60)},flip(){Bt(1400,.12,"triangle",.3,700),we(.1,3e3,2,.25,"bandpass")},end(){Bt(500,.2,"square",.25),setTimeout(()=>Bt(400,.2,"square",.25),200),setTimeout(()=>Bt(300,.4,"square",.25),400)}};function Ls(i,t){let e=[];for(let n=0;n<i;n++)e.push(t(n));return e}var Ue=[{id:"m4",name:"M4-\u8FC5\u5F71 \u7A81\u51FB\u6B65\u67AA",short:"\u8FC5\u5F71",kind:"ar",rpm:810,mag:28,auto:!0,dmg:14,head:25,pellets:1,hipSpread:1.1,adsSpread:.12,reload:2,range:220,recoil:Ls(28,i=>[i<8?.1+i*.01:i<18?.22:-.2,.55-Math.min(i,14)*.012]),color:3824268,accent:16079616,len:.62,optic:"dot"},{id:"s9",name:"S9-\u75BE\u98CE \u51B2\u950B\u67AA",short:"\u75BE\u98CE",kind:"smg",rpm:1080,mag:24,auto:!0,dmg:11,head:17,pellets:1,hipSpread:1.5,adsSpread:.2,reload:1.9,range:160,recoil:Ls(24,i=>[Math.sin(i*1.9)*.1,.42+(i<6?i*.02:.1)]),color:6965802,accent:16761402,len:.5,optic:"dot"},{id:"ak",name:"AK-\u91CD\u9524 \u91CD\u578B\u6B65\u67AA",short:"\u91CD\u9524",kind:"ar",rpm:600,mag:25,auto:!0,dmg:18,head:32,pellets:1,hipSpread:1.2,adsSpread:.1,reload:2.7,range:240,recoil:Ls(25,i=>[(Math.floor(i/3)%2===0?1:-1)*(.16+i%3*.06),.62-Math.min(i,12)*.014]),color:8010282,accent:6741503,len:.7,optic:"dot"},{id:"v8",name:"V8-\u7A7F\u7532 \u5DE6\u8F6E\u624B\u67AA",short:"\u5DE6\u8F6E",kind:"pistol",rpm:165,mag:8,auto:!1,dmg:45,head:86,pellets:1,hipSpread:1.8,adsSpread:.02,reload:2.1,range:300,recoil:Ls(8,i=>[i%2?-.18:.18,2.6]),color:3108703,accent:16731469,len:.36,optic:"iron"},{id:"g9",name:"G9-\u661F\u7206 \u84C4\u80FD\u9730\u5F39\u67AA",short:"\u661F\u7206",kind:"shotgun",rpm:68,mag:5,auto:!1,dmg:11,head:14,pellets:9,hipSpread:4.2,adsSpread:2.6,reload:2.2,range:60,choke:1.2,recoil:Ls(5,i=>[i%2?-.3:.3,3.4]),color:5909098,accent:16765498,len:.58,optic:"iron"}],Tn=[{name:"1x \u7EA2\u70B9\u955C",short:"1x\u7EA2\u70B9",mul:.72,tier:1},{name:"2x \u6218\u672F\u955C",short:"2x\u6218\u672F",mul:.5,tier:2},{name:"3x \u4E2D\u8DDD\u955C",short:"3x\u4E2D\u8DDD",mul:.34,tier:3},{name:"1x \u70ED\u611F\u7EA2\u6846\u955C",short:"1x\u70ED\u611F",mul:.72,tier:4,threat:!0}],cs=[{name:"\u767D\u677F",short:"\u65E0",color:"#94a3b8",hex:9741240},{name:"1\u7EA7\xB7\u767D",short:"\u767D",color:"#cbd5e1",hex:14870768},{name:"2\u7EA7\xB7\u84DD",short:"\u84DD",color:"#3b82f6",hex:3900150},{name:"3\u7EA7\xB7\u7D2B",short:"\u7D2B",color:"#a855f7",hex:11032055},{name:"4\u7EA7\xB7\u91D1",short:"\u91D1",color:"#f59e0b",hex:16096779}],ml={m4:[28,32,36,40,40],s9:[24,28,32,36,36],ak:[25,29,33,37,37],v8:[8,10,12,14,14],g9:[5,6,7,8,8]},mh=[1,.88,.78,.68,.6],gh=[1,.85,.75,.65,.55],xh=[1,.85,.75,.65,.58],_h=[1,.94,.88,.82,.76],vh=[1,1.15,1.25,1.35,1.45],fl={};function Us(i,t={}){let e=i+JSON.stringify(t);return fl[e]||(fl[e]=new oe({color:i,roughness:.55,metalness:.35,...t})),fl[e]}function We(i,t,e,n,s=0,r=0,o=0){let a=new rt(new Qt(i,t,e),n);return a.position.set(s,r,o),a}function ph(i,t,e,n=0,s=0,r=0){let o=new rt(new xe(i,i,t,12),e);return o.rotation.x=Math.PI/2,o.position.set(n,s,r),o}var Ds=null;function yh(){if(Ds)return Ds;let i=document.createElement("canvas");i.width=64,i.height=256;let t=i.getContext("2d"),e=t.createLinearGradient(0,0,0,256);return e.addColorStop(0,"#494139"),e.addColorStop(.24,"#736452"),e.addColorStop(.56,"#ecb53f"),e.addColorStop(1,"#f9d254"),t.fillStyle=e,t.fillRect(0,0,64,256),Ds=new je(i),Ds.colorSpace=Me,Ds}function pl(i,t,e){let n=new ae,s=Us(16777215,{map:yh(),roughness:.64,metalness:0,emissive:5915668,emissiveIntensity:.24}),r=Us(5129274,{roughness:.78,metalness:.03}),o=new D(...i),a=new D(...t),l=a.length(),c=new rt(new xe(.028,.046,l,14),s);c.position.copy(o).addScaledVector(a,.5),c.quaternion.setFromUnitVectors(new D(0,1,0),a.clone().normalize()),n.add(c);let h=new rt(new Ae(.032,12,10),r);h.scale.set(.95,1.05,1.15),h.position.copy(o),n.add(h);let d=e?1:-1;for(let p=-1;p<=1;p++){let g=new rt(new Ae(.013,8,6),r);g.scale.set(.85,.85,1.55),g.position.set(o.x+d*.024,o.y+p*.013,o.z-.015),n.add(g)}let u=new rt(new Ae(.013,8,6),r);return u.scale.set(.9,1.4,.9),u.position.set(o.x+d*.014,o.y+.026,o.z-.008),n.add(u),n}function B0(i){let t=new ae,e=Us(i.color),n=Us(2303531,{metalness:.6}),s=Us(i.accent,{emissive:i.accent,emissiveIntensity:.35}),r=i.len;t.add(We(.052,.068,r*.6,e,0,0,-r*.25)),t.add(We(.058,.026,r*.3,n,0,.012,-r*.62));for(let u=0;u<4;u++)t.add(We(.056,.01,.012,n,0,.036,-r*.5-u*.03));t.add(ph(.014,r*.55,n,0,.02,-r*.75)),t.add(ph(.02,.05,n,0,.02,-r*1)),t.add(We(.054,.012,.03,s,0,0,r*.2));let o=We(.05,.14,.06,n,0,-.11,-r*.05);if(o.rotation.x=.35,t.add(o),i.kind!=="shotgun"){let u=We(.05,i.kind==="smg"?.2:.15,.07,n,0,-.14,-r*.3);u.rotation.x=i.kind==="ar"?.12:0,t.add(u)}i.kind!=="pistol"&&t.add(We(.036,.06,.2,e,0,-.012,r*.12)),t.add(We(.056,.008,r*.4,s,0,.038,-r*.25));let a=.12;if(i.optic==="dot"){t.add(We(.04,.012,.09,n,0,.04,-r*.2)),t.add(We(.0028,.05,.0028,n,-.021,.07,-r*.2-.03)),t.add(We(.0028,.05,.0028,n,.021,.07,-r*.2-.03)),t.add(We(.044,.0028,.0028,n,0,.095,-r*.2-.03));let u=new rt(new Te(.04,.046),new Ft({color:10479871,transparent:!0,opacity:.14,depthTest:!1}));u.position.set(0,.07,-r*.2-.03),u.renderOrder=9,t.add(u);let p=new rt(new Ji(.0035,10),new Ft({color:16722474,depthTest:!1}));p.position.set(0,.07,-r*.2-.04),p.renderOrder=10,t.add(p),t.userData.dot=p,a=.07}else t.add(We(.004,.02,.006,n,0,.07,-r*.95)),t.add(We(.03,.012,.01,n,0,.062,-r*.12)),a=.073;if(i.id==="g9"){let u=We(.012,.012,r*.5,new Ft({color:16765498}),0,.066,-r*.45);u.scale.set(1,1,.01),t.add(u),t.userData.glow=u}t.userData.muzzle=new D(0,.02,-r*1.05);let l=new Ft({color:16765562,transparent:!0,depthTest:!1}),c=new ae,h=new rt(new Te(.16,.025),l),d=new rt(new Te(.025,.16),l);return c.add(h),c.add(d),c.position.copy(t.userData.muzzle),c.visible=!1,c.renderOrder=11,t.add(c),t.userData.flash=c,t.userData.sightY=a,t.add(pl([.036,-.095,-r*.05],[.16,-.18,.22],!1)),i.kind==="pistol"?t.add(pl([-.032,-.105,-r*.05],[-.2,-.15,.25],!0)):t.add(pl([-.036,-.026,-r*.48],[-.24,-.14,.28],!0)),t}function O0(){let i=()=>new ae,t=(M,_={})=>new oe({color:M,roughness:_.roughness??.5,metalness:_.metalness??.35,..._.emissive?{emissive:_.emissive,emissiveIntensity:_.emissiveIntensity??.8}:{}}),e=(M,_,I,A=0,R=0,P=0,S=0,v=0,C=0)=>{let O=new rt(_,I);return O.position.set(A,R,P),(S||v||C)&&O.rotation.set(S,v,C),M.add(O),O},n=t(2040617,{metalness:.6}),s=t(16079616,{emissive:16079616,emissiveIntensity:.4}),r=new oe({map:yh(),roughness:.64,metalness:0,emissive:5915668,emissiveIntensity:.24}),o=t(5129274,{roughness:.78,metalness:.03}),a=new kn(.16,.38,24,1,-.95,1.9);function l(M,_,I,A){let R=e(M,new xe(.036,.056,.22,14),r,_+.02,I-.04,A+.1,-Math.PI/2);R.rotation.z=-.15,e(M,new Ae(.038,12,10),o,_,I,A);for(let P=-1;P<=1;P++)e(M,new Ae(.013,8,6),o,_-.026,I+P*.013,A-.012)}let c=i();l(c,.015,-.02,.02),e(c,new xe(.011,.011,.11,10),n,0,0,-.01,Math.PI/2),e(c,new xn(.022,.005,8,16),t(16742938,{emissive:16079616,emissiveIntensity:1.3}),0,0,.055);let h=new rt(new Qi(.036,.24,4),t(2303533,{metalness:.85,roughness:.2,emissive:11817737,emissiveIntensity:.55}));h.rotation.x=-Math.PI/2,h.scale.set(1,1,.32),h.position.set(0,0,-.18),c.add(h),e(c,new Qt(.008,.01,.18),new Ft({color:16757575}),0,.005,-.17);let d=new rt(a,new Ft({color:16742938,transparent:!0,opacity:0,side:be,depthTest:!1}));d.rotation.set(.25,.15,.55),d.position.set(-.04,.02,-.18),d.renderOrder=12,c.add(d),c.userData.slash=d;let u=i();l(u,.015,-.02,.02),e(u,new Qt(.015,.016,.12),n,-.014,0,-.01),e(u,new Qt(.015,.016,.12),n,.014,0,-.01),e(u,new xe(.014,.007,.2,10),new Ft({color:3718648}),0,0,-.17,-Math.PI/2),e(u,new Qt(.008,.022,.17),t(13686237,{metalness:.85,roughness:.2}),0,.008,-.16);let p=new rt(a,new Ft({color:3718648,transparent:!0,opacity:0,side:be,depthTest:!1}));p.rotation.set(.25,.15,.55),p.position.set(-.04,.02,-.18),p.renderOrder=12,u.add(p),u.userData.slash=p;let g=i();e(g,new xe(.05,.072,.24,14),r,.02,-.03,.12,-Math.PI/2),e(g,new Ae(.062,14,12),o,0,0,-.04).scale.set(1.08,.96,1.08);for(let M=-1;M<=1;M++)e(g,new Ae(.022,10,8),o,M*.028,.018,-.088).scale.set(.9,1.1,1.2);let m=new rt(new kn(.08,.15,20),new Ft({color:16751164,transparent:!0,opacity:0,side:be,depthTest:!1}));m.position.set(0,0,-.13),m.renderOrder=12,g.add(m),g.userData.slash=m;let f=i();e(f,new xe(.052,.088,.26,16),r,.02,-.05,.12,-Math.PI/2.2),e(f,new Qt(.11,.042,.16),o,0,-.03,-.04,.45);for(let M=-1;M<=1;M++)e(f,new xe(.014,.02,.1,8),o,M*.044,.02,-.11,-.35,0,M*-.25);let b=new rt(new kn(.12,.22,22),new Ft({color:16747069,transparent:!0,opacity:0,side:be,depthTest:!1}));return b.position.set(0,-.08,-.18),b.renderOrder=12,f.add(b),f.userData.slash=b,{blade:c,neon:u,fist:g,kick:f}}var Wr=class{constructor(t){this.scene=t,this.holder=new ae,this.scene.add(this.holder),this.root=new ae,this.holder.add(this.root),this.models=Ue.map(B0),this.models.forEach(e=>{e.visible=!1,this.root.add(e)}),this.cur=0,this.models[0].visible=!0,this.meleeRoot=new ae,this.meleeModels=O0(),Object.values(this.meleeModels).forEach(e=>{e.visible=!1,this.meleeRoot.add(e)}),this.meleeRoot.visible=!1,this.holder.add(this.meleeRoot),this.meleeT=0,this.meleeTotal=.5,this.meleeKind="blade",this.meleeHit=!1,this.kick=0,this.kickRot=0,this.pump=0,this.swapT=1,this.bob=0,this.adsT=0,this.sway=new Wt,this.flash=new Fr(16760944,0,4),this.scene.add(this.flash),this.flashT=0}setVisible(t){this.holder.visible=t}setWeapon(t){this.models[this.cur].visible=!1,this.cur=t,this.models[t].visible=!0,this.swapT=0,this.pump=0}triggerMelee(t,e){this.meleeKind=this.meleeModels[t]?t:"blade",this.meleeTotal=.5,this.meleeT=.5,this.meleeHit=!!e,Object.entries(this.meleeModels).forEach(([n,s])=>{s.visible=n===this.meleeKind}),this.meleeRoot.visible=!0}fire(){this.kick=Math.min(1,this.kick+.6),this.kickRot=1,this.flashT=.04,this.pump=this.cur===4?1:0}update(t,e){this.adsT+=(e.ads-this.adsT)*Math.min(1,t*14),this.swapT=Math.min(1,this.swapT+t*4),this.kick*=Math.pow(5e-4,t),this.kickRot*=Math.pow(.001,t),this.pump=Math.max(0,this.pump-t*1.3),this.bob+=t*(6+e.speed*.5)*(e.grounded?1:.2),this.sway.x+=(-e.lookX*6e-4-this.sway.x)*Math.min(1,t*8),this.sway.y+=(-e.lookY*6e-4-this.sway.y)*Math.min(1,t*8);let n=0;if(this.meleeT>0){this.meleeT=Math.max(0,this.meleeT-t);let g=1-this.meleeT/this.meleeTotal;n=g<.7?Math.min(1,g/.14):Math.max(0,(1-g)/.3);let m=this.meleeModels[this.meleeKind].userData.slash;if(this.meleeKind==="kick"){let f=g<.32?g/.32:Math.max(0,1-(g-.32)/.68);this.meleeRoot.position.set(.12*(1-f),-.18+f*.13,-.34-f*.18),this.meleeRoot.rotation.set(f*.25,0,-.12*f),m&&(m.material.opacity=g>.06&&g<.65?(1-(g-.06)/.59)*(this.meleeHit?.95:.65):0,m.scale.setScalar(.8+f*.9))}else if(this.meleeKind==="fist"){let f=g<.28?g/.28:Math.max(0,1-(g-.28)/.72);this.meleeRoot.position.set(.22-f*.17,-.14+f*.08,-.26-f*.2),this.meleeRoot.rotation.set(0,.2-f*.3,-.35*f),m&&(m.material.opacity=g>.06&&g<.6?(1-(g-.06)/.54)*(this.meleeHit?.95:.6):0,m.scale.setScalar(.7+f*1.1))}else{let f=g<.34?Math.sin(g/.34*Math.PI*.5):Math.max(0,1-(g-.34)/.66),b=g<.36?g/.36*2-1:1;this.meleeRoot.position.set(.16-b*.14,-.06-Math.abs(b)*.04,-.34-f*.12),this.meleeRoot.rotation.set(-.2+f*.35,.35-b*.75,-.45+(g>.4?(g-.4)*10.5:b*.5)),m&&(m.material.opacity=g>.05&&g<.55?Math.sin((g-.05)/.5*Math.PI)*(this.meleeHit?.95:.78):0)}this.meleeT<=0&&(this.meleeRoot.visible=!1)}else this.meleeRoot.visible=!1;let s=this.adsT,r=this.models[this.cur],o=r.userData.sightY,a=new D(.2,-.2,-.38),l=new D(0,-o,-.28),c=a.clone().lerp(l,s),h=(1-s*.9)*Math.min(1,e.speed/8)*.012;c.x+=Math.sin(this.bob)*h+this.sway.x*(1-s*.7),c.y+=Math.abs(Math.cos(this.bob))*h+this.sway.y*(1-s*.7),c.z+=this.kick*.035*(1-s*.5),c.y-=(1-this.swapT)*.25+n*.42;let d=this.kickRot*.04*(1-s*.5)-n*.5,u=0;if(e.sprint&&!e.ads&&(c.x-=.06,c.y-=.04,d+=-.15,u=.25),e.reloadP>=0){let g=Math.sin(Math.min(1,e.reloadP)*Math.PI);c.y-=g*.12,c.x+=g*.04,d-=g*.5,u=g*.5}this.root.position.copy(c),this.root.rotation.set(d,0,u),this.cur===4?r.position.z=Math.sin(this.pump*Math.PI)*.05:r.position.z=0,r.userData.glow&&(r.userData.glow.scale.z=.01+e.choke),this.flashT=Math.max(0,this.flashT-t);let p=r.userData.muzzle.clone().applyMatrix4(this.root.matrixWorld);this.flash.position.copy(p),this.flash.intensity=this.flashT>0?6:0,r.userData.flash&&(r.userData.flash.visible=this.flashT>0,r.userData.flash.rotation.z=Math.random()*3)}};function Ns(i,t,e,n){let s=document.createElement("canvas");s.width=i,s.height=t,e(s.getContext("2d"),i,t);let r=new je(s);return r.colorSpace=Me,n&&(r.wrapS=r.wrapT=Ss,r.repeat.set(n[0],n[1])),r.anisotropy=4,r}function Fs(i,t,e,n,s){i.fillStyle=n,i.fillRect(0,0,t,e);for(let r=0;r<3500;r++){let o=Math.random()*s/255;i.fillStyle=Math.random()>.5?`rgba(95,86,74,${o})`:`rgba(240,232,218,${o})`,i.fillRect(Math.random()*t,Math.random()*e,1+Math.random()*2,1+Math.random()*2)}i.strokeStyle="rgba(60,52,44,0.28)",i.lineWidth=3,i.strokeRect(0,0,t,e),i.strokeStyle="rgba(60,52,44,0.10)",i.lineWidth=1,i.beginPath(),i.moveTo(t/2,0),i.lineTo(t/2,e),i.moveTo(0,e/2),i.lineTo(t,e/2),i.stroke()}function Mh(i){let t=document.createElement("canvas");t.width=256,t.height=128;let e=t.getContext("2d");e.fillStyle="#F55B00",e.font="bold 84px Arial, sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillText(i,128,64);let n=new je(t);return n.colorSpace=Me,n}function bh(i){let t={boxes:[],ramps:[],pads:[],flips:[],pickups:[],lootVisible:!1,startSignVisible:!1,campaignArena:!1,activeBounds:null,bounds:{minX:-44,maxX:44,minZ:-104,maxZ:26}};i.background=new jt(12573936),i.fog=new Lr(13624304,90,240);let e=new rt(new Ae(400,24,16),new on({side:ze,depthWrite:!1,fog:!1,uniforms:{},vertexShader:"varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0);}",fragmentShader:"varying vec3 vP; void main(){ float h = clamp(normalize(vP).y*1.4+0.1,0.0,1.0); vec3 top=vec3(0.25,0.52,0.86); vec3 hor=vec3(0.98,0.86,0.70); gl_FragColor=vec4(mix(hor,top,pow(h,0.6)),1.0);}"}));i.add(e),t.sky=e,i.add(new ts(13625087,11901562,1.05));let n=new es(16773328,2.2);n.position.set(-40,60,30),i.add(n);let s=Ns(512,512,(L,N,H)=>Fs(L,N,H,"#b9b2a6",70),[34,34]),r=new rt(new Te(400,400),new oe({map:s,roughness:.95,metalness:0}));r.rotation.x=-Math.PI/2,i.add(r);let o=new Ft({color:16079616});[15,30,50,75].forEach(L=>{let N=new rt(new Te(80,.25),o);N.rotation.x=-Math.PI/2,N.position.set(0,.02,-L),i.add(N);let H=new rt(new Te(5,2.5),new Ft({map:Mh(L+"m"),transparent:!0}));H.rotation.x=-Math.PI/2,H.position.set(-4,.03,-L+1.6),i.add(H)});let a=new rt(new Te(.15,110),new Ft({color:16777215,transparent:!0,opacity:.5}));a.rotation.x=-Math.PI/2,a.position.set(0,.02,-50),i.add(a);let l=Ns(256,256,(L,N,H)=>{Fs(L,N,H,"#e8e6e1",40),L.fillStyle="#F55B00",L.fillRect(0,H*.42,N,H*.16),L.strokeStyle="#555",L.lineWidth=6,L.strokeRect(3,3,N-6,H-6)}),c=Ns(256,256,(L,N,H)=>{Fs(L,N,H,"#4a4f57",50),L.strokeStyle="#2c3036",L.lineWidth=8,L.strokeRect(4,4,N-8,H-8)}),h=new oe({map:l,roughness:.8}),d=new oe({map:c,roughness:.7,metalness:.2});function u(L,N,H,T,K,$,tt=0){let ot=new rt(new Qt(H,K,T),$);return ot.position.set(L,tt+K/2,N),i.add(ot),t.boxes.push({minX:L-H/2,maxX:L+H/2,minZ:N-T/2,maxZ:N+T/2,minY:tt,maxY:tt+K,mesh:ot}),ot}u(10,-13,3,1.6,1.4,h),u(-11,-13,2,2,1.2,h),u(-11,-13,2,2,1.2,h,1.2),u(15,-26,4,1.4,2.4,d),u(-14,-34,1.6,6,2.2,d),u(3,-44,5,1.6,1.6,h),u(-24,-52,3,3,1.4,h),u(24,-58,6,1.6,2.8,d),u(8,-66,2.4,2.4,1.4,h),u(-4,-78,8,1.4,1.8,d);let p=Ns(256,256,(L,N,H)=>Fs(L,N,H,"#8c929a",40),null);u(-22,-2,12,16,3.2,new oe({map:p,roughness:.85}));let g=new rt(new Qt(12,.08,.08),new oe({color:16079616}));g.position.set(-22,4.2,-9.9),i.add(g);let x={minX:-28,maxX:-16,z0:6,z1:22,h0:3.2,h1:0};t.ramps.push(x);let m=Math.hypot(x.z1-x.z0,x.h0-x.h1),f=new rt(new Qt(12,.3,m),new oe({map:p,roughness:.85}));f.position.set(-22,(x.h0+x.h1)/2-.15,(x.z0+x.z1)/2),f.rotation.x=Math.atan2(x.h0-x.h1,x.z1-x.z0),i.add(f);let b=new rt(new Qt(.3,.02,m),new Ft({color:16079616}));b.position.copy(f.position),b.position.y+=.17,b.rotation.copy(f.rotation),i.add(b);let M=t.boxes.length,I=[[-3.8,-5.5,3.2,1.1,1.22,h],[3.8,-5.5,3.2,1.1,1.22,h],[-9.5,-8.5,2.2,2,2.4,d],[9.5,-8.5,2.2,2,2.4,d],[0,-16.5,3.6,1.3,1.25,h],[2.6,-16.5,1.8,1.8,2.3,d],[-15.5,-19.5,3.4,1.4,2.2,d],[15.5,-19.5,3.4,1.4,2.2,d],[-5.5,-24.8,3.6,1.3,1.3,h],[5.5,-24.8,3.6,1.3,1.3,h],[-9.5,-20.5,2.8,1.4,2.1,d],[9.5,-21.5,2.8,1.4,2.1,d],[0,-29,3.8,1.4,2.2,d],[-19.2,-33,3.2,1.4,2.2,d],[16,-33,3.2,1.4,2.2,d],[-8.5,-38,3.6,1.4,2.2,d],[8.5,-38,3.6,1.4,2.2,d]].map(([L,N,H,T,K,$])=>{let tt=new rt(new Qt(H,K,T),$);return tt.position.set(L,K/2,N),tt.visible=!1,i.add(tt),{minX:L-H/2,maxX:L+H/2,minZ:N-T/2,maxZ:N+T/2,minY:0,maxY:K,mesh:tt}}),A=new Set([0,1,4,6,7,10,11,12]);t.setDuelLayout=L=>{t.boxes.length=M;for(let N of I)N.mesh.visible=!!L,L&&t.boxes.push(N)},t.setStageCovers=L=>{t.boxes.length=M,I.forEach((N,H)=>{let T=!!L&&A.has(H);N.mesh.visible=T,T&&t.boxes.push(N)})};let R=[9741240,14870768,3900150,11032055,16096779],P=["#94a3b8","#f1f5f9","#3b82f6","#a855f7","#f59e0b"];function S(L,N,H){let T=document.createElement("canvas");T.width=512,T.height=192;let K=T.getContext("2d");K.fillStyle="#181c22",K.fillRect(0,0,512,192),K.fillStyle=H,K.fillRect(0,0,512,22),K.fillRect(0,170,512,22),K.fillStyle="#ffffff",K.font='bold 54px "Microsoft YaHei", sans-serif',K.textAlign="center",K.textBaseline="middle",K.fillText(L,256,80),K.fillStyle="#ffd27a",K.font='bold 28px "Microsoft YaHei", sans-serif',K.fillText(N,256,136);let $=new je(T);return $.colorSpace=Me,$}function v(L,N){let H=document.createElement("canvas");H.width=256,H.height=72;let T=H.getContext("2d");T.fillStyle="rgba(20, 24, 30, 0.88)",T.fillRect(8,8,240,56),T.fillStyle=N,T.fillRect(8,8,10,56),T.fillStyle="#ffffff",T.font='bold 30px "Microsoft YaHei", sans-serif',T.textAlign="center",T.textBaseline="middle",T.fillText(L,134,36);let K=new je(H);return K.colorSpace=Me,K}let C=new ae;C.visible=!1,i.add(C);function O(L,N,H){let T=new oe({color:3883080,metalness:.4,roughness:.6}),K=new oe({color:15592162,roughness:.75}),$=new rt(new Qt(4.4,.12,2),K);$.position.set(L,.78,N),C.add($);let tt=new rt(new Qt(4.44,.05,2.04),new Ft({color:16079616}));tt.position.set(L,.75,N),C.add(tt);for(let Et of[-1.85,1.85])for(let mt of[-.75,.75]){let w=new rt(new Qt(.14,.74,.14),T);w.position.set(L+Et,.37,N+mt),C.add(w)}let ot=new rt(new Te(2.6,.65),new Ft({map:v(H,"#F55B00"),transparent:!0,side:be}));ot.position.set(L,1.72,N),C.add(ot)}O(-5.2,-6,"\u5F39\u5323 & \u67AA\u53E3\u914D\u4EF6\u53F0"),O(5.2,-6,"\u67AA\u6258 & \u7784\u5177\u914D\u4EF6\u53F0");function k(L,N,H,T){let K=R[T.tier]||16096779,$=P[T.tier]||"#f59e0b",tt=new ae;tt.position.set(L,N,H);let ot=new rt(new xn(.28,.03,8,22),new Ft({color:K}));ot.rotation.x=Math.PI/2,tt.add(ot);let Et=new ae;Et.position.y=.24;let mt=new oe({color:K,emissive:K,emissiveIntensity:.45,metalness:.35,roughness:.35}),w;T.kind==="mag"?w=new Qt(.16,.26,.12):T.kind==="muzzle"?w=new xe(.08,.09,.28,12):T.kind==="stock"?w=new Qt(.28,.14,.12):T.kind==="scope"?w=new xe(.09,.09,.24,14):w=new Qt(.38,.24,.28);let y=new rt(w,mt);(T.kind==="muzzle"||T.kind==="scope")&&(y.rotation.z=Math.PI/2),Et.add(y),tt.add(Et);let z=new rt(new Te(.86,.24),new Ft({map:v(T.short,$),transparent:!0,side:be}));z.position.set(0,.56,0),tt.add(z),C.add(tt),t.pickups.push({...T,x:L,y:N+.24,z:H,r:.44,root:tt,item:Et,lbl:z})}for(let L=1;L<=4;L++){let N=-5.2+(L-2.5)*1.02,H=["","\u767D","\u84DD","\u7D2B","\u91D1"][L];k(N,.85,-6.45,{kind:"mag",tier:L,label:`${H}\xB7\u6269\u5BB9\u5F39\u5323`,short:`${H}\u5F39\u5323`}),k(N,.85,-5.55,{kind:"muzzle",tier:L,label:`${H}\xB7\u67AA\u53E3\u7A33\u5B9A\u5668`,short:`${H}\u67AA\u53E3`})}let Y=[{scopeIdx:0,tier:1,label:"1x \u7EA2\u70B9\u955C",short:"1x\u7EA2\u70B9"},{scopeIdx:1,tier:2,label:"2x \u6218\u672F\u955C",short:"2x\u6218\u672F"},{scopeIdx:2,tier:3,label:"3x \u4E2D\u8DDD\u955C",short:"3x\u4E2D\u8DDD"},{scopeIdx:3,tier:4,label:"1x \u70ED\u611F\u7EA2\u6846\u955C",short:"1x\u70ED\u611F"}];for(let L=1;L<=4;L++){let N=5.2+(L-2.5)*1.02,H=["","\u767D","\u84DD","\u7D2B","\u91D1"][L];k(N,.85,-6.45,{kind:"stock",tier:L,label:`${H}\xB7\u6218\u672F\u67AA\u6258`,short:`${H}\u67AA\u6258`});let T=Y[L-1];k(N,.85,-5.55,{kind:"scope",tier:T.tier,scopeIdx:T.scopeIdx,label:T.label,short:T.short})}let et=new rt(new Qt(1.1,.55,.9),new oe({color:2830392,roughness:.7}));et.position.set(-2.4,.275,-4.4),C.add(et),k(-2.4,.56,-4.4,{kind:"fullGold",tier:4,label:"\u5168\u5957\u91D1\u8272\u6EE1\u914D",short:"\u4E00\u952E\u91D1\u914D"}),t.setLootTables=L=>{t.lootVisible=!!L,C.visible=!!L};let X=new ae;X.position.set(0,0,-7.2),X.visible=!1,i.add(X);for(let L of[-1.25,1.25]){let N=new rt(new Qt(.14,1.15,.14),d);N.position.set(L,.575,0),X.add(N)}let at=new ae;at.position.set(0,1.15,0),X.add(at);let q=new rt(new Qt(3.2,1.25,.12),new oe({map:S("\u5C04\u51FB\u6B64\u724C \xB7 \u5F00\u59CB\u95EF\u5173","\u53EF\u5148\u5230\u4E24\u4FA7\u6311\u914D\u4EF6 / \u5FEB\u6377\u7BB1\u53D6\u6EE1\u914D","#F55B00"),roughness:.45}));q.position.set(0,.62,0),at.add(q);let ht={hit:!1,anim:0,x:0,y:1.77,z:-7.2,halfW:1.65,halfH:.68};t.setStartSign=L=>{t.startSignVisible=!!L,X.visible=!!L,ht.hit=!1,ht.anim=0,at.rotation.x=0},t.rayStartSign=(L,N,H)=>{if(!t.startSignVisible||ht.hit||Math.abs(N.z)<1e-5)return null;let T=(ht.z-L.z)/N.z;if(T<=0||T>H)return null;let K=L.x+N.x*T,$=L.y+N.y*T;return Math.abs(K-ht.x)<=ht.halfW&&Math.abs($-ht.y)<=ht.halfH?{dist:T,point:new D(K,$,ht.z)}:null},t.triggerStartSign=()=>{ht.hit=!0},t.rayPickups=(L,N,H)=>{if(!t.lootVisible)return null;let T=null;for(let K of t.pickups){let $=L.x-K.x,tt=L.y-K.y,ot=L.z-K.z,Et=$*N.x+tt*N.y+ot*N.z,mt=$*$+tt*tt+ot*ot-K.r*K.r,w=Et*Et-mt;if(w<0)continue;let y=-Et-Math.sqrt(w);y>0&&y<H&&(!T||y<T.dist)&&(T={pickup:K,dist:y})}return T},t.findNearPickup=(L,N)=>{if(!t.lootVisible)return null;let H=null,T=.72;for(let K of t.pickups){let $=K.x-L.x,tt=K.y-L.y,ot=K.z-L.z,Et=Math.hypot($,tt,ot);if(Et>3.2||Et<.2)continue;let mt=($*N.x+tt*N.y+ot*N.z)/Et;mt>T&&(T=mt,H=K)}return H};function xt(L,N,H,T){let K=new rt(new xe(1.3,1.5,.18,24),new oe({color:959977,emissive:165063,emissiveIntensity:.9}));K.position.set(L,.09,N),i.add(K);let $=new rt(new xn(1.05,.065,8,28),new Ft({color:16747069}));$.rotation.x=Math.PI/2,$.position.set(L,.22,N),i.add($);let tt=new rt(new Qt(1.4,.02,.18),new Ft({color:16777215}));tt.position.set(L,.19,N),i.add(tt);let ot=new rt(new Qt(.18,.02,1.4),new Ft({color:16777215}));ot.position.set(L,.19,N),i.add(ot),t.pads.push({x:L,z:N,r:1.4,up:H,boost:T,ring:$,cd:0})}xt(12,-4,14.2,13.5),xt(-8,-22,13.5,14.5),[[-12,-70],[-4,-72],[4,-72],[12,-70],[-20,-62],[20,-62]].forEach(([L,N],H)=>{let T=new ae;T.position.set(L,0,N),i.add(T);let K=new rt(new Qt(.14,1,.14),d);K.position.y=.5,T.add(K);let $=new rt(new xe(.55,.55,.06,20),new oe({color:16079616,metalness:.5,roughness:.4}));$.rotation.x=Math.PI/2,$.position.set(0,1.5,0),T.add($);let tt=new rt(new xe(.25,.25,.07,16),new oe({color:16777215}));tt.rotation.x=Math.PI/2,tt.position.set(0,1.5,0),T.add(tt),t.flips.push({pivot:T,plate:$,x:L,y:1.5,z:N,r:.55,state:0,target:0,t:0})});let Rt=new oe({map:Ns(256,256,(L,N,H)=>{Fs(L,N,H,"#cfc8bb",45),L.fillStyle="#F55B00",L.fillRect(0,H*.78,N,H*.1),L.fillStyle="#fff";for(let T=0;T<8;T++)L.fillRect(T*32+8,H*.78,14,H*.1)},[14,1]),roughness:.9}),Ht=new oe({color:4869975,metalness:.5,roughness:.5});function te(L,N,H,T){let K=new rt(new Qt(H,3.5,T),Rt);K.position.set(L,1.75,N),i.add(K);let $=Math.floor(Math.max(H,T)/12);for(let tt=0;tt<=$;tt++){let ot=new rt(new Qt(.6,4.6,.6),Ht);H>T?ot.position.set(L-H/2+H/$*tt,2.3,N):ot.position.set(L,2.3,N-T/2+T/$*tt),i.add(ot)}}te(-46,-40,1.4,150),te(46,-40,1.4,150),te(0,-108,94,1.4),te(0,30,94,1.4),[-30,-62].forEach((L,N)=>{for(let $ of[-1,1]){let tt=new rt(new Qt(.7,9,.7),Ht);tt.position.set($*40,4.5,L),i.add(tt)}let H=new rt(new Qt(81,.9,.9),Ht);H.position.set(0,9,L),i.add(H);let T=new rt(new Te(10,2.6),new Ft({map:Mh(N===0?"30m":"62m"),transparent:!0,side:be}));T.position.set(0,7.6,L+.5),i.add(T);let K=new rt(new Qt(81,.25,.95),new Ft({color:16079616}));K.position.set(0,8.5,L),i.add(K)});let Q=[13142618,11891782,14197878];function lt(L,N,H,T,K,$){for(let tt=0;tt<3;tt++){let ot=new rt(new Qt(H-tt*9,K/3,T-tt*7),new oe({color:Q[($+tt)%3],roughness:1,flatShading:!0}));ot.position.set(L,K/3*(tt+.5)-.5,N),i.add(ot)}}for(let L=0;L<7;L++)lt(-66-L%2*6,20-L*24,30,30,30+L%3*8,L),lt(66+L%2*6,20-L*24,30,30,30+(L+1)%3*8,L+1);lt(-20,-130,50,26,34,0),lt(28,-134,56,26,42,2),lt(0,48,60,20,20,1);let Ct=new Ft({color:10465476,fog:!0});for(let L=0;L<22;L++){let N=L/22*Math.PI*2,H=280+Math.random()*30,T=40+Math.random()*70,K=new rt(new Qi(40+Math.random()*30,T,5),Ct);K.position.set(Math.cos(N)*H,T/2-2,Math.sin(N)*H),i.add(K)}t.rampHeight=(L,N)=>{for(let H of t.ramps)if(L>=H.minX&&L<=H.maxX&&N>=H.z0&&N<=H.z1){let T=(N-H.z0)/(H.z1-H.z0);return H.h0+(H.h1-H.h0)*T}return-1},t.groundAt=(L,N,H,T=.35)=>{let K=0;for(let tt of t.boxes)L>tt.minX-T*.6&&L<tt.maxX+T*.6&&N>tt.minZ-T*.6&&N<tt.maxZ+T*.6&&tt.maxY<=H+.45&&(K=Math.max(K,tt.maxY));let $=t.rampHeight(L,N);return $>K&&$<=H+.6&&(K=$),K};let pt=new ae;pt.visible=!1,i.add(pt);let Nt=new Ft({color:16729344,transparent:!0,opacity:.24,side:be,depthWrite:!1}),Ot=new Ft({color:16739098});function St(L,N,H,T,K=2){let $=Math.hypot(H-L,T-N),tt=(L+H)/2,ot=(N+T)/2,Et=-Math.atan2(T-N,H-L),mt=new rt(new Te($,K),Nt);mt.position.set(tt,K/2,ot),mt.rotation.y=Et,pt.add(mt);let w=new rt(new Qt($,.06,.06),Ot);w.position.set(tt,.05,ot),w.rotation.y=Et,pt.add(w);let y=w.clone();y.position.y=K,pt.add(y)}return St(-21,-48,21,-48),St(21,-48,21,6),St(21,6,-15.2,6),St(-15.2,6,-15.2,-10.8,3.6),St(-15.2,-10.8,-21,-10.8,3.6),St(-21,-10.8,-21,-48),t.setCampaignArena=L=>{t.campaignArena=!!L,t.activeBounds=L?{minX:-21,maxX:21,minZ:-48,maxZ:6}:null,pt.visible=!!L},t.collide=(L,N,H)=>{let T=!1;for(let $ of t.boxes){if(L.y>=$.maxY-.4||L.y+H<=$.minY)continue;let tt=Math.max($.minX,Math.min(L.x,$.maxX)),ot=Math.max($.minZ,Math.min(L.z,$.maxZ)),Et=L.x-tt,mt=L.z-ot,w=Et*Et+mt*mt;if(w<N*N)if(T=!0,w>1e-6){let y=Math.sqrt(w);L.x=tt+Et/y*N,L.z=ot+mt/y*N}else{let y=L.x-$.minX,z=$.maxX-L.x,j=L.z-$.minZ,it=$.maxZ-L.z,J=Math.min(y,z,j,it);J===y?L.x=$.minX-N:J===z?L.x=$.maxX+N:J===j?L.z=$.minZ-N:L.z=$.maxZ+N}}if(t.campaignArena){let $=-15.2+N,tt=-10.8-N;L.x<$&&L.z>tt&&(T=!0,$-L.x<=L.z-tt?L.x=$:L.z=tt)}let K=t.activeBounds||t.bounds;return L.x<K.minX+N?(L.x=K.minX+N,T=!0):L.x>K.maxX-N&&(L.x=K.maxX-N,T=!0),L.z<K.minZ+N?(L.z=K.minZ+N,T=!0):L.z>K.maxZ-N&&(L.z=K.maxZ-N,T=!0),T},t.raycast=(L,N,H)=>{let T=H;if(N.y<-1e-5){let K=-L.y/N.y;K>0&&K<T&&(T=K)}for(let K of t.boxes){let $=0,tt=T,ot=!0;for(let Et of["X","Y","Z"]){let mt=K["min"+Et],w=K["max"+Et],y=L[Et.toLowerCase()],z=N[Et.toLowerCase()];if(Math.abs(z)<1e-8){if(y<mt||y>w){ot=!1;break}}else{let j=(mt-y)/z,it=(w-y)/z;if(j>it){let J=j;j=it,it=J}if($=Math.max($,j),tt=Math.min(tt,it),$>tt){ot=!1;break}}}ot&&$<T&&$>0&&(T=$)}for(let K of t.ramps)for(let $=.5;$<Math.min(T,80);$+=.5){let tt=L.x+N.x*$,ot=L.y+N.y*$,Et=L.z+N.z*$,mt=t.rampHeight(tt,Et);if(mt>=0&&ot<=mt){T=Math.min(T,$);break}}return T},t.rayFlips=(L,N,H)=>{let T=null;for(let K of t.flips){if(K.target===1)continue;let $=K.x-L.x,tt=K.y-L.y,ot=K.z-L.z,Et=$*N.x+tt*N.y+ot*N.z;if(Et<0||Et>H)continue;let mt=L.x+N.x*Et-K.x,w=L.y+N.y*Et-K.y,y=L.z+N.z*Et-K.z;mt*mt+w*w+y*y<K.r*K.r&&(!T||Et<T.dist)&&(T={flip:K,dist:Et})}return T},t.update=(L,N)=>{for(let H of t.flips)H.target===1&&(H.t+=L,H.t>3&&(H.target=0,H.t=0)),H.state+=(H.target-H.state)*Math.min(1,L*12),H.pivot.rotation.x=-H.state*Math.PI/2*.98;for(let H of t.pads)H.ring.scale.setScalar(1+Math.sin(N*4)*.06),H.cd=Math.max(0,H.cd-L);if(t.lootVisible)for(let H=0;H<t.pickups.length;H++){let T=t.pickups[H];T.item.rotation.y=N*1.6+H*.4,T.item.position.y=.24+Math.sin(N*3+H)*.035}t.startSignVisible&&ht.hit&&ht.anim<1&&(ht.anim=Math.min(1,ht.anim+L*6),at.rotation.x=-ht.anim*Math.PI/2)},t.spawn={x:0,z:0,yaw:0},t}var Bs=[{name:"\u65E0\u7532",hp:0,color:8947848},{name:"\u767D\u7532",hp:50,color:15263976},{name:"\u84DD\u7532",hp:75,color:4033535},{name:"\u7D2B\u7532",hp:100,color:11554303},{name:"\u7EA2\u7532",hp:125,color:16726843},{name:"\u91D1\u7532",hp:100,color:16096779}],Sh=[{name:"\u70ED\u8EAB\u54E8\u5175",covers:!1,spawns:[{role:"normal",x:-8,z:-22,armor:1,pose:"stand"},{role:"normal",x:0,z:-26,armor:1,pose:"cheer"},{role:"normal",x:8,z:-22,armor:1,pose:"sassy"}]},{name:"\u63A9\u4F53\u4EA4\u706B",covers:!0,spawns:[{role:"cover",spot:0,armor:1,pose:"sassy"},{role:"cover",spot:1,armor:2,pose:"stand"},{role:"normal",x:-4,z:-26,armor:1,pose:"cheer"},{role:"normal",x:5,z:-34,armor:2,pose:"squat"}]},{name:"\u66B4\u8D70\u7A81\u88AD",covers:!0,spawns:[{role:"rush",x:-14,z:-26,armor:2,pose:"run"},{role:"rush",x:0,z:-30,armor:2,pose:"run"},{role:"rush",x:14,z:-26,armor:2,pose:"run"},{role:"normal",x:-7,z:-38,armor:2,pose:"stand"},{role:"normal",x:7,z:-38,armor:2,pose:"cheer"}]},{name:"\u7ACB\u4F53\u538B\u5236",covers:!0,spawns:[{role:"cover",spot:0,armor:2,pose:"sassy"},{role:"cover",spot:2,armor:3,pose:"stand"},{role:"rush",x:-12,z:-24,armor:2,pose:"run"},{role:"rush",x:12,z:-24,armor:2,pose:"run"},{role:"normal",x:-16,z:-44,armor:2,pose:"squat"},{role:"normal",x:16,z:-44,armor:3,pose:"cheer"}]},{name:"\u9636\u6BB5Boss \xB7 \u5976\u5A03\u961F\u957F",covers:!0,isBoss:!0,spawns:[{role:"boss",x:0,z:-30,armor:3,shield:200,hp:320,scale:1.48,fanCount:3,label:"Boss \u5976\u5A03\u961F\u957F",pose:"sassy"},{role:"rush",x:-12,z:-24,armor:2,pose:"run"},{role:"rush",x:12,z:-24,armor:2,pose:"run"},{role:"cover",spot:2,armor:2,pose:"stand"}]},{name:"\u94C1\u58C1\u5408\u56F4",covers:!0,spawns:[{role:"cover",spot:0,armor:3,pose:"stand"},{role:"cover",spot:1,armor:3,pose:"sassy"},{role:"cover",spot:2,armor:3,pose:"cheer"},{role:"rush",x:-14,z:-26,armor:3,pose:"run"},{role:"rush",x:0,z:-24,armor:3,pose:"run"},{role:"rush",x:14,z:-26,armor:3,pose:"run"}]},{name:"\u6781\u901F\u56F4\u730E",covers:!0,spawns:[{role:"rush",x:-18,z:-22,armor:3,pose:"run"},{role:"rush",x:-9,z:-27,armor:3,pose:"run"},{role:"rush",x:0,z:-24,armor:3,pose:"run"},{role:"rush",x:9,z:-27,armor:3,pose:"run"},{role:"rush",x:18,z:-22,armor:3,pose:"run"},{role:"normal",x:-12,z:-42,armor:3,pose:"squat"},{role:"normal",x:12,z:-42,armor:3,pose:"squat"}]},{name:"\u706B\u529B\u5C01\u9501",covers:!0,spawns:[{role:"cover",spot:0,armor:3,pose:"sassy"},{role:"cover",spot:1,armor:3,pose:"stand"},{role:"cover",spot:2,armor:4,pose:"cheer"},{role:"cover",spot:5,armor:3,pose:"squat"},{role:"normal",x:-12,z:-36,armor:3,pose:"stand"},{role:"normal",x:0,z:-38,armor:4,pose:"cheer"},{role:"normal",x:12,z:-36,armor:3,pose:"sassy"},{role:"rush",x:0,z:-25,armor:4,pose:"run"}]},{name:"\u7CBE\u9510\u6B7B\u6597",covers:!0,spawns:[{role:"cover",spot:0,armor:4,pose:"sassy"},{role:"cover",spot:1,armor:4,pose:"stand"},{role:"cover",spot:2,armor:4,pose:"cheer"},{role:"rush",x:-16,z:-26,armor:4,pose:"run"},{role:"rush",x:-6,z:-28,armor:4,pose:"run"},{role:"rush",x:6,z:-28,armor:4,pose:"run"},{role:"rush",x:16,z:-26,armor:4,pose:"run"},{role:"normal",x:0,z:-42,armor:4,pose:"squat"}]},{name:"\u7EC8\u6781Boss \xB7 \u5DE8\u65E0\u9738\u5976\u5A03\u738B",covers:!0,isBoss:!0,spawns:[{role:"boss",x:0,z:-32,armor:4,shield:320,hp:480,scale:1.68,fanCount:5,label:"\u5DE8\u65E0\u9738\u5976\u5A03\u738B",pose:"cheer"},{role:"cover",spot:0,armor:4,pose:"sassy"},{role:"cover",spot:1,armor:4,pose:"stand"},{role:"rush",x:-15,z:-25,armor:4,pose:"run"},{role:"rush",x:15,z:-25,armor:4,pose:"run"}]}],Vn=["stand","cheer","sassy","run","squat"],_l={stand:"\u4E56\u5DE7\u5976\u5A03",cheer:"\u6B22\u547C\u5976\u5A03",sassy:"\u53C9\u8170\u5976\u5A03",run:"\u66B4\u8D70\u5976\u5A03",squat:"\u8E66\u8DF3\u5976\u5A03"};function z0(i,t,e,n,s){let r=i.x-e.x,o=i.y-e.y,a=i.z-e.z,l=r*t.x+o*t.y+a*t.z,c=r*r+o*o+a*a-n*n,h=l*l-c;if(h<0)return-1;let d=-l-Math.sqrt(h);return d>0&&d<s?d:c<0?0:-1}function Eh(i,t,e,n,s){let r=0,o=s;for(let a of["x","y","z"]){let l=t[a],c=i[a];if(Math.abs(l)<1e-8){if(c<e[a]||c>n[a])return-1}else{let h=(e[a]-c)/l,d=(n[a]-c)/l;if(h>d){let u=h;h=d,d=u}if(r=Math.max(r,h),o=Math.min(o,d),r>o)return-1}}return r}var qr=class{constructor(t,e=120){this.scene=t,this.items=[];let n=new Ae(.04,6,4);for(let c=0;c<e;c++){let h=new rt(n,new Ft({color:16777215,transparent:!0}));h.visible=!1,t.add(h),this.items.push({m:h,v:new D,life:0,max:1,grav:9})}this.tracers=[];let s=new xe(.012,.012,1,4);s.rotateX(Math.PI/2),s.translate(0,0,.5);for(let c=0;c<14;c++){let h=new rt(s,new Ft({color:16769184,transparent:!0}));h.visible=!1,t.add(h),this.tracers.push({m:h,life:0})}this.waves=[];let r=new kn(.32,.46,28);for(let c=0;c<10;c++){let h=new rt(r,new Ft({color:16777215,transparent:!0,side:be,depthWrite:!1}));h.visible=!1,h.renderOrder=8,t.add(h),this.waves.push({m:h,life:0,max:.3,s0:.3,s1:1.8})}this.arcs=[];let o=new kn(.55,.92,24,1,-.9,1.8);for(let c=0;c<6;c++){let h=new rt(o,new Ft({color:16742938,transparent:!0,side:be,depthWrite:!1}));h.visible=!1,h.renderOrder=8,t.add(h),this.arcs.push({m:h,life:0,max:.32})}this.beams=[];let a=new xe(.18,.42,6.5,14,1,!0);a.translate(0,3.25,0);for(let c=0;c<4;c++){let h=new rt(a,new Ft({color:16765498,transparent:!0,opacity:.65,side:be,depthWrite:!1}));h.visible=!1,h.renderOrder=8,t.add(h),this.beams.push({m:h,life:0,max:.55})}this.stars=[];let l=new Rs(.085,0);for(let c=0;c<48;c++){let h=new rt(l,new Ft({color:16765498,transparent:!0}));h.visible=!1,t.add(h),this.stars.push({m:h,v:new D,rv:new D,life:0,max:1})}}burst(t,e,n,s,r=1,o=.5){let a=0;for(let l of this.items)if(!(l.life>0)&&(l.life=l.max=o*(.6+Math.random()*.6),l.m.position.copy(t),l.m.visible=!0,l.m.material.color.setHex(e),l.m.scale.setScalar(r*(.6+Math.random()*.8)),l.v.set(Math.random()-.5,Math.random()*.8+.1,Math.random()-.5).normalize().multiplyScalar(s*(.4+Math.random())),++a>=n))break}tracer(t,e,n=16769184){for(let s of this.tracers)if(!(s.life>0)){s.life=.07,s.m.visible=!0,s.m.material.color.setHex(n),s.m.position.copy(t),s.m.lookAt(e),s.m.scale.set(1,1,t.distanceTo(e));return}}shockwave(t,e=16777215,n=1.6,s=.28){for(let r of this.waves)if(!(r.life>0)){r.life=r.max=s,r.s0=.3,r.s1=n,r.m.position.copy(t),r.m.material.color.setHex(e),r.m.material.opacity=.95,r.m.scale.setScalar(r.s0),r.m.visible=!0;return}}slashArc(t,e,n=16742938){for(let s of this.arcs)if(!(s.life>0)){s.life=s.max=.32,s.m.position.copy(t),s.m.quaternion.copy(e),s.m.rotateZ((Math.random()-.5)*.8),s.m.rotateX(.35),s.m.material.color.setHex(n),s.m.material.opacity=.9,s.m.scale.setScalar(.85),s.m.visible=!0;return}}elimBurst(t,e=16079616){for(let r of this.beams)if(!(r.life>0)){r.life=r.max=.55,r.m.position.set(t.x,Math.max(0,t.y-.85),t.z),r.m.material.color.setHex(e||16765498),r.m.material.opacity=.65,r.m.scale.set(1.2,.3,1.2),r.m.visible=!0;break}this.shockwave(t,e||16765498,2.2,.38),this.shockwave(new D(t.x,Math.max(.06,t.y-.7),t.z),16747034,2.7,.45),this.burst(t,16777215,14,6.2,1.25,.55);let n=[16765498,16079616,16240982,3718648,e||16742938],s=0;for(let r of this.stars)if(!(r.life>0)&&(r.life=r.max=.65+Math.random()*.45,r.m.position.copy(t),r.m.visible=!0,r.m.material.color.setHex(n[s%n.length]),r.m.scale.setScalar(.8+Math.random()*.8),r.v.set((Math.random()-.5)*2,.6+Math.random()*1.4,(Math.random()-.5)*2).normalize().multiplyScalar(4.5+Math.random()*5),r.rv.set(Math.random()*12,Math.random()*12,Math.random()*12),++s>=28))break}update(t,e){for(let n of this.items)if(!(n.life<=0)){if(n.life-=t,n.life<=0){n.m.visible=!1;continue}n.v.y-=n.grav*t,n.m.position.addScaledVector(n.v,t),n.m.position.y<.02&&(n.m.position.y=.02,n.v.multiplyScalar(.4),n.v.y=Math.abs(n.v.y)*.3),n.m.material.opacity=Math.min(1,n.life/n.max*1.5)}for(let n of this.tracers)n.life<=0||(n.life-=t,n.m.material.opacity=Math.max(0,n.life/.07),n.life<=0&&(n.m.visible=!1));for(let n of this.waves){if(n.life<=0)continue;if(n.life-=t,n.life<=0){n.m.visible=!1;continue}let s=1-n.life/n.max;n.m.scale.setScalar(n.s0+(n.s1-n.s0)*Math.sqrt(s)),n.m.material.opacity=(1-s)*.9,e&&n.m.quaternion.copy(e)}for(let n of this.arcs){if(n.life<=0)continue;if(n.life-=t,n.life<=0){n.m.visible=!1;continue}let s=1-n.life/n.max;n.m.scale.setScalar(.85+s*.55),n.m.material.opacity=(1-s)*.85}for(let n of this.beams){if(n.life<=0)continue;if(n.life-=t,n.life<=0){n.m.visible=!1;continue}let s=1-n.life/n.max;n.m.scale.set(Math.max(.15,1.3-s*1.1),.3+s*.9,Math.max(.15,1.3-s*1.1)),n.m.material.opacity=(1-s)*.62}for(let n of this.stars)if(!(n.life<=0)){if(n.life-=t,n.life<=0){n.m.visible=!1;continue}n.v.y-=13*t,n.m.position.addScaledVector(n.v,t),n.m.position.y<.05&&(n.m.position.y=.05,n.v.y=Math.abs(n.v.y)*.45,n.v.x*=.7,n.v.z*=.7),n.m.rotation.x+=n.rv.x*t,n.m.rotation.y+=n.rv.y*t,n.m.rotation.z+=n.rv.z*t,n.m.material.opacity=Math.min(1,n.life/n.max*1.6)}}},Os=null,zs=null,Xr=null,gl={};function k0(){if(Os)return Os;let i=document.createElement("canvas");i.width=1024,i.height=1024;let t=i.getContext("2d"),e=t.createLinearGradient(0,0,0,1024);e.addColorStop(0,"#fff08a"),e.addColorStop(.14,"#fce068"),e.addColorStop(.38,"#fad353"),e.addColorStop(.65,"#f2be42"),e.addColorStop(1,"#e2a532"),t.fillStyle=e,t.fillRect(0,0,1024,1024);let n=t.createRadialGradient(512,614,60,512,614,185);return n.addColorStop(0,"#f8f4ea"),n.addColorStop(.8,"#f5f0e2"),n.addColorStop(.95,"rgba(245,240,226,0.55)"),n.addColorStop(1,"rgba(245,240,226,0)"),t.save(),t.translate(512,614),t.scale(.96,1.01),t.translate(-512,-614),t.fillStyle=n,t.beginPath(),t.arc(512,614,185,0,Math.PI*2),t.fill(),t.restore(),t.strokeStyle="#4b3d2b",t.lineWidth=7,t.lineCap="round",t.beginPath(),t.arc(512,168,42,Math.PI*.3,Math.PI*.7),t.stroke(),Os=new je(i),Os.colorSpace=Me,Os}function H0(){if(zs)return zs;let i=document.createElement("canvas");i.width=64,i.height=256;let t=i.getContext("2d"),e=t.createLinearGradient(0,0,0,256);return e.addColorStop(0,"#f9d254"),e.addColorStop(.45,"#ecb53f"),e.addColorStop(.78,"#6e6051"),e.addColorStop(1,"#494139"),t.fillStyle=e,t.fillRect(0,0,64,256),zs=new je(i),zs.colorSpace=Me,zs}function V0(){if(Xr)return Xr;let i=[[.01,.46],[.18,.48],[.3,.54],[.4,.66],[.44,.8],[.43,.96],[.38,1.12],[.3,1.24],[.23,1.36],[.195,1.48],[.19,1.59],[.165,1.66],[.11,1.7],[0,1.72]].map(([s,r])=>new Wt(s,r)),t=new Dr(i,32,-Math.PI,Math.PI*2),e=t.attributes.position,n=t.attributes.uv;for(let s=0;s<e.count;s++){let r=e.getX(s),o=e.getY(s),a=e.getZ(s);n.setY(s,Math.max(0,Math.min(1,(o-.46)/1.26)));let l=Math.max(.14,Math.hypot(r,a));if(o>=.65&&o<=1.25&&(r*=1.06),a*=.84,a>0&&o>=.54&&o<=1.3){let c=(o-.54)/.76,h=Math.sin(c*Math.PI)*Math.max(0,a/l);a+=.135*h}else if(a<0&&o>=.54&&o<=1.26){let c=(o-.54)/.72;a-=.03*Math.sin(c*Math.PI)*Math.max(0,-a/l)}e.setXYZ(s,r,o,a)}return t.computeVertexNormals(),Xr=t,Xr}function G0(i,t="#F55B00"){let e=i+"|"+t;if(gl[e])return gl[e];let n=document.createElement("canvas");n.width=256,n.height=64;let s=n.getContext("2d");s.fillStyle="rgba(22, 26, 32, 0.78)",s.fillRect(8,8,240,48),s.fillStyle=t,s.fillRect(8,8,10,48),s.fillStyle="#ffffff",s.font='bold 26px "Microsoft YaHei", sans-serif',s.textAlign="center",s.textBaseline="middle",s.fillText(i||"\u5976\u5A03",134,33);let r=new je(n);return r.colorSpace=Me,gl[e]=r,r}var xl=new Map;function cn(i,t){return xl.has(i)||xl.set(i,t()),xl.get(i)}function W0(i,t={}){let e=new ae,n=new ae;e.add(n);let s=[],r=!!t.gold,o=!!t.boss,a=t.role==="rush",l=r?10055690:o?7020560:5915668,c=r?.55:.24,h=new oe({map:k0(),color:r?16768875:o?16770232:16777215,roughness:r?.35:.62,metalness:r?.35:0,emissive:l,emissiveIntensity:c}),d=new oe({map:H0(),color:r?16768875:16777215,roughness:r?.35:.64,metalness:r?.3:0,emissive:l,emissiveIntensity:c});s.push(h,d);let u=cn("paw",()=>new oe({color:5129274,roughness:.78,metalness:.03})),p=cn("shd",()=>new oe({color:16372308,roughness:.64,emissive:5915668,emissiveIntensity:.24})),g=cn("eg",()=>new oe({color:8305779,roughness:.42,emissive:1452818,emissiveIntensity:.35})),x=cn("eb",()=>new Ft({color:1119506})),m=cn("eh",()=>new Ft({color:16777215})),f=new rt(V0(),h);n.add(f);let b=new ae;n.add(b);for(let St of[-1,1]){let L=new ae;L.position.set(St*.095,1.585,.148),L.rotation.y=St*.3;let N=new rt(new Ae(.052,16,14),g);N.scale.set(.96,1.04,.76),L.add(N);let H=new rt(new Ae(.036,14,12),x);H.scale.set(.95,1.02,.55),H.position.set(0,0,.022),L.add(H);let T=new rt(new Ae(.0075,8,6),m);T.position.set(.011,.012,.038),L.add(T),b.add(L)}let M=cn("upGeo2",()=>new xe(.102,.08,.27,14)),_=cn("loGeo2",()=>new xe(.078,.058,.24,14)),I=cn("fGeo2",()=>new Ae(.019,8,6)),A=cn("pGeo2",()=>new Ae(.056,12,10));function R(St){let L=new ae;L.position.set(St*.315,1.15,.01);let N=new rt(new Ae(.112,14,12),p);L.add(N);let H=new rt(M,p);H.position.set(0,-.135,0),L.add(H);let T=new ae;T.position.set(0,-.25,0),L.add(T);let K=new rt(_,d);K.position.set(0,-.11,0),T.add(K);let $=new rt(A,u);$.scale.set(.88,1.12,.96),$.position.set(0,-.22,0),T.add($);for(let ot=-1;ot<=1;ot++){let Et=new rt(I,u);Et.scale.set(.82,1.5,.82),Et.position.set(St*-.008,-.275,ot*.025),T.add(Et)}let tt=new rt(I,u);return tt.scale.set(.75,1.35,.75),tt.position.set(St*-.024,-.25,.042),T.add(tt),n.add(L),{pivot:L,elbow:T}}let P=R(-1),S=R(1),v=P.pivot,C=S.pivot,O=cn("legGeo2",()=>new xe(.145,.056,.5,16)),k=cn("toeGeo2",()=>new xe(.015,.022,.14,8)),Y=cn("footGeo2",()=>new Qt(.13,.045,.2));function et(St){let L=new ae;L.position.set(St*.175,.56,-.01);let N=new rt(O,d);N.position.set(0,-.25,0),L.add(N);let H=new ae;H.position.set(0,-.51,.04);let T=new rt(Y,u);T.position.set(0,0,.02),H.add(T);for(let K=-1;K<=1;K++){let $=new rt(k,u);$.rotation.x=Math.PI/2,$.rotation.z=K*-.32,$.position.set(K*.052,-.006,.125),H.add($)}return L.add(H),n.add(L),L}let X=et(-1),at=et(1);i==="stand"?(v.rotation.set(.06,0,-.22),C.rotation.set(.06,0,.22),P.elbow.rotation.z=.28,S.elbow.rotation.z=-.28,X.rotation.z=-.09,at.rotation.z=.09):i==="cheer"?(v.rotation.set(.12,0,-2.35),C.rotation.set(.12,0,2.35),X.rotation.z=-.1,at.rotation.z=.1):i==="sassy"?(v.rotation.set(0,0,-.85),C.rotation.set(0,0,.85),P.elbow.rotation.z=1.65,S.elbow.rotation.z=-1.65,X.rotation.z=-.12,at.rotation.z=.12):i==="run"?(n.rotation.x=.22,v.rotation.set(-.65,0,-.24),C.rotation.set(.65,0,.24),X.rotation.x=.55,at.rotation.x=-.55):i==="squat"&&(v.rotation.set(.1,0,-1.25),C.rotation.set(.1,0,1.25),X.rotation.set(-.35,0,-.22),at.rotation.set(-.35,0,.22),n.position.y=-.08);let q=new rt(new Ji(.42,18),new Ft({color:2762274,transparent:!0,opacity:.24}));q.rotation.x=-Math.PI/2,q.position.y=.012,e.add(q);let ht=new Ft({color:15263976}),xt=new rt(new xn(.5,.024,8,30),ht);xt.rotation.x=Math.PI/2,xt.position.set(0,.025,0),e.add(xt);let Rt=null;if(o){Rt=new rt(new xn(.66,.032,8,32),new Ft({color:16726832})),Rt.rotation.x=Math.PI/2,Rt.position.set(0,.04,0),e.add(Rt);let St=new rt(new xe(.14,.1,.14,5),new oe({color:16765498,emissive:16096779,emissiveIntensity:.6,metalness:.5}));St.position.set(0,1.78,0),n.add(St)}else if(r){let St=new rt(new Rs(.13,0),new Ft({color:16770140}));St.position.set(0,1.85,0),n.add(St)}else if(a){let St=new rt(new xn(.32,.022,8,20),new Ft({color:16729344}));St.rotation.x=Math.PI/2,St.position.set(0,1.18,0),n.add(St)}let Ht=new ae,te=new rt(new Te(.92,.095),new Ft({color:1711652,depthTest:!1,transparent:!0,opacity:.85})),Q=new rt(new Te(.92,.042),new Ft({color:16777215,depthTest:!1})),lt=new rt(new Te(.92,.042),new Ft({color:16777215,depthTest:!1}));Q.position.set(0,.018,.001),lt.position.set(0,-.018,.001);let Ct=t.label||(a?"\u66B4\u8D70\u7A81\u51FB":_l[i]||"\u5976\u5A03"),pt=r?"#f59e0b":o?"#ff3b3b":a?"#ff6b00":"#F55B00",Nt=new rt(new Te(1.16,.28),new Ft({map:G0(Ct,pt),transparent:!0,depthTest:!1}));Nt.position.set(0,.2,.001),[te,Q,lt,Nt].forEach(St=>{St.renderOrder=7,Ht.add(St)}),Ht.position.y=o?2.08:1.98,e.add(Ht);let Ot=t.scale||1;return Ot!==1&&e.scale.setScalar(Ot),{g:e,bodyRoot:n,face:b,legL:X,legR:at,armL:v,armR:C,hitFlashMats:s,baseEmissive:l,baseEmInt:c,shieldRing:xt,shieldRingMat:ht,bossRing:Rt,bar:Ht,shBar:Q,hpBar:lt,pose:i,scale:Ot}}var Yr=class{constructor(t,e,n){this.scene=t,this.world=e,this.fx=n,this.list=[],this.projectiles=[],this.queue=[],this.mode="free",this.wave=0,this.waveTimer=0,this.prep=!1,this.stageTimeLeft=0,this.expoElapsed=0,this.expoGoldCd=32,this.expoFever=!1,this._expoSeq=0,this.threatOn=!1,this.onWave=null,this.onFever=null,this.onStageTimeout=null,this._v=new D,this._tmpPos=new D,this.projGeo=new Ae(.12,8,6),this.projMat=new Ft({color:16724016}),this.flickSpots=[[-10,-18,0],[12,-22,0],[-18,-30,0],[20,-35,0],[0,-45,0],[-22,-8,3.2],[6,-30,0],[-8,-55,0],[28,-48,0],[-30,-45,0]],this.duelSpots=[[-9.5,-22.2],[9.5,-23.1],[0,-30.8],[-19.2,-34.8],[16,-34.8],[-15.5,-21.3],[15.5,-21.3],[15,-28],[-8.5,-39.8],[8.5,-39.8]]}setThreatHighlight(t){this.threatOn=!!t}clear(){for(let t of this.list)this.scene.remove(t.model.g);this.list=[],this.queue=[];for(let t of this.projectiles)this.scene.remove(t.m);this.projectiles=[]}spawn(t,e,n,s={}){let r=s.pose||Vn[Math.floor(Math.random()*Vn.length)],o=W0(r,s),a=s.shield??Bs[n].hp,l=s.hp??100,c={model:o,type:r,pose:r,x:t,z:e,y:s.y||0,armor:n,maxShield:a,shield:a,maxHp:l,hp:l,scale:s.scale||1,role:s.role||(s.duel?"cover":"normal"),boss:!!s.boss,gold:!!s.gold,fanCount:s.fanCount||1,ttl:s.ttl??-1,bossJumpCd:3.5+Math.random()*2,expoKind:s.expoKind||"",expoPts:s.expoPts||0,alive:!0,deadT:0,strafe:!!s.strafe,minX:s.minX??t-8,maxX:s.maxX??t+8,vx:0,dir:Math.random()<.5?-1:1,speed:s.speed||4,changeT:0,stopT:0,crouch:0,crouchT:0,shoot:!!s.shoot,fireT:.9+Math.random()*1.4,hitFlash:0,respawnT:s.respawnT??3,jumpV:0,spot:s.spot??-1,home:[t,e,s.y||0],opts:{...s,pose:r},phase:Math.random()*6,kbVx:0,kbVz:0,staggerT:0,_popFx:!1,duel:!!s.duel,coverX:t,duelState:"cover",duelT:s.duelT??.4+Math.random()*.8,peekDir:Math.random()<.5?-1:1,burstLeft:0,noLosT:0,losCd:.1+Math.random()*.2,hasLos:!0,pursuing:!1,stuckT:0,bypassDir:Math.random()<.5?-1:1};return o.shieldRingMat.color.setHex(Bs[n].color),o.g.position.set(t,c.y,e),this.scene.add(o.g),this._barUpdate(c),this.list.push(c),c}setMode(t){if(this.clear(),this.mode=t,this.wave=0,this.waveTimer=0,this.prep=!1,this.stageTimeLeft=0,this.expoElapsed=0,this.expoGoldCd=32,this.expoFever=!1,this._expoSeq=0,t==="free")this.spawn(-6,-15,1,{respawnT:2,pose:"stand"}),this.spawn(8,-30,2,{respawnT:2,pose:"cheer"}),this.spawn(-14,-50,3,{respawnT:2,pose:"sassy"}),this.spawn(0,-25,3,{strafe:!0,minX:-14,maxX:14,speed:4,respawnT:2,pose:"run"}),this.spawn(0,-40,4,{strafe:!0,minX:-18,maxX:18,speed:5.5,respawnT:2,pose:"squat"});else if(t==="track")this.spawn(-6,-22,3,{strafe:!0,minX:-14,maxX:14,speed:5,respawnT:.8,pose:"run"}),this.spawn(6,-30,4,{strafe:!0,minX:-18,maxX:18,speed:6,respawnT:.8,pose:"squat"});else if(t==="flick")for(let e=0;e<4;e++)this._spawnFlick(Vn[e%Vn.length]);else t==="wave"?(this.prep=!0,this.world.setStageCovers(!1)):t==="expo100"?(this._spawnExpoTarget("normal",-16),this._spawnExpoTarget("normal",-22),this._spawnExpoTarget("normal",-28)):t==="duel"&&this._nextDuel()}startCampaign(){this.mode!=="wave"||!this.prep||(this.prep=!1,this._nextStage())}_nextStage(){this.wave++;let t;if(this.wave<=Sh.length)t=Sh[this.wave-1],this.stageTimeLeft=this.wave===5?75:this.wave===10?90:this.wave<=4?60:70;else{let e=Math.min(12,7+Math.floor((this.wave-10)/2)),n=this.wave%5===0,s=[];n&&s.push({role:"boss",x:0,z:-32,armor:4,shield:340+(this.wave-10)*30,hp:500+(this.wave-10)*40,scale:1.65,fanCount:5,label:`\u65E0\u5C3D\u5976\u5A03\u738B Lv.${this.wave}`,pose:"cheer"});let r=this.wave%2===0?Math.min(4,Math.floor(e/3)):0;for(let a=0;a<r;a++)s.push({role:"cover",spot:a,armor:4,pose:Vn[(this.wave+a)%5]});let o=e-r;for(let a=0;a<o;a++){let l=o>1?-19+38/(o-1)*a:0,c=a%2===0?"rush":"normal";s.push({role:c,x:l,z:-24-a%3*7,armor:4,pose:c==="rush"?"run":Vn[a%5]})}t={name:`\u65E0\u5C3D\u51B2\u699C \xB7 \u7B2C ${this.wave} \u5173`,covers:r>0,isBoss:n,spawns:s},this.stageTimeLeft=45}this.world.setStageCovers(!!t.covers);for(let e=0;e<t.spawns.length;e++){let n=t.spawns[e];if(n.role==="cover"){let[s,r]=this.duelSpots[(n.spot??0)%5];this.spawn(s,r,n.armor,{duel:!0,role:"cover",speed:4.8+Math.min(2,this.wave*.25),shoot:!0,respawnT:-1,duelT:.35+e%4*.35+Math.random()*.35,pose:n.pose||"sassy"})}else if(n.role==="boss")se.bossSpawn(),this._tmpPos.set(n.x,0,n.z),this.world.collide(this._tmpPos,.85,2.5),this.spawn(this._tmpPos.x,this._tmpPos.z,n.armor,{role:"boss",boss:!0,shield:n.shield,hp:n.hp,scale:n.scale,fanCount:n.fanCount,label:n.label,strafe:!0,minX:-16,maxX:16,speed:3.6+Math.min(1.5,this.wave*.1),shoot:!0,respawnT:-1,pose:n.pose||"cheer"});else{this._tmpPos.set(n.x,0,n.z),this.world.collide(this._tmpPos,.55,1.7);let s=this._tmpPos.x,r=this._tmpPos.z,o=n.role==="rush";this.spawn(s,r,n.armor,{role:n.role,strafe:!o,minX:Math.max(-19.5,s-8),maxX:Math.min(19.5,s+8),speed:(o?5.6:3.4)+Math.min(2.4,this.wave*.2),shoot:!0,respawnT:-1,pose:n.pose||(o?"run":"stand")})}}this.onWave&&this.onWave(this.wave,t.spawns.length,{name:t.name,isBoss:!!t.isBoss,endless:this.wave>10})}_spawnExpoTarget(t,e=null){let n=t==="fast"?"run":t==="gold"?"cheer":Vn[Math.floor(Math.random()*5)];if(t==="gold"){let o=(Math.random()-.5)*26,a=-18-Math.random()*14;return this.spawn(o,a,5,{shield:40,hp:60,strafe:!0,minX:-20,maxX:20,speed:5.2,shoot:!1,respawnT:-1,pose:n,gold:!0,label:"\u91D1\u8FD0\u5976\u5A03 +600",ttl:8,expoKind:"gold",expoPts:600})}if(t==="far"){let o=(Math.random()-.5)*40,a=e??-44-Math.random()*14;return this.spawn(o,a,0,{hp:80,strafe:!0,minX:-26,maxX:26,speed:2.4+Math.random()*.9,shoot:!1,respawnT:-1,pose:n,label:"\u8FDC\u9776 +350",expoKind:"far",expoPts:350})}if(t==="fast"){let o=(Math.random()-.5)*32,a=e??-20-Math.random()*15;return this.spawn(o,a,2,{shield:60,hp:70,strafe:!0,minX:-24,maxX:24,speed:6.2+Math.random()*1.4,shoot:!1,respawnT:-1,pose:n,label:"\u75BE\u901F\u9776 +300",expoKind:"fast",expoPts:300})}let s=(Math.random()-.5)*28,r=e??-15-Math.random()*15;return this.spawn(s,r,1,{hp:70,strafe:!0,minX:-20,maxX:20,speed:3.6+Math.random()*1.1,shoot:!1,respawnT:-1,pose:n,expoKind:"normal",expoPts:200})}_nextDuel(){this.wave++;let t=Hn(),e=Math.min(this.duelSpots.length,t.duelCap,t.duelBase+this.wave),n=Math.min(4,1+t.armorBonus+Math.floor((this.wave-1)/2));for(let s=0;s<e;s++){let[r,o]=this.duelSpots[s];this.spawn(r,o,Math.min(4,n+(s%3===0?1:0)),{duel:!0,speed:(4.8+this.wave*.35)*t.speedMul,shoot:!0,respawnT:-1,duelT:.35+s%4*.35+Math.random()*.4,pose:Vn[(this.wave+s)%Vn.length]})}this.onWave&&this.onWave(this.wave,e)}_spawnFlick(t){let e=new Set;for(let r of this.list)r.spot>=0&&e.add(r.spot);for(let r of this.queue)r.spot>=0&&e.add(r.spot);let n;do n=Math.floor(Math.random()*this.flickSpots.length);while(e.has(n));let s=this.flickSpots[n];this.spawn(s[0],s[1],Math.random()<.5?1:2,{y:s[2],spot:n,respawnT:-1,pose:t})}_barUpdate(t){let e=t.model,n=t.maxShield>0?t.shield/t.maxShield:0;e.shBar.visible=t.maxShield>0&&t.shield>0,e.shBar.scale.x=Math.max(.001,n),e.shBar.position.x=-.46*(1-n),e.shBar.material.color.setHex(Bs[t.armor].color);let s=t.hp/(t.maxHp||100);e.hpBar.scale.x=Math.max(.001,s),e.hpBar.position.x=-.46*(1-s),e.shieldRing.visible=t.shield>0}knockback(t,e,n,s=10,r=4){let o=t.boss?.35:1,a=Math.hypot(e,n)||1;t.kbVx=e/a*s*o,t.kbVz=n/a*s*o,t.jumpV=Math.max(t.jumpV,r*o),t.staggerT=.35*o}raycast(t,e,n){let s=null,r=(o,a,l)=>{o>=0&&(!s||o<s.dist)&&(s={enemy:a,part:l,dist:o})};for(let o of this.list){if(!o.alive)continue;let a=o.scale||1,l=(1-o.crouch*.28)*a,c=o.x,h=o.y,d=o.z;r(z0(t,e,this._v.set(c,h+1.58*l,d),.23*a,n),o,"head"),r(Eh(t,e,{x:c-.38*a,y:h+.56*l,z:d-.34*a},{x:c+.38*a,y:h+1.4*l,z:d+.38*a},n),o,"body"),r(Eh(t,e,{x:c-.28*a,y:h,z:d-.22*a},{x:c+.28*a,y:h+.56*l,z:d+.22*a},n),o,"legs")}return s}damage(t,e,n){if(!t.alive)return null;e==="legs"&&(n*=.9);let s=n,r=!1;if(t.shield>0){let a=Math.min(t.shield,s);t.shield-=a,s-=a,t.shield<=0&&(r=!0)}s>0&&(t.hp-=s);let o=!1;if(t.hp<=0){t.hp=0,o=!0,t.alive=!1,t.deadT=0,t.jumpV=Math.max(t.jumpV,t.boss?2:3.2),t._popFx=!0;let a=t.gold?16765498:t.boss?16726832:Bs[t.armor].color||16240982;this.fx.elimBurst(new D(t.x,t.y+.9*(t.scale||1),t.z),a),t.gold&&se.goldKill()}return t.hitFlash=.12,this._barUpdate(t),{dealt:n,shieldBroken:r,killed:o}}update(t,e){let n=e.pos,s=this.world.activeBounds||this.world.bounds;if(this.mode==="expo100"){this.expoElapsed+=t,!this.expoFever&&this.expoElapsed>=75&&(this.expoFever=!0,se.fever(),this._spawnExpoTarget("gold"),this.expoGoldCd=10,this.onFever&&this.onFever());let o=this.expoElapsed<30?3:this.expoElapsed<75?4:5;if(this.list.filter(l=>!l.gold).length<o)if(this.expoElapsed<30)this._spawnExpoTarget("normal");else{let l=["normal","fast","normal","far","fast"];this._spawnExpoTarget(l[this._expoSeq++%l.length])}this.expoElapsed>=30&&(this.expoGoldCd-=t,this.expoGoldCd<=0&&(this.list.some(c=>c.gold&&c.alive)||this._spawnExpoTarget("gold"),this.expoGoldCd=this.expoFever?10:13))}if(this.mode==="wave"&&!this.prep&&this.wave>0&&this.stageTimeLeft>0&&this.list.some(o=>o.alive)&&(this.stageTimeLeft=Math.max(0,this.stageTimeLeft-t),this.stageTimeLeft<=0&&this.onStageTimeout)){this.onStageTimeout(this.wave);return}let r=this.mode==="duel"?Hn():null;for(let o=this.list.length-1;o>=0;o--){let a=this.list[o],l=a.model;if(Math.abs(a.kbVx)>.05||Math.abs(a.kbVz)>.05){a.x=Math.max(s.minX+1,Math.min(s.maxX-1,a.x+a.kbVx*t)),a.z=Math.max(s.minZ+1,Math.min(s.maxZ-1,a.z+a.kbVz*t));let c=Math.pow(.03,t);a.kbVx*=c,a.kbVz*=c}if((a.jumpV!==0||a.y>a.home[2])&&(a.jumpV-=18*t,a.y+=a.jumpV*t,a.y<=a.home[2]&&(a.y=a.home[2],a.jumpV=0)),a.alive){if(a.ttl>0&&(a.ttl-=t,a.ttl<=0&&(a.alive=!1,a.deadT=.72,a.respawnT=-1,this.fx.burst(new D(a.x,a.y+1,a.z),16765498,12,4,1.1,.4))),this.mode==="wave"&&e.alive){let x=n.x-a.x,m=n.z-a.z,f=Math.hypot(x,m)||1;if(a.losCd-=t,a.losCd<=0){a.losCd=.25;let b=a.scale||1,M=new D(a.x,a.y+1.25*b,a.z),_=new D(n.x,n.y+e.eye*.75,n.z).sub(M),I=_.length();a.hasLos=I<=1||this.world.raycast(M,_.divideScalar(I),I)>=I-.6,a.noLosT=a.hasLos?Math.max(0,a.noLosT-.5):a.noLosT+.25}a.role!=="rush"&&(!a.pursuing&&(f>32||a.noLosT>(a.duel?5.5:3.5))?(a.pursuing=!0,a.stuckT=0):a.pursuing&&f<18&&a.hasLos&&a.noLosT<=.2&&(a.pursuing=!1,a.coverX=a.x,a.strafe&&(a.minX=Math.max(s.minX+1.2,a.x-8),a.maxX=Math.min(s.maxX-1.2,a.x+8))))}if(a.role==="rush"||a.pursuing){let x=n.x-a.x,m=n.z-a.z,f=Math.hypot(x,m)||1,b=-m/f,M=x/f,_,I;if(a.stuckT>.15)_=x/f*.22+b*a.bypassDir*.98,I=m/f*.22+M*a.bypassDir*.98;else{a.changeT-=t,a.changeT<=0&&(a.changeT=.8+Math.random()*.7,a.dir*=-1);let Y=a.pursuing&&!a.hasLos?.92:f>9.5?.78:f<5.5?-.35:.1,et=a.pursuing&&!a.hasLos?.35:.75;_=x/f*Y+b*a.dir*et,I=m/f*Y+M*a.dir*et}let A=Math.hypot(_,I)||1,R=a.speed*(a.pursuing&&a.role!=="rush"?1.15:1);a.vx=_/A*R;let P=I/A*R,S=a.x,v=a.z;a.x+=a.vx*t,a.z+=P*t,this._tmpPos.set(a.x,a.y,a.z);let C=this.world.collide(this._tmpPos,a.boss?.78:.46,1.7*(a.scale||1));a.x=this._tmpPos.x,a.z=this._tmpPos.z;let O=Math.hypot(a.x-S,a.z-v),k=R*t;C||O<k*.4?(a.stuckT+=t,(a.stuckT>1.6||a.stuckT>.45&&O<k*.35)&&(a.bypassDir*=-1,a.stuckT=.2)):a.stuckT=Math.max(0,a.stuckT-t*2.5),a.boss&&(a.bossJumpCd-=t,a.bossJumpCd<=0&&a.jumpV===0&&(a.jumpV=7.2,a.bossJumpCd=4+Math.random()*2),l.bossRing&&(l.bossRing.rotation.z+=t*1.8)),a.shoot&&e.alive&&(a.fireT-=t,a.fireT<=0&&(!a.pursuing||a.hasLos||f<12?(a.fireT=a.boss?1.65:Math.max(.65,1.85-this.wave*.08)*(.75+Math.random()*.5),this._fire(a,e)):a.fireT=.35))}else if(a.duel){let x=r?r.coverTimeMul:1,m=r?r.burstCount:3,f=r?r.burstInterval:.22;a.duelT-=t;let b=a.coverX;if(a.duelState==="cover")b=a.coverX,a.duelT<=0&&(a.duelState="peek",a.duelT=Math.max(.45,.75*x),a.peekDir=Math.random()<.5?-1:1);else if(a.duelState==="peek")b=a.coverX+a.peekDir*2.5,a.duelT<=0&&(a.duelState="burst",a.burstLeft=m,a.duelT=Math.max(.85,m*f+.32),a.fireT=.08);else if(a.duelState==="burst"){if(b=a.coverX+a.peekDir*2.6,a.fireT-=t,a.fireT<=0&&a.burstLeft>0&&e.alive){let _=new D(a.x,a.y+1.25,a.z),I=new D(n.x,n.y+e.eye*.75,n.z).sub(_),A=I.length();A>1&&this.world.raycast(_,I.clone().divideScalar(A),A)>=A-.5&&this._fire(a,e),a.burstLeft--,a.fireT=f}a.duelT<=0&&(a.duelState="cover",a.duelT=(.9+Math.random()*.6)*x)}let M=b-a.x;a.vx=Math.abs(M)>.08?Math.sign(M)*Math.min(a.speed,Math.abs(M)*8):0,a.x+=a.vx*t,this._tmpPos.set(a.x,a.y,a.z),this.world.collide(this._tmpPos,.42,1.7),a.x=this._tmpPos.x,a.z=this._tmpPos.z}else{if(a.strafe){a.changeT-=t,a.stopT>0?(a.stopT-=t,a.vx*=.8):(a.changeT<=0&&(a.changeT=this.mode==="expo100"&&a.expoKind==="fast"?.45+Math.random()*.7:.5+Math.random()*1.2,Math.random()<.55&&(a.dir*=-1),Math.random()<.18&&this.mode!=="expo100"&&(a.stopT=.2+Math.random()*.3),(this.mode==="track"||a.expoKind==="fast")&&Math.random()<.22&&(a.crouchT=.45),(this.mode==="track"||a.expoKind==="fast")&&Math.random()<.14&&a.jumpV===0&&(a.jumpV=5.2)),a.vx+=(a.dir*a.speed-a.vx)*Math.min(1,t*7)),a.x+=a.vx*t;let x=Math.max(a.minX,s.minX+.8),m=Math.min(a.maxX,s.maxX-.8);a.x<x?(a.x=x,a.dir=1):a.x>m&&(a.x=m,a.dir=-1)}a.boss&&(a.bossJumpCd-=t,a.bossJumpCd<=0&&a.jumpV===0&&(a.jumpV=7.2,a.bossJumpCd=4+Math.random()*2),l.bossRing&&(l.bossRing.rotation.z+=t*1.8)),a.shoot&&e.alive&&(a.fireT-=t,a.fireT<=0&&(a.boss?a.fireT=1.65:a.fireT=Math.max(.55,2-this.wave*.08)*(.7+Math.random()*.65),this._fire(a,e)))}a.crouchT=Math.max(0,a.crouchT-t),a.crouch+=((a.crouchT>0?1:0)-a.crouch)*Math.min(1,t*12),a.staggerT=Math.max(0,a.staggerT-t);let c=Math.hypot(a.vx,a.kbVx);a.phase+=t*(3.2+c*1.5);let h=a.phase,d=0,u=0,p=0;if(a.pose==="stand")p=Math.sin(h*.8)*.012,u=Math.sin(h*.6)*.025,l.armL.rotation.z=-.22+Math.sin(h*.8)*.04,l.armR.rotation.z=.22-Math.sin(h*.8)*.04;else if(a.pose==="cheer")p=Math.abs(Math.sin(h*1.3))*.05,u=Math.sin(h*1.3)*.06,l.armL.rotation.z=-2.35+Math.sin(h*2.2)*.2,l.armR.rotation.z=2.35-Math.sin(h*2.2)*.2;else if(a.pose==="sassy")u=Math.sin(h*.9)*.06;else if(a.pose==="run"){d=.24;let x=Math.sin(h*1.8)*.72;l.legL.rotation.x=x,l.legR.rotation.x=-x,l.armL.rotation.x=-x*.9,l.armR.rotation.x=x*.9,p=Math.abs(Math.sin(h*1.8))*.04}else if(a.pose==="squat"){let x=.5+.5*Math.sin(h*1.2);p=-.05-x*.07,l.legL.rotation.x=-.25-x*.25,l.legR.rotation.x=-.25-x*.25,l.armL.rotation.z=-1.1-x*.25,l.armR.rotation.z=1.1+x*.25}if(c>.3&&a.pose!=="run"){let x=Math.min(.5,c*.1)*Math.sin(h*1.8);l.legL.rotation.x=x,l.legR.rotation.x=-x}l.bodyRoot.position.y=p,l.bodyRoot.rotation.set(d+(a.staggerT>0?-Math.sin(a.staggerT/.35*Math.PI)*.4:0),0,u),l.g.position.set(a.x,a.y,a.z);let g=a.scale||1;if(l.g.scale.set(g,g*(1-a.crouch*.28),g),l.g.rotation.y=Math.atan2(n.x-a.x,n.z-a.z),l.bar.quaternion.copy(e.camQuat),l.bar.visible=!0,a.hitFlash>0){a.hitFlash-=t;for(let x of l.hitFlashMats)x.emissive.setHex(16777215),x.emissiveIntensity=.65}else if(this.threatOn)for(let x of l.hitFlashMats)x.emissive.setHex(16720904),x.emissiveIntensity=1.15;else for(let x of l.hitFlashMats)x.emissive.setHex(l.baseEmissive),x.emissiveIntensity=l.baseEmInt}else{a.deadT+=t,l.g.position.set(a.x,a.y,a.z),l.g.rotation.x=-Math.min(1,a.deadT*5)*Math.PI/2,l.bar.visible=!1,!a._popFx&&a.deadT>.22&&(a._popFx=!0,this.fx.burst(new D(a.x,a.y+.5,a.z),Bs[a.armor].color||16240982,14,5.2,1.2,.55)),a.deadT>.55&&l.g.scale.setScalar((a.scale||1)*Math.max(.001,1-(a.deadT-.55)*3.5));let c=this.mode==="expo100"?.78:1;a.deadT>c&&(this.scene.remove(l.g),this.list.splice(o,1),a.respawnT>=0?this.queue.push({t:Math.max(.1,a.respawnT-1),e:a}):this.mode==="flick"&&this._spawnFlick(a.pose))}}for(let o=this.queue.length-1;o>=0;o--){let a=this.queue[o];if(a.t-=t,a.t<=0){this.queue.splice(o,1);let l=a.e,c=l.home;this.spawn(c[0],c[1],l.armor,{...l.opts,y:c[2]})}}for(let o=this.projectiles.length-1;o>=0;o--){let a=this.projectiles[o];a.m.position.addScaledVector(a.v,t),a.life-=t;let l=a.life<=0;if(!l&&e.alive){let c=a.m.position.x-n.x,h=a.m.position.z-n.z,d=a.m.position.y-(n.y+e.eye*.55);c*c+h*h<.45*.45&&Math.abs(d)<.95&&(e.hurt(a.dmg,a.m.position),l=!0)}if(!l){let c=a.m.position;for(let h of this.world.boxes)if(c.x>=h.minX&&c.x<=h.maxX&&c.y>=h.minY&&c.y<=h.maxY&&c.z>=h.minZ&&c.z<=h.maxZ){this.fx.burst(c,16755268,5,3.2,.8,.25),l=!0;break}}!l&&a.m.position.y<0&&(l=!0),l&&(this.scene.remove(a.m),this.projectiles.splice(o,1))}(this.mode==="wave"||this.mode==="duel")&&!this.prep&&this.wave>0&&this.list.length===0&&(this.waveTimer+=t,this.waveTimer>2&&(this.waveTimer=0,this.mode==="duel"?this._nextDuel():this._nextStage()))}_fire(t,e){let n=this.mode==="duel"?Hn():null,s=n?n.projSpeed:38+Math.min(10,this.wave*.8),r=n?n.spreadMul:Math.max(.7,1.05-this.wave*.03),o=8+Math.min(10,this.wave)+(n?n.dmgBonus:t.boss?4:0),a=t.scale||1,l=new D(t.x,t.y+1.25*a,t.z),c=e.vel.clone().multiplyScalar(l.distanceTo(e.pos)/s*.6),h=new D(e.pos.x+c.x,e.pos.y+e.eye*.6,e.pos.z+c.z);h.x+=(Math.random()-.5)*1.3*r,h.y+=(Math.random()-.5)*.7*r;let d=h.sub(l).normalize(),u=t.fanCount||1,p=u>1?.11:0,g=(u-1)/2,x=new D(0,1,0);for(let m=0;m<u;m++){let f=new rt(this.projGeo,this.projMat);t.boss&&f.scale.setScalar(1.35);let b=d.clone().applyAxisAngle(x,(m-g)*p);f.position.copy(l),this.scene.add(f),this.projectiles.push({m:f,v:b.multiplyScalar(s),life:3,dmg:o})}se.enemyShoot()}};var Vt={keys:new Set,pressed:new Set,mdx:0,mdy:0,mb:[!1,!1,!1],lastActive:0,wheel:0},tn=Math.PI/180,ni=(i,t,e)=>Math.max(t,Math.min(e,i)),Zr=class{constructor(t,e,n,s){this.world=t,this.enemies=e,this.fx=n,this.gun=s,this.pos=new D,this.vel=new D,this.camQuat=new Sn,this.camPos=new D,this.eye=1.65,this.radius=.4,this.ev={},this.device="pad",this.reset()}reset(){let t=this.world.spawn;this.pos.set(t.x,0,t.z),this.vel.set(0,0,0),this.yaw=0,this.pitch=0,this.pendYaw=0,this.pendPitch=0,this.hp=100,this.shield=100,this.shieldRegenCap=100,this.alive=!0,this.sinceHurt=99,this.grounded=!0,this.sliding=!1,this.slideT=0,this.crouching=!1,this.sprinting=!1,this.sprintOff=0,this.eye=1.65,this.attach={mag:0,muzzle:0,stock:0},this.weapon=0,this.lastWeapon=1,this.ammo=Ue.map((e,n)=>this.getMag(n)),this.goldReloadT=Ue.map(()=>0),this.fireCd=0,this.shotIdx=0,this.sinceShot=9,this.semiBuf=0,this.trigPrev=!1,this.reloading=!1,this.tacticalReload=!1,this.reloadT=0,this.reloadTotal=1,this.swapT=.3,this.ads=0,this.scope=0,this.choke=0,this.meleeCd=0,this.meleeT=0,this.meleeKind="blade",this.shakeT=0,this.shakeMag=0,this.rollKick=0,this.hitstopT=0,this.moveSpeed=0,this.outerHoldT=0,this.nearPickup=null,this.assistTarget=null,this.assistOn=!1,this.slowZone=!1,this.magId=0,this.stats=this.newStats(),this.streak=0,this.lastKillT=-99,this.crouchLatch=!1,this._crouchReleaseWait=!1,this.sprintLatch=!1,this._yawRateDeg=0,this.gun&&(this.gun.setWeapon(0),this.gun.meleeT=0)}newStats(){return{shots:0,hits:0,damage:0,kills:0,oneClips:0,heads:0,padShots:0,kbShots:0,mouseAimPx:0,kbMoveT:0,padActiveT:0,padName:""}}getInputAudit(){let t=this.stats,e=t.kbShots>0||t.mouseAimPx>45||t.kbMoveT>.25,n=t.padShots>0||t.padActiveT>.25;return n&&!e?{status:"pure_pad",code:"P",label:"\u7EAF\u624B\u67C4\u8BA4\u8BC1",short:"\u7EAF\u624B\u67C4",detail:t.padName||"XInput \u6807\u51C6\u624B\u67C4",cls:"pure"}:n&&e?{status:"mixed",code:"M",label:"\u68C0\u6D4B\u5230\u952E\u9F20\u4ECB\u5165",short:"\u952E\u9F20\u4ECB\u5165",detail:"\u5BF9\u5C40\u4E2D\u68C0\u6D4B\u5230\u9F20\u6807/\u952E\u76D8\u64CD\u4F5C\uFF0C\u4E0D\u8BA1\u5165\u7EAF\u624B\u67C4\u699C",cls:"mixed"}:{status:"kb",code:"K",label:"\u952E\u9F20\u6E38\u73A9",short:"\u952E\u9F20",detail:"\u672A\u68C0\u6D4B\u5230\u624B\u67C4\u64CD\u4F5C\uFF0C\u4E0D\u8BA1\u5165\u7EAF\u624B\u67C4\u699C",cls:"kb"}}get def(){return Ue[this.weapon]}getMag(t=this.weapon){let e=Ue[t];return ml[e.id]&&ml[e.id][this.attach.mag]||e.mag}setPresetLoadout(t={mag:0,muzzle:0,stock:0},e=0){this.attach={mag:t.mag||0,muzzle:t.muzzle||0,stock:t.stock||0},this.scope=e||0,this.ammo=Ue.map((n,s)=>this.getMag(s)),this.reloading=!1}equipAttachment(t){t&&(t.kind==="fullGold"?(this.attach={mag:4,muzzle:4,stock:4},this.scope=3,this.ammo=Ue.map((e,n)=>this.getMag(n)),this.reloading=!1):t.kind==="mag"?(this.attach.mag=t.tier,this.ammo=Ue.map((e,n)=>this.getMag(n)),this.reloading=!1):t.kind==="muzzle"?this.attach.muzzle=t.tier:t.kind==="stock"?this.attach.stock=t.tier:t.kind==="scope"&&(this.scope=t.scopeIdx,this.ev.onScope&&this.ev.onScope(Tn[this.scope])),se.pickup(t.tier||1),ft.rumble(.25,.35,70),this.ev.onPickup&&this.ev.onPickup(t))}fovFactor(){let t=1+(Tn[this.scope].mul-1)*this.ads,e=this.meleeT>.3?1.05:1;return t*(this.sprinting?1.03:1)*e}hurt(t,e){if(!this.alive)return;this.sinceHurt=0;let n=t;if(this.shield>0){let s=Math.min(this.shield,n);this.shield-=s,n-=s}this.hp-=n,se.hurt(),ft.rumble(.6,.3,120),this.ev.onHurt&&this.ev.onHurt(t,e),this.hp<=0&&(this.hp=0,this.alive=!1,this.ev.onDeath&&this.ev.onDeath())}readIntent(){let t={mx:0,my:0,rx:0,ry:0,lookMag:0,rAtOuter:!1,fire:!1,ads:!1,jump:!1,crouchP:!1,crouchH:!1,reload:!1,swapLast:!1,next:0,melee:!1,sprintBtn:!1,scope:!1,num:-1};this.device=Vt.lastActive>ft.lastActive?"kb":ft.connected?"pad":"kb",ft.connected&&(t.mx+=ft.lx,t.my+=-ft.ly,t.rx=ft.rx,t.ry=ft.ry,t.lookMag=ft.rmag,t.rAtOuter=ft.rAtOuter,t.fire=t.fire||ft.down[Jt.RT],t.ads=t.ads||ft.down[Jt.LT],t.jump=t.jump||ft.pressed[Jt.A],t.crouchP=t.crouchP||ft.pressed[Jt.B],t.crouchH=t.crouchH||ft.down[Jt.B],t.reload=t.reload||ft.pressed[Jt.X],t.swapLast=t.swapLast||ft.pressed[Jt.Y],ft.pressed[Jt.LB]&&(t.next=-1),ft.pressed[Jt.RB]&&(t.next=1),t.melee=t.melee||ft.pressed[Jt.R3],t.sprintBtn=t.sprintBtn||ft.pressed[Jt.L3],t.scope=t.scope||ft.pressed[Jt.UP],ft.pressed[Jt.RIGHT]&&(t.next=1),ft.pressed[Jt.LEFT]&&(t.next=-1));let e=Vt.keys,n=Vt.pressed,s=(e.has("KeyD")?1:0)-(e.has("KeyA")?1:0),r=(e.has("KeyW")?1:0)-(e.has("KeyS")?1:0);if(s||r){let a=Math.hypot(s,r);t.mx+=s/a,t.my+=r/a}let o=Math.hypot(t.mx,t.my);if(o>1&&(t.mx/=o,t.my/=o),Vt.mdx||Vt.mdy){let a=this.ads>.5?.045:.07;this.yaw-=Vt.mdx*a*tn,this.pitch-=Vt.mdy*a*tn}t.fire=t.fire||Vt.mb[0],t.ads=t.ads||Vt.mb[2],t.jump=t.jump||n.has("Space"),t.crouchP=t.crouchP||n.has("KeyC")||n.has("ControlLeft"),t.crouchH=t.crouchH||e.has("KeyC"),t.reload=t.reload||n.has("KeyR"),t.swapLast=t.swapLast||n.has("KeyX"),n.has("KeyQ")&&(t.next=-1),n.has("KeyE")&&(t.next=1),t.melee=t.melee||n.has("KeyF"),t.sprintBtn=t.sprintBtn||n.has("ShiftLeft"),t.scope=t.scope||n.has("KeyZ");for(let a=1;a<=5;a++)n.has("Digit"+a)&&(t.num=a-1);return Vt.wheel&&(t.next=Vt.wheel>0?1:-1),t}findAssistTarget(t,e){let n=(this.ads>.5?7.5:5.5)*tn,s=null,r=n;for(let o of this.enemies.list){if(!o.alive)continue;let a=o.y+1.2*(1-o.crouch*.28),l=o.x-t.x,c=a-t.y,h=o.z-t.z,d=Math.hypot(l,c,h);if(d>55||d<1)continue;let u=Math.acos(ni((l*e.x+c*e.y+h*e.z)/d,-1,1));if(u<r){let p=new D(l/d,c/d,h/d);if(this.world.raycast(t,p,d)<d-.6)continue;s={e:o,dist:d,angle:u},r=u}}return s}update(t,e){this.sinceShot+=t,this.sinceHurt+=t,this.meleeCd=Math.max(0,this.meleeCd-t),this.meleeT=Math.max(0,this.meleeT-t),this.shakeT=Math.max(0,this.shakeT-t),this.rollKick*=Math.pow(.002,t),this.hitstopT=Math.max(0,this.hitstopT-t),this.swapT=Math.max(0,this.swapT-t),this.alive||(e={mx:0,my:0,rx:0,ry:0,lookMag:0,rAtOuter:!1,fire:!1,ads:!1,jump:!1,crouchP:!1,crouchH:!1,reload:!1,swapLast:!1,next:0,melee:!1,sprintBtn:!1,scope:!1,num:-1});let n=new D(this.pos.x,this.pos.y+this.eye,this.pos.z),s=new D(-Math.sin(this.yaw)*Math.cos(this.pitch),Math.sin(this.pitch),-Math.cos(this.yaw)*Math.cos(this.pitch));this.nearPickup=this.alive?this.world.findNearPickup(n,s):null,e.swapLast&&this.switchTo(this.lastWeapon),e.next&&this.switchTo((this.weapon+e.next+Ue.length)%Ue.length),e.num>=0&&this.switchTo(e.num),e.scope&&(this.scope=(this.scope+1)%Tn.length,se.ui(),this.ev.onScope&&this.ev.onScope(Tn[this.scope])),e.reload&&(this.nearPickup?this.equipAttachment(this.nearPickup):this.startReload()),e.melee&&this.meleeCd<=0&&this.melee();let r=e.ads&&this.swapT<=.1;if(this.ads+=((r?1:0)-this.ads)*Math.min(1,t*12*vh[this.attach.stock]),this.ads<.003&&(this.ads=0),this.weapon===4&&r&&!this.reloading?this.choke=Math.min(1,this.choke+t/Ue[4].choke):this.choke=Math.max(0,this.choke-t*3),this.enemies.setThreatHighlight(!!(Tn[this.scope].threat&&this.ads>.35&&this.alive)),this.alive){ft.connected&&(this.stats.padName||(this.stats.padName=(ft.id||"").replace(/\s*\(XInput\s+STANDARD\s+GAMEPAD\)/i," \xB7 XInput").replace(/\s*\(STANDARD\s+GAMEPAD.*?\)/i,"").trim().slice(0,34)||"XInput \u6807\u51C6\u624B\u67C4"),(ft.lmag>.15||ft.rmag>.15||ft.down[Jt.RT]||ft.down[Jt.LT]||ft.anyPressed)&&(this.stats.padActiveT+=t));let g=Math.hypot(Vt.mdx||0,Vt.mdy||0);g>0&&(this.stats.mouseAimPx+=g);let x=Vt.keys;(x.has("KeyW")||x.has("KeyA")||x.has("KeyS")||x.has("KeyD")||x.has("Space")||x.has("ShiftLeft")||x.has("KeyC")||x.has("KeyR")||x.has("KeyF"))&&(this.stats.kbMoveT+=t)}let o=os();e.rAtOuter?this.outerHoldT+=t:this.outerHoldT=0;let a=0,l=0,c=ft.connected&&e.lookMag>0;if(c){let g=e.lookMag,m=dh(g,o.curveType,o.alcCurve)/g,f=(e.rx||0)*m,b=(e.ry||0)*m,M=this.ads,_=1+(Tn[this.scope].mul-1)*M*.35,I=o.yaw+(o.adsYaw-o.yaw)*M,A=o.pitch+(o.adsPitch-o.pitch)*M,R=o.extraYaw+(o.adsExtraYaw-o.extraYaw)*M,P=o.extraPitch+(o.adsExtraPitch-o.extraPitch)*M,S=o.rampDelay+(o.adsRampDelay-o.rampDelay)*M,v=o.rampTime+(o.adsRampTime-o.rampTime)*M,C=0;e.rAtOuter&&this.outerHoldT>=S&&(C=v>0?ni((this.outerHoldT-S)/v,0,1):1);let O=(e.rx||0)/g,k=(e.ry||0)/g;a=(-f*I-O*R*C)*_,l=(-b*A-k*P*C)*(st.invertY?-1:1)*_}if(this.assistOn=ft.connected&&this.device==="pad"&&st.assist!=="off"&&this.alive,this.assistTarget=null,this.slowZone=!1,this.assistOn){let g=this.findAssistTarget(n,s);if(this.assistTarget=g,g){let x=st.assist==="console"?.6:.4,m=(this.ads>.5?7.5:5.5)*tn,f=1-ni(g.angle/m,0,1),b=1-(st.assist==="console"?.42:.32)*Math.min(1,f*1.6);if(c&&(a*=b,l*=b,this.slowZone=!0),ft.lmag>.15||c){let M=g.e,_=M.vx-this.vel.x,I=-this.vel.z,A=(M.jumpV||0)-this.vel.y,R=Math.cos(this.yaw),P=-Math.sin(this.yaw),v=-(_*R+I*P)/g.dist,C=A/g.dist,O=ft.lmag>.15?1:.7;this.pendYaw+=v*x*O*t,this.pendPitch+=C*x*.3*O*t}}}this.yaw+=a*tn*t,this.pitch+=l*tn*t,this._yawRateDeg=Math.abs(a),this.updateMovement(t,e),this.updateWeapon(t,e);let h=Math.min(1,t*26);this.yaw+=this.pendYaw*h,this.pendYaw-=this.pendYaw*h,this.pitch+=this.pendPitch*h,this.pendPitch-=this.pendPitch*h,this.pitch=ni(this.pitch,-85*tn,85*tn),this.alive&&this.sinceHurt>5&&this.shield<this.shieldRegenCap&&(this.shield=Math.min(this.shieldRegenCap,this.shield+12*t)),this.camPos.set(this.pos.x,this.pos.y+this.eye,this.pos.z);let d=this.shakeT>0?this.shakeMag*(this.shakeT/.22):0,u=d?(Math.random()-.5)*d:0,p=d?(Math.random()-.5)*d:0;this.camQuat.setFromEuler(new an(ni(this.pitch+u,-85*tn,85*tn),this.yaw+p,this.rollKick,"YXZ"))}switchTo(t){t===this.weapon||t<0||t>=Ue.length||(this.lastWeapon=this.weapon,this.weapon=t,this.reloading=!1,this.tacticalReload=!1,this.swapT=.35*xh[this.attach.stock],this.fireCd=Math.max(0,this.fireCd),this.shotIdx=0,this.choke=0,this.gun.setWeapon(t),se.swap(),this.ev.onSwitch&&this.ev.onSwitch(Ue[t]))}startReload(){let t=this.def,e=this.ammo[this.weapon],n=this.getMag();if(this.reloading||e>=n||this.swapT>0||!this.alive)return;let s=e>0,r=Math.max(.55,t.reload-(s?.6:0));this.tacticalReload=s,this.reloading=!0,this.reloadT=0,this.reloadTotal=Math.max(.55,r*_h[this.attach.stock]),se.reload(s)}melee(){this.meleeCd=.7,this.meleeT=.5,this.meleeKind=this.grounded?st.meleeStyle||"blade":"kick";let t=-Math.sin(this.yaw),e=-Math.cos(this.yaw),n=null,s=4.4;for(let u of this.enemies.list){if(!u.alive)continue;let p=u.x-this.pos.x,g=u.z-this.pos.z,x=Math.hypot(p,g);x<s&&(p*t+g*e)/(x||1)>.62&&(s=x,n=u)}let r=t,o=e;if(n){let u=n.x-this.pos.x,p=n.z-this.pos.z,g=Math.hypot(u,p)||1;r=u/g,o=p/g;let x=g>1.8?11.5:4.2;this.vel.x=r*x,this.vel.z=o*x}else this.vel.x+=t*7.5,this.vel.z+=e*7.5;this.rollKick=(Math.random()<.5?-1:1)*.05;let a=this.meleeKind==="blade"?16742938:this.meleeKind==="neon"?3718648:16751164,l=this.camPos.clone().add(new D(0,0,-1.35).applyQuaternion(this.camQuat));this.fx.slashArc(l,this.camQuat,a);let c=null,h=3.6;for(let u of this.enemies.list){if(!u.alive)continue;let p=u.x-this.pos.x,g=u.z-this.pos.z,x=Math.hypot(p,g);x<h&&(p*r+g*o)/(x||1)>.55&&(h=x,c=u)}let d=!1;if(c){d=!0;let u=new D(c.x,c.y+1.25,c.z);this.registerHit(c,"body",30,u,!1,!0),this.enemies.knockback(c,r,o,10.5,4.2),this.fx.shockwave(u,a,1.9,.38),this.fx.burst(u,a,20,6.5,1.35,.55),this.fx.burst(u,16777215,10,4.8,1.1,.45),this.shakeT=.22,this.shakeMag=.045,this.rollKick=(Math.random()<.5?-1:1)*.09,this.hitstopT=.035,se.meleeHit(this.meleeKind),ft.rumble(1,.9,190)}else se.meleeSwing(this.meleeKind),ft.rumble(.22,.45,90);this.gun&&this.gun.triggerMelee(this.meleeKind,d),this.ev.onMelee&&this.ev.onMelee({kind:this.meleeKind,hit:d,color:a})}updateMovement(t,e){let n=this.world,s=this.grounded,r=Math.hypot(this.vel.x,this.vel.z),o=-Math.sin(this.yaw),a=-Math.cos(this.yaw),l=Math.cos(this.yaw),c=-Math.sin(this.yaw),h=o*e.my+l*e.mx,d=a*e.my+c*e.mx,u=Math.min(1,Math.hypot(h,d));if(u>0){let _=Math.hypot(h,d);h/=_,d/=_}e.sprintBtn&&(this.sprintLatch=!this.sprintLatch),u<.2&&(this.sprintLatch=!1);let p=(st.autoSprint?u>.85:this.sprintLatch)&&e.my>.3;if((e.fire||this.ads>.4)&&(this.sprintOff=.35),this.sprintOff=Math.max(0,this.sprintOff-t),this.sprinting=p&&this.sprintOff<=0&&!this.reloading&&!this.sliding&&this.alive,e.crouchP&&this.alive)if(this.grounded&&r>5.5&&!this.sliding&&(this.sprinting||this.moveSpeed>6)){this.sliding=!0,this.slideT=0;let _=Math.max(r,9.5),I=_/(r||1);this.vel.x*=I,this.vel.z*=I,se.slide(),ft.rumble(.2,.3,250)}else this.sliding&&this.slideT>.25?this.sliding=!1:!this.sliding&&st.crouchMode!=="hold"&&(this.crouchLatch=!this.crouchLatch);if(e.crouchH||(this._crouchReleaseWait=!1),this.crouching=(st.crouchMode==="hold"?e.crouchH&&!this._crouchReleaseWait:this.crouchLatch)&&!this.sliding,this.sliding){this.slideT+=t;let _=Math.hypot(this.vel.x,this.vel.z);if(_>.1){let I=this.vel.x/_,A=this.vel.z/_,R=n.groundAt(this.pos.x,this.pos.z,this.pos.y+.5),P=n.groundAt(this.pos.x+I*.8,this.pos.z+A*.8,this.pos.y+.5),S=(R-P)/.8,v=ni(_+(S>.05?S*38*t:-3.2*t),0,22);I+=l*e.mx*t*1.6,A+=c*e.mx*t*1.6;let C=Math.hypot(I,A)||1;this.vel.x=I/C*v,this.vel.z=A/C*v}Math.hypot(this.vel.x,this.vel.z)<3.2&&(this.sliding=!1)}let g=this.sprinting?7.6:this.crouching?3:5.4;if(this.ads>.3&&(g*=.72),!this.sliding){let _=h*g*u,I=d*g*u,A=_-this.vel.x,R=I-this.vel.z,P=Math.hypot(A,R),S=this.grounded?42:9;if(P>0){let v=Math.min(P,S*t)/P;A*=v,R*=v}if(this.grounded)this.vel.x+=A,this.vel.z+=R;else{let v=Math.hypot(this.vel.x,this.vel.z);this.vel.x+=A*.5,this.vel.z+=R*.5;let C=Math.hypot(this.vel.x,this.vel.z),O=Math.max(v,g);C>O&&(this.vel.x*=O/C,this.vel.z*=O/C)}}e.jump&&this.grounded&&this.alive&&(this.crouching&&!this.sliding?(this.crouchLatch=!1,this.crouching=!1,st.crouchMode==="hold"&&(this._crouchReleaseWait=!0)):(this.vel.y=7.4,this.grounded=!1,this.sliding&&(this.sliding=!1,this.vel.x*=1.1,this.vel.z*=1.1),se.jump())),this.vel.y-=18*t;let x=this.pos.y;this.pos.x+=this.vel.x*t,this.pos.z+=this.vel.z*t;let m=this.pos.x,f=this.pos.z;if(n.collide(this.pos,this.radius,this.eye+.1)){let _=this.pos.x-m,I=this.pos.z-f,A=Math.hypot(_,I);if(A>1e-6){let R=_/A,P=I/A,S=this.vel.x*R+this.vel.z*P;S<0&&(this.vel.x-=R*S,this.vel.z-=P*S)}}for(let _ of this.enemies.list){if(!_.alive||Math.abs(this.pos.y-_.y)>1.7)continue;let I=this.pos.x-_.x,A=this.pos.z-_.z,R=Math.hypot(I,A),P=.85;if(R<P){let S=R>1e-4?I/R:0,v=R>1e-4?A/R:1;this.pos.x=_.x+S*P,this.pos.z=_.z+v*P;let C=this.vel.x*S+this.vel.z*v;C<0&&(this.vel.x-=S*C,this.vel.z-=v*C)}}this.pos.y+=this.vel.y*t;let b=n.groundAt(this.pos.x,this.pos.z,x);if(this.vel.y<=0&&this.pos.y<=b+(s?.55:0)?(this.pos.y=b,this.vel.y=0,this.grounded=!0,s||(se.land(),ft.rumble(.35,.1,90))):this.grounded=!1,this.alive&&this.pos.y<=.65&&this.vel.y<=1.5){for(let _ of n.pads)if(_.cd<=0&&Math.hypot(this.pos.x-_.x,this.pos.z-_.z)<_.r){_.cd=.55;let I,A,R,P;r>1?(I=this.vel.x/r,A=this.vel.z/r,R=this.sliding?Math.max(_.boost*1.3,r*1.25):Math.max(_.boost,r*1.15),P=this.sliding?_.up*.8:_.up):u>.15?(I=h,A=d,R=_.boost,P=_.up):(I=o,A=a,R=4,P=_.up+1.5),this.vel.set(I*R,P,A*R),this.grounded=!1,this.sliding=!1,se.pad(),ft.rumble(.8,.5,200);break}}this.pos.y<-20&&(this.pos.set(0,0,0),this.vel.set(0,0,0));let M=this.sliding||this.crouching?1.05:1.65;this.eye+=(M-this.eye)*Math.min(1,t*14),this.moveSpeed=Math.hypot(this.vel.x,this.vel.z)}updateWeapon(t,e){let n=this.def,s=!1;if(this.reloading&&(this.reloadT+=t,this.reloadT>=this.reloadTotal&&(this.reloading=!1,this.tacticalReload=!1,this.ammo[this.weapon]=this.getMag(),this.magId++,this.fireCd=Math.max(0,this.fireCd),s=!0)),this.attach.mag>=4)for(let h=0;h<Ue.length;h++){if(h===this.weapon){this.goldReloadT[h]=0;continue}this.ammo[h]<this.getMag(h)?(this.goldReloadT[h]+=t,this.goldReloadT[h]>=2.4&&(this.ammo[h]=this.getMag(h),this.goldReloadT[h]=0)):this.goldReloadT[h]=0}let r=e.fire&&this.alive;r&&!this.trigPrev&&(this.semiBuf=.15),this.semiBuf=Math.max(0,this.semiBuf-t),this.trigPrev=r;let o=!this.reloading&&this.swapT<=0&&this.alive,a=n.auto?r:this.semiBuf>0;o&&a&&!s?this.fireCd=Math.max(this.fireCd-t,-t):this.fireCd=Math.max(0,this.fireCd-t),this.sinceShot>.32&&(this.shotIdx=0);let l=60/n.rpm,c=0;for(;!this.reloading&&this.swapT<=0&&this.alive&&this.fireCd<=0&&c++<6&&(n.auto?r:this.semiBuf>0);){if(this.ammo[this.weapon]<=0){this._emptyPlayed||(se.empty(),this._emptyPlayed=!0),this.semiBuf=0,this.startReload();break}this._emptyPlayed=!1,this.shoot(n),this.fireCd+=l,n.auto||(this.semiBuf=0)}r||(this._emptyPlayed=!1)}shoot(t){this.ammo[this.weapon]--,this.sinceShot=0,this.stats.shots++,Vt.mb[0]&&!ft.down[Jt.RT]?this.stats.kbShots++:ft.connected&&(ft.down[Jt.RT]||this.device==="pad")?this.stats.padShots++:this.stats.kbShots++;let e=new D(0,0,-1).applyQuaternion(this.camQuat),n=new D(1,0,0).applyQuaternion(this.camQuat),s=new D(0,1,0).applyQuaternion(this.camQuat),r=this.camPos,o=1+Math.min(1.2,this.moveSpeed/7)*(this.grounded?.5:1.2),a=gh[this.attach.muzzle],l=(this.ads>.5?t.adsSpread*(1+this.moveSpeed*.02):t.hipSpread*o*a)*tn;t.id==="g9"&&(l*=1-.92*this.choke);let c=!1,h=r.clone().addScaledVector(e,.7).addScaledVector(n,.15*(1-this.ads)).addScaledVector(s,-.12*(1-this.ads));for(let f=0;f<t.pellets;f++){let b=0,M=0;if(t.pellets>1){if(f>0){let C=(f-1)*Math.PI/4+(Math.random()-.5)*.3,O=l*(.65+Math.random()*.35);b=Math.cos(C)*O,M=Math.sin(C)*O}}else{let C=Math.random()*Math.PI*2,O=l*Math.sqrt(Math.random());b=Math.cos(C)*O,M=Math.sin(C)*O}let _=e.clone().addScaledVector(n,Math.tan(b)).addScaledVector(s,Math.tan(M)).normalize(),I=this.world.raycast(r,_,t.range),A=this.world.rayStartSign(r,_,I),R=this.world.rayPickups(r,_,I),P=this.enemies.raycast(r,_,I),S=this.world.rayFlips(r,_,I),v=I;if(A&&(!P||A.dist<P.dist)&&(!R||A.dist<R.dist))v=A.dist,this.world.triggerStartSign(),se.startGong(),this.fx.burst(A.point,16747069,16,6,1.3,.6),c=!0,this.ev.onStartCampaign&&f===0&&this.ev.onStartCampaign();else if(R&&(!P||R.dist<P.dist)&&(!S||R.dist<S.dist)){v=R.dist;let C=r.clone().addScaledVector(_,v);this.fx.burst(C,cs[R.pickup.tier||4].hex,10,4,1.1,.45),f===0&&this.equipAttachment(R.pickup),c=!0}else if(S&&(!P||S.dist<P.dist))v=S.dist,S.flip.target=1,S.flip.t=0,se.flip(),c=!0,this.fx.burst(r.clone().addScaledVector(_,v),16755251,6,3,1,.4);else if(P){v=P.dist;let C=r.clone().addScaledVector(_,v),O=P.part==="head"?t.head:t.dmg;t.id==="g9"&&(O*=1-ni((v-12)/40,0,.5)),this.registerHit(P.enemy,P.part,O,C,P.part==="head",!1)&&(c=!0)}else v<t.range&&this.fx.burst(r.clone().addScaledVector(_,v),13616816,3,2,.8,.3);f<3&&this.fx.tracer(h,r.clone().addScaledVector(_,Math.min(v,120)))}let d=t.recoil[this.shotIdx%t.recoil.length];this.shotIdx++;let u=mh[this.attach.muzzle],p=d[0]*u,g=d[1]*u;this.ads>.5&&(p*=.85,g*=.85);let x=this._yawRateDeg||0;x>35&&(p*=1-.75*ni((x-35)/45,0,1)),this.pendYaw-=p*tn,this.pendPitch+=g*tn,this.gun.fire(),se.shoot(t.kind);let m=t.kind==="shotgun"?1:t.kind==="pistol"?.75:t.kind==="smg"?.3:.45;ft.rumble(m,t.kind==="smg"?.5:.3,t.kind==="shotgun"?160:70),this.ev.onShoot&&this.ev.onShoot(t),c&&this.stats.hits++,this.ammo[this.weapon]<=0&&this.startReload()}registerHit(t,e,n,s,r,o){t.firstMag===void 0?t.firstMag=this.magId:t.firstMag!==this.magId&&(t.multi=!0);let a=this.enemies.damage(t,e,n);if(!a)return null;if(this.stats.damage+=a.dealt,r&&this.stats.heads++,se.hit(r),a.shieldBroken?(se.shieldBreak(),ft.rumble(1,.8,140),this.fx.burst(s,16777215,14,5,1.4,.7),this.fx.burst(s,10473727,10,4,1.2,.7)):this.fx.burst(s,r?16769354:16777215,4,3,.8,.3),a.killed){this.stats.kills++;let l=performance.now()/1e3;this.streak=l-this.lastKillT<4.5?this.streak+1:1,this.lastKillT=l,se.kill(this.streak),ft.rumble(.75,.75,140),t.armor>=3&&!t.multi&&!o&&this.stats.oneClips++}return this.ev.onHit&&this.ev.onHit({enemy:t,dealt:a.dealt,head:r,broke:a.shieldBroken,killed:a.killed,point:s,armor:t.armor,isMelee:o,streak:this.streak,pose:t.pose}),a}};function vl(i,t){let e=i.getContext("2d"),n=i.width,s=i.height;e.clearRect(0,0,n,s);let r=Math.min(s*.4,n*.17),o=[[n*.2,s*.5,ft.rawLx,ft.rawLy,"\u5DE6"],[n*.62,s*.5,ft.rawRx,ft.rawRy,"\u53F3"]];e.lineWidth=1.5,e.font='11px "Microsoft YaHei", sans-serif',e.textAlign="center",o.forEach((l,c)=>{let[h,d,u,p,g]=l;e.strokeStyle="#c3c8cf",e.beginPath(),e.arc(h,d,r,0,Math.PI*2),e.stroke();let x=os(),m=c===0?x.dzMove:x.dzLook;e.strokeStyle="#F55B00",e.setLineDash([3,3]),e.beginPath(),e.arc(h,d,r*m,0,Math.PI*2),e.stroke(),e.setLineDash([]),e.strokeStyle="#e3e6ea",e.beginPath(),e.moveTo(h-r,d),e.lineTo(h+r,d),e.moveTo(h,d-r),e.lineTo(h,d+r),e.stroke();let f=Math.hypot(u,p);e.fillStyle=f>m?"#F55B00":"#8a919b",e.beginPath(),e.arc(h+u*r,d+p*r,5,0,Math.PI*2),e.fill(),e.fillStyle="#5b6470",e.fillText(g+"\u6447\u6746 "+f.toFixed(2),h,d+r+14)}),[[n*.84,ft.lt,"LT"],[n*.93,ft.rt,"RT"]].forEach(([l,c,h])=>{e.fillStyle="#e3e6ea",e.fillRect(l-8,10,16,s-36),e.fillStyle=c>.15?"#F55B00":"#9aa1ab";let d=(s-36)*c;e.fillRect(l-8,10+(s-36)-d,16,d),e.fillStyle="#5b6470",e.fillText(h,l,s-8)}),e.fillStyle=t?"#1f9d55":"#c3c8cf",e.beginPath(),e.arc(n*.08,14,5,0,Math.PI*2),e.fill(),e.fillStyle="#5b6470",e.textAlign="left",e.fillText("\u8F85\u52A9",n*.08+9,18),ft.connected||(e.fillStyle="rgba(255,255,255,0.8)",e.fillRect(0,0,n,s),e.fillStyle="#5b6470",e.textAlign="center",e.font='14px "Microsoft YaHei"',e.fillText("\u672A\u68C0\u6D4B\u5230\u624B\u67C4\uFF0C\u6309\u4EFB\u610F\u952E\u5524\u9192",n/2,s/2))}var $r=class{constructor(t){this.cv=t,this.ctx=t.getContext("2d"),this.hit=0,this.hitType="body",this.pulse=0,this.breakT=0,this.killT=0,this.meleeT=0,this.meleeHit=!1,this.meleeKind="blade",this.meleeColor="#ff7a1a",this.hurtT=0,this.hurtFrom=null,this.resize()}resize(){let t=Math.min(window.devicePixelRatio||1,2);this.cv.width=innerWidth*t,this.cv.height=innerHeight*t,this.d=t}onHurt(t){t&&(this.hurtT=.65,this.hurtFrom=t.clone())}onMelee(t){this.meleeT=.38,this.meleeHit=!!(t&&t.hit),this.meleeKind=t&&t.kind||"blade",this.meleeColor=this.meleeKind==="blade"?"#ff7a1a":this.meleeKind==="neon"?"#38bdf8":"#ff9a3c"}onHit(t){t.killed?this.killT=.48:t.broke&&(this.breakT=.4),this.hit=.18,this.hitType=t.head?"head":"body"}draw(t,e,n,s){let r=this.ctx,o=this.cv.width,a=this.cv.height,l=this.d;if(r.clearRect(0,0,o,a),this.hit=Math.max(0,this.hit-t),this.breakT=Math.max(0,this.breakT-t),this.killT=Math.max(0,this.killT-t),this.meleeT=Math.max(0,this.meleeT-t),this.hurtT=Math.max(0,this.hurtT-t),!n)return;let c=o/2,h=a/2,d=e.ads;if(!(d>.6&&s.optic==="dot")&&!(d>.6&&s.optic==="iron")){let u=(6+e.moveSpeed*.9+s.hipSpread*3*(1-d)+(e.sinceShot<.1?6:0))*l*(1-d*.7),p=9*l;r.strokeStyle=e.assistTarget?"#ffb27a":"#ffffff",r.lineWidth=2.4*l,r.shadowColor="rgba(0,0,0,0.6)",r.shadowBlur=2*l,r.beginPath(),r.moveTo(c-u-p,h),r.lineTo(c-u,h),r.moveTo(c+u,h),r.lineTo(c+u+p,h),r.moveTo(c,h+u),r.lineTo(c,h+u+p),s.id!=="v8"&&(r.moveTo(c,h-u-p),r.lineTo(c,h-u)),r.stroke(),r.fillStyle="#fff",r.beginPath(),r.arc(c,h,1.6*l,0,Math.PI*2),r.fill(),r.shadowBlur=0}if(d>.65&&e.scope===1)r.strokeStyle="#ff3b30",r.lineWidth=3*l,r.beginPath(),r.moveTo(c-16*l,h+14*l),r.lineTo(c,h-2*l),r.lineTo(c+16*l,h+14*l),r.stroke(),r.fillStyle="#ff3b30",r.beginPath(),r.arc(c,h-2*l,2*l,0,Math.PI*2),r.fill();else if(d>.65&&e.scope===2)r.strokeStyle="#38bdf8",r.lineWidth=2.4*l,r.beginPath(),r.moveTo(c-14*l,h+12*l),r.lineTo(c,h-2*l),r.lineTo(c+14*l,h+12*l),r.moveTo(c-32*l,h),r.lineTo(c-10*l,h),r.moveTo(c+10*l,h),r.lineTo(c+32*l,h),r.moveTo(c,h+14*l),r.lineTo(c,h+44*l),r.moveTo(c-8*l,h+24*l),r.lineTo(c+8*l,h+24*l),r.moveTo(c-5*l,h+36*l),r.lineTo(c+5*l,h+36*l),r.stroke();else if(d>.65&&e.scope===3){r.strokeStyle="rgba(255, 59, 48, 0.85)",r.lineWidth=2.6*l;let u=64*l,p=46*l,g=14*l;r.beginPath();for(let x of[-1,1])for(let m of[-1,1])r.moveTo(c+x*u,h+m*(p-g)),r.lineTo(c+x*u,h+m*p),r.lineTo(c+x*(u-g),h+m*p);r.stroke(),r.fillStyle="#ff3b30",r.beginPath(),r.arc(c,h,2.5*l,0,Math.PI*2),r.fill()}if(s.id==="g9"){let u=e.choke,p=(90-70*u)*l;r.strokeStyle=u>=1?"#ffd23a":"rgba(255,255,255,0.85)",r.lineWidth=3*l;let g=16*l;for(let x of[-1,1])for(let m of[-1,1])r.beginPath(),r.moveTo(c+x*p,h+m*(p-g)),r.lineTo(c+x*p,h+m*p),r.lineTo(c+x*(p-g),h+m*p),r.stroke()}if(this.hit>0){let u=(12+(.18-this.hit)*40)*l,p=9*l;r.strokeStyle=this.hitType==="head"?"#ffd23a":"#ffffff",r.lineWidth=3*l,r.beginPath();for(let[g,x]of[[-1,-1],[1,-1],[-1,1],[1,1]])r.moveTo(c+g*u,h+x*u),r.lineTo(c+g*(u+p),h+x*(u+p));r.stroke()}if(this.breakT>0){let u=(22+(.4-this.breakT)*70)*l;r.strokeStyle=`rgba(110,190,255,${this.breakT/.4})`,r.lineWidth=4*l,r.beginPath(),r.arc(c,h,u,0,Math.PI*2),r.stroke()}if(this.killT>0){let u=this.killT/.48,p=1-u,g=(14+p*18)*l,x=15*l;r.save(),r.strokeStyle=`rgba(255,210,70,${u*.85})`,r.lineWidth=3.5*l,r.beginPath(),r.arc(c,h,(22+p*58)*l,0,Math.PI*2),r.stroke(),r.strokeStyle=`rgba(255,55,40,${u})`,r.lineWidth=4.5*l,r.beginPath();for(let[m,f]of[[-1,-1],[1,-1],[-1,1],[1,1]])r.moveTo(c+m*g,h+f*g),r.lineTo(c+m*(g+x),h+f*(g+x));r.stroke(),r.strokeStyle=`rgba(255,255,255,${u})`,r.lineWidth=2*l,r.stroke(),r.restore()}if(this.hurtT>0&&this.hurtFrom){let u=this.hurtFrom.x-e.pos.x,p=this.hurtFrom.z-e.pos.z,x=Math.atan2(-u,-p)-e.yaw;for(;x>Math.PI;)x-=Math.PI*2;for(;x<-Math.PI;)x+=Math.PI*2;let m=-Math.PI/2-x;r.save(),r.strokeStyle=`rgba(255,45,45,${this.hurtT/.65*.88})`,r.lineWidth=8*l,r.lineCap="round",r.beginPath(),r.arc(c,h,108*l,m-.36,m+.36),r.stroke(),r.restore()}if(this.meleeT>0){let u=this.meleeT/.38,p=1-u;r.save(),r.strokeStyle=`rgba(255,255,255,${u*.48})`,r.lineWidth=2.2*l;for(let g=0;g<14;g++){let x=g/14*Math.PI*2+.2,m=Math.min(o,a)*(.38-p*.05),f=Math.max(o,a)*.65;r.beginPath(),r.moveTo(c+Math.cos(x)*m,h+Math.sin(x)*m),r.lineTo(c+Math.cos(x)*f,h+Math.sin(x)*f),r.stroke()}if(r.globalAlpha=Math.min(1,u*1.4),r.shadowColor=this.meleeColor,r.shadowBlur=18*l,r.strokeStyle=this.meleeColor,r.lineWidth=(this.meleeHit?12:8)*l*u,r.lineCap="round",r.beginPath(),this.meleeKind==="kick"||this.meleeKind==="fist"?r.arc(c,h,(48+p*95)*l,0,Math.PI*2):(r.moveTo(c+185*l,h-115*l),r.quadraticCurveTo(c-25*l,h+45*l,c-210*l,h+125*l)),r.stroke(),r.strokeStyle="#ffffff",r.lineWidth=3*l*u,r.stroke(),this.meleeHit){let g=(24+p*78)*l;r.strokeStyle="#ffffff",r.lineWidth=3.5*l*u,r.beginPath(),r.arc(c,h,g,0,Math.PI*2),r.stroke();for(let x=0;x<8;x++){let m=x/8*Math.PI*2;r.beginPath(),r.moveTo(c+Math.cos(m)*(12*l),h+Math.sin(m)*(12*l)),r.lineTo(c+Math.cos(m)*(36+p*45)*l,h+Math.sin(m)*(36+p*45)*l),r.stroke()}}r.restore()}}},Kr=class{constructor(t){this.layer=t,this.items=[],this.stacks=new Map,this.v=new D}add(t,e){let n=st.stackDamage,s="dmg"+(t.head?" head":"")+(t.armor>=2?" s"+t.armor:""),r=Math.round(t.dealt);if(n){let l=this.stacks.get(t.enemy);if(l&&l.t>0){l.total+=r,l.t=1.1,l.el.textContent=l.total,l.el.className=s,l.el.style.transform="translate(-50%,-50%) scale(1.25)",l.point.copy(t.point),l.age=0;return}}let o=document.createElement("div");o.className=s,o.textContent=r,this.layer.appendChild(o);let a={el:o,point:t.point.clone(),t:1.1,age:0,total:r,enemy:t.enemy};this.items.push(a),n&&this.stacks.set(t.enemy,a)}update(t,e){for(let n=this.items.length-1;n>=0;n--){let s=this.items[n];if(s.t-=t,s.age+=t,s.t<=0){s.el.remove(),this.items.splice(n,1),this.stacks.get(s.enemy)===s&&this.stacks.delete(s.enemy);continue}if(this.v.copy(s.point),this.v.y+=s.age*.6+.2,this.v.project(e),this.v.z>1){s.el.style.display="none";continue}s.el.style.display="block",s.el.style.left=(this.v.x*.5+.5)*innerWidth+26+"px",s.el.style.top=(-this.v.y*.5+.5)*innerHeight+"px",s.el.style.opacity=Math.min(1,s.t/.4),s.age>.08&&(s.el.style.transform="translate(-50%,-50%) scale(1)")}}clear(){this.items.forEach(t=>t.el.remove()),this.items=[],this.stacks.clear()}},Jr=class{constructor(t){this.el=t,this.items=[],this.focus=0,this.stickRepeat=0,this.stickHeld=!1,this.dpadRepeat=0,this.dpadCool=0,this.onBack=null}setItems(t){this.items=t,this.focus=this.items.findIndex(e=>e.type!=="sep"),this.dpadRepeat=.25,this.stickRepeat=.25,this.dpadCool=0,this.render()}_val(t){if(t.type==="choice"){let e=t.options.find(n=>n.v===t.get());return e?e.t:""}return t.type==="slider"?t.fmt?t.fmt(t.get()):String(t.get()):t.type==="toggle"?t.get()?"\u5F00":"\u5173":""}render(){this.el.innerHTML="",this.items.forEach((e,n)=>{let s=document.createElement("div");s.className="mi "+(e.type==="action"?"action ":"")+(e.type==="sep"?"sep ":"")+(n===this.focus?"focus":""),e.type==="sep"?s.textContent=e.label:e.type==="action"?s.innerHTML=`<span>${e.label}</span>`:s.innerHTML=`<span>${e.label}</span><span class="v">${n===this.focus?"\u25C0 ":""}${this._val(e)}${n===this.focus?" \u25B6":""}</span>`,s.onclick=()=>{e.type!=="sep"&&(this.focus=n,e.type==="action"?this.activate():this.adjust(1),this.render())},this.el.appendChild(s)});let t=this.el.querySelector(".focus");t&&t.scrollIntoView({block:"nearest"})}move(t){let e=this.focus;do e=(e+t+this.items.length)%this.items.length;while(this.items[e].type==="sep");this.focus=e,se.ui(),this.render()}adjust(t){let e=this.items[this.focus];if(e.type==="choice"){let s=(e.options.findIndex(r=>r.v===e.get())+t+e.options.length)%e.options.length;e.set(e.options[s].v),se.ui()}else if(e.type==="slider"){let n=Math.max(e.min,Math.min(e.max,+(e.get()+t*e.step).toFixed(3)));e.set(n),se.ui()}else e.type==="toggle"?(e.set(!e.get()),se.ui()):e.type;this.render()}activate(){let t=this.items[this.focus];t.type==="action"?(se.uiOk(),t.run()):(t.type==="toggle"||t.type==="choice")&&this.adjust(1)}update(t){let e=Vt.pressed;this.dpadCool=Math.max(0,this.dpadCool-t);let n=0,s=0;(ft.pressed[Jt.UP]||e.has("ArrowUp"))&&(n=-1),(ft.pressed[Jt.DOWN]||e.has("ArrowDown"))&&(n=1),e.has("ArrowLeft")&&(s=-1),e.has("ArrowRight")&&(s=1),!s&&this.dpadCool<=0&&(ft.pressed[Jt.LEFT]?s=-1:ft.pressed[Jt.RIGHT]&&(s=1),s&&(this.dpadCool=.06,this.dpadRepeat=.42));let r=this.items[this.focus],o=(ft.down[Jt.LEFT]?-1:0)+(ft.down[Jt.RIGHT]?1:0);o?r&&r.type==="slider"&&!s&&(this.dpadRepeat-=t,this.dpadRepeat<=0&&(s=o,this.dpadRepeat=.08)):this.dpadRepeat=0;let a=ft.connected?ft.ly:0,l=ft.connected?ft.lx:0;if(!(Math.abs(a)>.6||Math.abs(l)>.6))this.stickRepeat=0,this.stickHeld=!1;else if(this.stickRepeat-=t,this.stickRepeat<=0&&!n&&!s){Math.abs(a)>=Math.abs(l)?n=a>0?1:-1:s=l>0?1:-1;let h=!n&&r&&(r.type==="choice"||r.type==="toggle");this.stickRepeat=this.stickHeld?h?.36:.18:.36,this.stickHeld=!0}n&&this.move(n),s&&this.adjust(s),(ft.pressed[Jt.A]||e.has("Enter"))&&this.activate(),(ft.pressed[Jt.B]||e.has("Backspace"))&&this.onBack&&this.onBack()}};ch();var kt=i=>document.getElementById(i),yl=kt("gl"),Si=new Ir({canvas:yl,antialias:!0,powerPreference:"high-performance"});Si.setPixelRatio(Math.min(window.devicePixelRatio||1,2));Si.autoClear=!1;var jr=new As,ta=new As,en=new De(70,1,.05,700);en.rotation.order="YXZ";var Ml=new De(55,1,.01,10);ta.add(new ts(16777215,10061943,1.6));var Ah=new es(16777215,2.2);Ah.position.set(.5,1,.8);ta.add(Ah);var Ne=bh(jr),ks=new qr(jr),ue=new Yr(jr,Ne,ks),bl=new Wr(ta),ct=new Zr(Ne,ue,ks,bl),us=new $r(kt("xhair")),ea=new Kr(kt("dmg-layer")),Rh=[{v:"free",t:"\u81EA\u7531\u9776\u573A",dur:0},{v:"wave",t:"\u95EF\u5173\u6A21\u5F0F",dur:0},{v:"expo100",t:"100\u79D2\u6253\u9776",dur:100},{v:"duel",t:"\u5BF9\u67AA\u8BAD\u7EC3",dur:0},{v:"track",t:"\u79FB\u52A8\u8DDF\u67AA 60 \u79D2",dur:60},{v:"flick",t:"\u6025\u901F\u62C9\u67AA 60 \u79D2",dur:60}],W={state:"lobby",mode:"free",modeSel:"free",time:0,left:0,score:0,menu:null,menuKind:"",resultT:0,hintT:0,t:0,campaignStartTime:0,expo:{score:0,combo:0,maxCombo:0,comboT:0,goldKills:0,fever:!1}},vn=new Jr(kt("menu-list"));function Ei(i){return Rh.find(t=>t.v===i)}function Xe(i,t=1400){let e=kt("toast");e.textContent=i,e.classList.add("on"),clearTimeout(Xe._t),Xe._t=setTimeout(()=>e.classList.remove("on"),t)}function X0(i,t,e,n,s,r,o,a){let d=[i.charCodeAt(0)^90,t,e,n,s,r,o,a],u=3693315170,p=921934792;for(let x=0;x<d.length;x++){let m=((d[x]|0)^964382037+x*524114809)>>>0;u=Math.imul(u^m,16777619)>>>0,p=Math.imul((p<<7|p>>>25)^m,2246822507)>>>0}u^=u>>>16,u=Math.imul(u,2246822507)>>>0,u^=u>>>13,u=Math.imul(u,3266489909)>>>0,u^=u>>>16,p^=p>>>15,p=Math.imul(p,668265261)>>>0,p^=p>>>13;let g=(u^p)>>>0&16777215;return`MJ-${i}-${g.toString(16).toUpperCase().padStart(6,"0")}`}function Ch(){let i=ct.stats;if(W.mode==="expo100")return Math.round(W.expo.score);if(W.mode==="wave"){let t=ue.prep?0:Math.max(0,ue.wave-1),e=Math.round(i.damage);return t*1e3+i.kills*120+Math.round(e*.4)}return W.mode==="duel"?Math.max(0,ue.wave-1)*1e3+i.kills*100:W.mode==="flick"?i.kills*100+Math.round(i.damage/2):Math.round(i.damage)+i.kills*50}function Th(i){let t=kt("killfeed"),e=document.createElement("div");e.className="kf";let n=i.enemy,s=n&&n.gold?"\u91D1\u8FD0\u5976\u5A03":n&&n.boss?"\u5976\u5A03Boss":_l[i.pose]||"\u5976\u5A03",r=i.isMelee?"\u8FD1\u6218":i.head?"\u7206\u5934":"";for(e.innerHTML=`\u6DD8\u6C70 ${s}${r?`<em>${r}</em>`:""}`,t.prepend(e);t.children.length>4;)t.lastElementChild.remove();setTimeout(()=>e.remove(),2800)}ct.ev.onHit=i=>{us.onHit(i),ea.add(i,en);let t=i.enemy;if(W.mode==="expo100"){let e=W.expo.fever?1.5:1;if(W.expo.score+=i.dealt*e,i.killed){Th(i),W.expo.combo=W.expo.comboT>0?W.expo.combo+1:1,W.expo.comboT=4,W.expo.maxCombo=Math.max(W.expo.maxCombo,W.expo.combo);let n=W.expo.combo>=8?1.3:W.expo.combo>=5?1.2:W.expo.combo>=3?1.1:1,s=t&&t.expoPts||200,r=!!(t&&!t.multi&&!i.isMelee),o=(i.head?80:0)+(r?60:0),a=Math.round((s+o)*n*e);W.expo.score+=a,t&&t.gold?(W.expo.goldKills++,Xe(`\u91D1\u8FD0\u5976\u5A03 +${a} \u5206\uFF01`,1500)):i.streak>=2&&Xe(`${["","","\u53CC\u8FDE\u51FB\uFF01","\u4E09\u8FDE\u6DD8\u6C70\uFF01","\u56DB\u8FDE\u72C2\u6F6E\uFF01","\u4E94\u8FDE\u4E3B\u5BB0\uFF01"][Math.min(5,i.streak)]} +${a}`,1100)}return}if(i.killed){Th(i),W.mode==="wave"?t&&t.boss?(ct.shield=100,ct.hp=Math.min(100,ct.hp+50),Xe("\u51FB\u8D25 Boss\uFF01+100 \u7532 +50 \u8840",1800)):ct.shield=Math.min(100,ct.shield+35):W.mode==="duel"&&(ct.shield=Math.min(100,ct.shield+50),ct.hp=Math.min(100,ct.hp+25));let e=["","","\u53CC\u6740\uFF01","\u4E09\u8FDE\u6DD8\u6C70\uFF01","\u56DB\u8FDE\u8D85\u795E\uFF01","\u4E94\u8FDE\u4E3B\u5BB0\uFF01"];i.streak>=2&&!(t&&t.boss)?Xe(e[Math.min(5,i.streak)]):W.mode==="duel"&&Xe("\u51FB\u5012 +50\u7532 +25\u8840")}};ct.ev.onShoot=()=>{};ct.ev.onHurt=(i,t)=>{us.onHurt(t);let e=kt("fx-hurt");e.classList.add("on"),setTimeout(()=>e.classList.remove("on"),60)};ct.ev.onMelee=i=>{us.onMelee(i),i&&i.hit&&i.kind==="kick"&&Xe("\u98DE\u8E22\u547D\u4E2D")};ct.ev.onPickup=i=>{Xe(`\u5DF2\u88C5\u5907\uFF1A${i.label}`,1200)};ct.ev.onStartCampaign=()=>{if(W.state!=="play"||W.mode!=="wave"||!ue.prep)return;let i=ct.getInputAudit().status==="pure_pad",t=ct.stats.padName;Ne.setLootTables(!1),W.campaignStartTime=W.time,setTimeout(()=>{W.state==="play"&&W.mode==="wave"&&ue.prep&&(ct.stats=ct.newStats(),i&&ft.connected&&(ct.stats.padActiveT=.3,ct.stats.padName=t),Ne.setStartSign(!1),ue.startCampaign())},260)};ct.ev.onDeath=()=>{setTimeout(()=>{W.state==="play"&&Tl("\u9635\u4EA1")},900)};ue.onWave=(i,t,e)=>{if(W.state!=="play")return;if(W.mode==="wave"){i>1&&((i-1)%5===0?(ct.hp=100,ct.shield=100):(ct.hp=Math.min(100,ct.hp+40),ct.shield=Math.min(100,ct.shield+50)));let s=e&&e.name||`\u7B2C ${i} \u5173`;Xe(`\u7B2C ${i} \u5173 \xB7 ${s}\uFF08${t} \u654C\uFF09`,e&&e.isBoss?2400:1800);return}let n=Hn();Xe(`\u7B2C ${i} \u56DE\u5408 \xB7 \u63A9\u4F53\u5BF9\u67AA\uFF08${n.label} \xB7 ${t} \u540D\u5976\u5A03\uFF09`,1800)};ue.onFever=()=>{W.state==="play"&&W.mode==="expo100"&&(W.expo.fever=!0,Xe("\u6700\u540E 25 \u79D2 \xB7 \u5168\u573A\u5F97\u5206 \xD71.5 \u500D\uFF01",2200))};ue.onStageTimeout=()=>{W.state==="play"&&W.mode==="wave"&&Tl("\u8D85\u65F6")};function q0(){let i=Object.entries(as).map(([t,e])=>({v:t,t:e.t}));return i.push({v:"custom",t:"\u81EA\u5B9A\u4E49 (ALC)"}),{type:"choice",label:"\u624B\u611F\u9884\u8BBE",options:i,get:()=>st.alcEnabled?"custom":as[st.feelPreset]?st.feelPreset:"43_classic",set:t=>cl(t)}}function Ph(){return{type:"choice",label:"\u8F85\u52A9\u7784\u51C6",options:[{v:"console",t:"\u4E3B\u673A\u6863"},{v:"pc",t:"PC \u6863"},{v:"off",t:"\u5173\u95ED"}],get:()=>st.assist,set:i=>{st.assist=i,ln()}}}function Ih(){return{type:"choice",label:"\u5BF9\u67AA\u5F3A\u5EA6",options:[{v:"normal",t:rs.normal.menuLabel},{v:"hard",t:rs.hard.menuLabel},{v:"insane",t:rs.insane.menuLabel}],get:()=>st.combatLevel,set:i=>{st.combatLevel=i,ln()}}}function Lh(){return{type:"choice",label:"\u8FD1\u6218\u5175\u5668",options:[{v:"blade",t:"\u78B3\u7EA4\u77ED\u5203"},{v:"neon",t:"\u8109\u51B2\u6298\u5200"},{v:"fist",t:"\u6218\u672F\u91CD\u62F3"}],get:()=>st.meleeStyle,set:i=>{st.meleeStyle=i,ln()}}}var ke=(i,t,e,n,s,r)=>({type:"slider",label:i,min:e,max:n,step:s,fmt:r||(o=>String(o)),get:()=>st[t],set:o=>{st[t]=o,ln(),t==="volume"&&fh(o)}}),Qr=(i,t)=>({type:"toggle",label:i,get:()=>st[t],set:e=>{st[t]=e,ln()}}),hs=i=>Math.round(i*100)+"%";function Y0(){let i=hl();return[{type:"choice",label:"\u8BAD\u7EC3\u6A21\u5F0F",options:Rh.map(t=>({v:t.v,t:t.t})),get:()=>W.modeSel,set:t=>{W.modeSel=t}},q0(),Ih(),Ph(),Lh(),{type:"action",label:"\u5F00\u59CB\u8BAD\u7EC3",run:()=>Hs(W.modeSel)},{type:"action",label:"\u8BE6\u7EC6\u8C03\u6821\uFF08\u5B8C\u6574\u624B\u67C4 & ALC\uFF09",run:()=>ii("settings","lobby")},{type:"sep",label:i[W.modeSel]?"\u672C\u6A21\u5F0F\u6700\u9AD8\u5206\uFF1A"+i[W.modeSel]:""}]}function wh(i){let t=vn.focus;ii("settings",i),vn.focus=Math.min(t,vn.items.length-1),vn.render()}function Z0(i){let t=(n,s,r)=>({type:"choice",label:n,options:r,get:()=>st[s],set:o=>{st[s]=o,st.alcEnabled=!1,Gr(),ln()}}),e=[{type:"choice",label:"\u624B\u611F\u9884\u8BBE",options:[...Object.entries(as).map(([n,s])=>({v:n,t:s.t})),{v:"custom",t:"\u81EA\u5B9A\u4E49 (ALC)"}],get:()=>st.alcEnabled?"custom":as[st.feelPreset]?st.feelPreset:"43_classic",set:n=>{cl(n),wh(i)}},{type:"toggle",label:"\u9AD8\u7EA7\u89C6\u89D2\u8C03\u6821\uFF08ALC\uFF09",get:()=>st.alcEnabled,set:n=>{n&&!st.alcEnabled&&Gr(),st.alcEnabled=n,n&&(st.feelPreset="custom"),ln(),wh(i)}}];if(st.alcEnabled)e.push(ke("ALC \xB7 \u89C6\u89D2\u6B7B\u533A","dzLook",0,.3,.01,hs),ke("ALC \xB7 \u79FB\u52A8\u6B7B\u533A","dzMove",0,.35,.01,hs),ke("ALC \xB7 \u5916\u5708\u9608\u503C","outerThreshold",.01,.3,.01,hs),ke("ALC \xB7 \u54CD\u5E94\u66F2\u7EBF","alcCurve",0,30,1,n=>n===0?"0 (\u7EAF\u7EBF\u6027)":String(n)),ke("ALC \xB7 \u5DE6\u53F3\u8F6C\u5411\u901F\u5EA6","yawSpeed",40,560,10,n=>n+"\xB0/\u79D2"),ke("ALC \xB7 \u4E0A\u4E0B\u4FEF\u4EF0\u901F\u5EA6","pitchSpeed",40,500,10,n=>n+"\xB0/\u79D2"),ke("ALC \xB7 \u989D\u5916\u5DE6\u53F3\u52A0\u901F","extraYaw",0,260,10,n=>n+"\xB0/\u79D2"),ke("ALC \xB7 \u989D\u5916\u4E0A\u4E0B\u52A0\u901F","extraPitch",0,260,10,n=>n+"\xB0/\u79D2"),ke("ALC \xB7 \u52A0\u901F\u63D0\u901F\u65F6\u95F4","rampTime",0,1,.05,hs),ke("ALC \xB7 \u5F00\u955C\u5DE6\u53F3\u901F\u5EA6","adsYaw",20,380,10,n=>n+"\xB0/\u79D2"),ke("ALC \xB7 \u5F00\u955C\u4E0A\u4E0B\u901F\u5EA6","adsPitch",20,300,10,n=>n+"\xB0/\u79D2"),ke("ALC \xB7 \u5F00\u955C\u989D\u5916\u5DE6\u53F3","adsExtraYaw",0,150,10,n=>n+"\xB0/\u79D2"),ke("ALC \xB7 \u5F00\u955C\u989D\u5916\u4E0A\u4E0B","adsExtraPitch",0,150,10,n=>n+"\xB0/\u79D2"));else{let n=Array.from({length:8},(o,a)=>({v:a+1,t:`${a+1} \u6863`})),s=Object.entries(Vr).map(([o,a])=>({v:o,t:a.label})),r=Object.entries(En).map(([o,a])=>({v:o,t:a.label}));e.push(t("\u8170\u5C04\u7075\u654F\u5EA6","lookSens",n),t("\u5F00\u955C\u7075\u654F\u5EA6","adsSens",n),t("\u54CD\u5E94\u66F2\u7EBF","curve",s),t("\u89C6\u89D2\u6B7B\u533A","lookDzPreset",r),t("\u79FB\u52A8\u6B7B\u533A","moveDzPreset",r))}return e.push(Ph(),Ih(),Qr("\u81EA\u52A8\u51B2\u523A","autoSprint"),ke("\u89C6\u91CE\uFF08\u6C34\u5E73\uFF09","fov",80,120,2,n=>n+"\xB0"),Qr("\u53CD\u8F6C Y \u8F74","invertY"),ke("\u9707\u52A8\u5F3A\u5EA6","rumble",0,1,.1,hs),Lh(),{type:"choice",label:"\u8E72\u4E0B\u65B9\u5F0F",options:[{v:"toggle",t:"\u5207\u6362"},{v:"hold",t:"\u957F\u6309"}],get:()=>st.crouchMode,set:n=>{st.crouchMode=n,ln()}},ke("\u97F3\u91CF","volume",0,1,.1,hs),Qr("\u4F24\u5BB3\u98D8\u5B57\u7D2F\u52A0","stackDamage"),Qr("\u53F3\u4E0A\u89D2\u624B\u67C4\u9065\u6D4B","telemetry"),{type:"action",label:"\u8FD4\u56DE",run:()=>ii(i,null)}),e}function $0(){return[{type:"action",label:"\u7EE7\u7EED",run:El},{type:"action",label:"\u91CD\u5F00\u672C\u8F6E",run:()=>Hs(W.mode)},{type:"action",label:"\u8C03\u6821\u4E0E\u8BBE\u7F6E",run:()=>ii("settings","pause")},{type:"action",label:"\u8FD4\u56DE\u5927\u5385",run:Dh}]}var K0={lobby:"\u5341\u5B57\u952E/\u5DE6\u6447\u6746\uFF1A\u9009\u62E9\u3000A\uFF1A\u786E\u8BA4\u3000\u5DE6\u53F3\uFF1A\u4FEE\u6539",pause:"\u5341\u5B57\u952E/\u5DE6\u6447\u6746\uFF1A\u9009\u62E9\u3000A\uFF1A\u786E\u8BA4\u3000Start\uFF1A\u7EE7\u7EED",settings:"\u5DE6\u53F3\uFF1A\u4FEE\u6539\u6570\u503C\u3000B\uFF1A\u8FD4\u56DE"};function ii(i,t){W.menuKind=i;let e={lobby:["\u58A8\u5C06\u9776\u573A","MOJHON XInput \u624B\u67C4\u5C04\u51FB\u4F53\u9A8C\u573A \xB7 v2.9.1"],pause:["\u5DF2\u6682\u505C",Ei(W.mode).t],settings:["\u8C03\u6821\u4E0E\u8BBE\u7F6E","\u6240\u6709\u6539\u52A8\u5373\u65F6\u751F\u6548\u5E76\u81EA\u52A8\u4FDD\u5B58"]};kt("scr-title").textContent=e[i][0],kt("scr-sub").textContent=e[i][1],kt("scr-foot").textContent=K0[i],i==="lobby"?(vn.setItems(Y0()),vn.onBack=null):i==="pause"?(vn.setItems($0()),vn.onBack=El):(vn.setItems(Z0(t||"lobby")),vn.onBack=()=>ii(t||"lobby",null)),kt("screen").classList.remove("hidden"),kt("result").classList.add("hidden"),i==="settings"&&(W._settingsFrom=t||"lobby"),kt("side-text").innerHTML=J0()}function J0(){return'<div class="key-grid"><kbd>RT</kbd><span>\u5C04\u51FB / \u6253\u724C\u5F00\u6218</span><kbd>LT</kbd><span>\u5F00\u955C\uFF08\u661F\u7206\u84C4\u80FD\uFF09</span><kbd>A</kbd><span>\u8DF3\u8DC3 / \u7A7A\u4E2D\u98DE\u8E22</span><kbd>B</kbd><span>\u8E72\u4E0B / \u6ED1\u94F2</span><kbd>X</kbd><span>\u6362\u5F39\uFF08\u4F59\u5F39-0.6s\uFF09/\u62FE\u53D6</span><kbd>Y</kbd><span>\u5207\u56DE\u4E0A\u4E00\u628A</span><kbd>LB / RB</kbd><span>\u4E0A / \u4E0B\u4E00\u628A\u67AA</span><kbd>L3 / R3</kbd><span>\u51B2\u523A / \u8FD1\u6218</span><kbd>\u5341\u5B57\u952E\u2191</kbd><span>\u5207\u6362\u7784\u5177</span><kbd>\u5341\u5B57\u952E\u2190\u2192</kbd><span>\u6362\u67AA</span><kbd>\u5341\u5B57\u952E\u2193</kbd><span>\u5237\u65B0\u9776\u5B50</span><kbd>View</kbd><span>\u91CD\u5F00\u672C\u8F6E</span><kbd>Start</kbd><span>\u6682\u505C / \u8C03\u6821</span></div>'}function Hs(i){ls(),W.mode=i,W.state="play",W.time=0,W.left=Ei(i).dur,W.score=0,W.hintT=8,W.campaignStartTime=0,W.expo={score:0,combo:0,maxCombo:0,comboT:0,goldKills:0,fever:!1},Ne.setDuelLayout(i==="duel"),Ne.setStageCovers(!1),Ne.setCampaignArena(i==="wave"),Ne.setLootTables(i==="free"||i==="wave"),Ne.setStartSign(i==="wave"),ue.setMode(i),ct.reset(),ct.shieldRegenCap=i==="wave"?25:100,i==="expo100"?ct.setPresetLoadout({mag:2,muzzle:2,stock:2},0):i==="duel"&&ct.setPresetLoadout({mag:2,muzzle:1,stock:1},0),ea.clear(),kt("killfeed").innerHTML="",kt("pickup-prompt").classList.add("hidden"),kt("combo-badge").classList.add("hidden"),kt("hud-timer").classList.remove("fever"),kt("screen").classList.add("hidden"),kt("result").classList.add("hidden"),kt("hud").classList.remove("hidden"),document.body.classList.add("playing"),kt("hud-mode").textContent=i==="duel"?`${Ei(i).t} \xB7 ${Hn().label}`:Ei(i).t,i==="wave"?Xe("\u4E24\u4FA7\u6311\u914D\u4EF6\u6216\u6253\u7206\u91D1\u7BB1\uFF0C\u5C04\u51FB\u524D\u65B9\u6A59\u724C\u5F00\u7B2C 1 \u5173\uFF01",2800):i==="expo100"&&Xe("100 \u79D2\u5C55\u4F1A\u6253\u9776\u5F00\u59CB\uFF01\u6700\u540E 25 \u79D2 1.5 \u500D\u5F97\u5206\uFF01",2200),se.uiOk()}function Dh(){W.state="lobby",Ne.setDuelLayout(!1),Ne.setStageCovers(!1),Ne.setCampaignArena(!1),Ne.setLootTables(!1),Ne.setStartSign(!1),ue.setMode("free"),ct.reset(),ea.clear(),kt("killfeed").innerHTML="",kt("hud").classList.add("hidden"),document.body.classList.remove("playing"),document.pointerLockElement&&document.exitPointerLock(),ii("lobby")}function Vs(){W.state==="play"&&(W.state="pause",document.body.classList.remove("playing"),document.pointerLockElement&&document.exitPointerLock(),ii("pause"))}function El(){W.state="play",kt("screen").classList.add("hidden"),document.body.classList.add("playing")}function Tl(i){if(W.state!=="play")return;W.state="result",W.resultT=0,W.score=Ch();let t=hh(W.mode,W.score),e=ct.stats,n=e.shots?Math.round(e.hits/e.shots*100):0,s=Math.max(1,W.mode==="wave"?W.time-W.campaignStartTime:W.time),r=ct.getInputAudit(),o=W.mode==="duel"?` \xB7 ${Hn().label}`:"",a=i==="\u9635\u4EA1"?"\u9635\u4EA1 \xB7 ":i==="\u8D85\u65F6"?"\u51B2\u699C\u7ED3\u675F \xB7 ":"\u6311\u6218\u7ED3\u675F \xB7 ";kt("res-title").textContent=a+Ei(W.mode).t+o;let l=`<div class="audit-banner ${r.cls}"><span class="a-tag">${r.label}</span><span class="a-sub">${r.detail}</span></div>`;if(W.mode==="expo100"){let c=lh(W.score);l+=`<div class="grade-banner" style="border-color:${c.color}"><span class="g-title" style="color:${c.color}">\u5C55\u4F1A\u8BC4\u5B9A \xB7 ${c.title}</span><span class="g-tag" style="color:${c.color}">${c.grade} \u7EA7</span></div>`}if(l+=`<div class="big"><span>\u5F97\u5206${t?"\uFF08\u65B0\u7EAA\u5F55\uFF09":""}</span><b>${W.score}</b></div>`,W.mode==="wave"){let c=ue.prep?0:Math.max(0,ue.wave-1),h=Math.round(e.damage),d=Math.max(10,Math.round(s*10)),u=X0(r.code,c,ue.wave,e.kills,h,n,d,W.score);l+=`<div><span>\u5DF2\u901A\u5173\u6570</span><b>${c} \u5173</b></div><div><span>\u6B62\u6B65\u5173\u5361</span><b>\u7B2C ${ue.wave} \u5173</b></div><div><span>\u51FB\u5012</span><b>${e.kills}</b></div><div><span>\u7528\u65F6</span><b>${(d/10).toFixed(1)} \u79D2</b></div><div><span>\u9020\u6210\u4F24\u5BB3</span><b>${h}</b></div><div><span>\u547D\u4E2D\u7387</span><b>${n}%</b></div><div class="verify-code">\u5B98\u53F7\u6D3B\u52A8\u6821\u9A8C\u7801\uFF1A<b>${u}</b></div>`,kt("res-foot").textContent="A \u518D\u6765\u4E00\u5C40\u3000B \u8FD4\u56DE\u5927\u5385\uFF08\u5B8C\u6574\u622A\u56FE\u5373\u53EF\u53C2\u52A0\u5B98\u53F7\u6D3B\u52A8\uFF09"}else W.mode==="expo100"?(l+=`<div><span>\u51FB\u5012\u9776\u6570</span><b>${e.kills}</b></div><div><span>\u91D1\u8FD0\u5976\u5A03</span><b>${W.expo.goldKills} \u53EA</b></div><div><span>\u6700\u9AD8\u8FDE\u51FB</span><b>${W.expo.maxCombo} \u8FDE\u51FB</b></div><div><span>\u7206\u5934</span><b>${e.heads}</b></div><div><span>\u9020\u6210\u4F24\u5BB3</span><b>${Math.round(e.damage)}</b></div><div><span>\u547D\u4E2D\u7387</span><b>${n}%</b></div>`,kt("res-foot").textContent="A / View \u7ACB\u523B\u6362\u4E0B\u4E00\u4F4D\u3000B \u8FD4\u56DE\u5927\u5385"):(l+=`<div><span>\u9020\u6210\u4F24\u5BB3</span><b>${Math.round(e.damage)}</b></div><div><span>\u6BCF\u79D2\u4F24\u5BB3</span><b>${(e.damage/s).toFixed(1)}</b></div><div><span>\u51FB\u5012</span><b>${e.kills}</b></div><div><span>\u4E00\u68AD\u5B50\u51FB\u5012</span><b>${e.oneClips}</b></div><div><span>\u547D\u4E2D\u7387</span><b>${n}%</b></div><div><span>\u7206\u5934</span><b>${e.heads}</b></div>`+(W.mode==="duel"?`<div><span>\u5230\u8FBE\u6CE2\u6B21</span><b>${ue.wave}</b></div><div><span>\u5BF9\u6297\u5F3A\u5EA6</span><b>${Hn().label}</b></div>`:""),kt("res-foot").textContent="A \u518D\u6765\u4E00\u5C40\u3000B \u8FD4\u56DE\u5927\u5385");kt("res-body").innerHTML=l,kt("result").classList.remove("hidden"),kt("hud").classList.add("hidden"),document.body.classList.remove("playing"),document.pointerLockElement&&document.exitPointerLock(),se.end()}addEventListener("keydown",i=>{["Space","Tab","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(i.code)&&i.preventDefault(),i.repeat||Vt.pressed.add(i.code),Vt.keys.add(i.code),Vt.lastActive=performance.now(),ls(),(i.code==="Escape"&&W.state==="play"||(i.code==="KeyP"||i.code==="Tab")&&W.state==="play")&&Vs()});addEventListener("keyup",i=>{Vt.keys.delete(i.code)});addEventListener("mousedown",i=>{if(Vt.mb[i.button]=!0,ls(),W.state==="play"&&(Vt.lastActive=performance.now(),!document.pointerLockElement&&yl.requestPointerLock))try{let t=yl.requestPointerLock();t&&t.catch&&t.catch(()=>{})}catch{}});addEventListener("mouseup",i=>{Vt.mb[i.button]=!1});addEventListener("contextmenu",i=>i.preventDefault());addEventListener("mousemove",i=>{document.pointerLockElement&&(Vt.mdx+=i.movementX,Vt.mdy+=i.movementY,Vt.lastActive=performance.now())});addEventListener("wheel",i=>{W.state==="play"&&(Vt.wheel=Math.sign(i.deltaY))},{passive:!0});document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&W.state==="play"&&ct.device==="kb"&&Vs()});addEventListener("blur",()=>{Vt.keys.clear(),Vt.mb=[!1,!1,!1],W.state==="play"&&Vs()});addEventListener("gamepadconnected",()=>{ls()});function Uh(){let i=innerWidth,t=innerHeight;Si.setSize(i,t,!1),en.aspect=i/t,Ml.aspect=i/t,en.updateProjectionMatrix(),Ml.updateProjectionMatrix(),us.resize()}addEventListener("resize",Uh);Uh();function Q0(){let i=ct.stats,t=ct.def,e=(M,_)=>{let I=kt(M),A=String(_);I.textContent!==A&&(I.textContent=A)};e("st-kills",i.kills),e("st-acc",(i.shots?Math.round(i.hits/i.shots*100):0)+"%"),e("st-head",i.heads),e("st-oneclip",i.oneClips);let n=ct.getInputAudit(),s=kt("st-dev");s&&(s.textContent!==n.short&&(s.textContent=n.short),s.className=n.cls),e("hud-score",Ch());let r=kt("hud-timer"),o=W.mode==="wave"&&!ue.prep&&ue.stageTimeLeft>0&&ue.stageTimeLeft<=10;r.classList.toggle("fever",W.mode==="expo100"&&W.expo.fever||o),W.left>0||Ei(W.mode).dur?e("hud-timer",Math.ceil(W.left)+" \u79D2"):W.mode==="duel"?e("hud-timer","\u7B2C "+ue.wave+" \u56DE\u5408"):W.mode==="wave"?e("hud-timer",ue.prep?"\u6574\u5907\u4E2D":`\u7B2C ${ue.wave} \u5173 \xB7 ${Math.ceil(ue.stageTimeLeft)}s`):e("hud-timer","\u221E");let a=kt("combo-badge");if(W.mode==="expo100"&&(W.expo.fever||W.expo.combo>=2)){a.classList.remove("hidden"),a.classList.toggle("fever",W.expo.fever);let M=[];W.expo.fever&&M.push("\u51B2\u523A \xD71.5 \u500D"),W.expo.combo>=2&&M.push(`${W.expo.combo} \u8FDE\u51FB`),a.textContent=M.join(" \xB7 ")}else a.classList.add("hidden");e("hp-text",Math.ceil(ct.hp)),e("sh-text",Math.ceil(ct.shield)),kt("hp-bar").style.width=ct.hp+"%";let l=kt("sh-segs").children;for(let M=0;M<4;M++)l[M].style.setProperty("--f",Math.max(0,Math.min(1,(ct.shield-M*25)/25))*100+"%");let c=kt("wp-slots");if(c.dataset.cur!==String(ct.weapon)){c.dataset.cur=String(ct.weapon);let M=["\u8FC5\u5F71","\u75BE\u98CE","\u91CD\u9524","\u5DE6\u8F6E","\u661F\u7206"];c.innerHTML=Ue.map((_,I)=>`<span class="${I===ct.weapon?"cur":""}">${I+1} ${M[I]||_.short}</span>`).join("")}let h=ct.getMag();e("wp-name",t.name);let d=kt("wp-ammo"),u=ct.ammo[ct.weapon];d.innerHTML=`<b>${u}</b><span>/ ${h}</span>`,d.classList.toggle("low",u<=Math.ceil(h*.25));let p=ct.reloading?ct.tacticalReload?"\u3000\u6218\u672F\u6362\u5F39 -0.6s":"\u3000\u6362\u5F39\u4E2D":"";e("wp-sub",Tn[ct.scope].name+p+(t.id==="g9"&&ct.choke>=1?"\u3000\u5DF2\u84C4\u80FD":""));let g=kt("rl-bar");g.style.width=ct.reloading?Math.min(100,ct.reloadT/ct.reloadTotal*100)+"%":"0%",g.classList.toggle("tactical",!!(ct.reloading&&ct.tacticalReload));let x=kt("wp-attach"),m=Tn[ct.scope];x.innerHTML=`<span class="t${ct.attach.mag}">\u5F39\u5323:${cs[ct.attach.mag].short}</span><span class="t${ct.attach.muzzle}">\u67AA\u53E3:${cs[ct.attach.muzzle].short}</span><span class="t${ct.attach.stock}">\u67AA\u6258:${cs[ct.attach.stock].short}</span><span class="t${m.tier||1}">${m.short}</span>`;let f=kt("pickup-prompt");ct.nearPickup?(f.classList.remove("hidden"),f.textContent=`\u6309 X / R \u62FE\u53D6\uFF08\u6216\u76F4\u63A5\u5F00\u67AA\u51FB\u4E2D\uFF09\uFF1A${ct.nearPickup.label}`):f.classList.add("hidden");let b=kt("hud-hint");W.hintT>0?(b.style.display="block",b.textContent=W.mode==="wave"&&ue.prep?"\u5148\u5F80\u4E24\u4FA7\u6361/\u5C04\u914D\u4EF6\uFF0C\u518D\u5F00\u67AA\u6253\u5012\u6B63\u524D\u65B9\u300C\u5F00\u59CB\u95EF\u5173\u300D\u9776\u724C\uFF01":"RT \u5C04\u51FB\u3000LT \u5F00\u955C\u3000LB/RB \u5207\u67AA\u3000X \u6218\u672F\u6362\u5F39(-0.6s)\u3000R3 \u8FD1\u6218"):b.style.display="none"}function j0(){kt("telemetry").style.display=W.state==="play"&&st.telemetry?"block":"none";let i=innerWidth/innerHeight,t=Math.tan(st.fov*Math.PI/360),e=W.state==="lobby"?1:ct.fovFactor();en.fov=2*Math.atan(t/i*e)*180/Math.PI,en.updateProjectionMatrix()}var Sl=performance.now();function tg(i,t=!1){let e=Math.min(Math.max(i,1e-4),.05);W.t+=e,ft.update(),ft.anyPressed&&ls();let n=kt("pad-badge"),s=ft.connected?"\u624B\u67C4\u5DF2\u8FDE\u63A5 \xB7 "+(ft.standard?"XInput \u6807\u51C6\u6620\u5C04":"\u975E\u6807\u51C6\u6620\u5C04")+" \xB7 "+ft.id.slice(0,28):"\u672A\u68C0\u6D4B\u5230\u624B\u67C4\uFF0C\u8BF7\u6309\u4EFB\u610F\u952E\u5524\u9192";if(n.textContent!==s&&(n.textContent=s,n.className="badge "+(ft.connected?"on":"off")),W.state==="play")if(ft.pressed[Jt.START])Vs();else{let o=ct.readIntent();if(ft.pressed[Jt.BACK]||Vt.pressed.has("KeyT"))Hs(W.mode);else{(ft.pressed[Jt.DOWN]||Vt.pressed.has("KeyG"))&&(W.mode==="wave"?Hs("wave"):(ue.setMode(W.mode),Xe("\u9776\u5B50\u5DF2\u5237\u65B0"))),W.time+=e,W.hintT=Math.max(0,W.hintT-e),W.expo.comboT>0&&(W.expo.comboT=Math.max(0,W.expo.comboT-e),W.expo.comboT<=0&&(W.expo.combo=0));let a=ct.hitstopT>0?e*.12:e;ct.update(e,o),Ne.update(a,W.t),ue.update(a,ct),ks.update(a,en.quaternion);let l=Ei(W.mode).dur;l&&(W.left=Math.max(0,l-W.time),W.left<=0&&Tl("\u65F6\u95F4\u5230"))}}else(W.state==="lobby"||W.state==="pause")&&vn.update(e),W.state==="pause"&&ft.pressed[Jt.START]&&El(),W.state==="lobby"&&(Ne.update(e,W.t),ue.update(e,ct),ks.update(e)),W.state==="result"&&(W.resultT+=e,W.resultT>.6&&(ft.pressed[Jt.A]||ft.pressed[Jt.BACK]||Vt.pressed.has("Enter")?Hs(W.mode):(ft.pressed[Jt.B]||Vt.pressed.has("Backspace")||Vt.pressed.has("Escape"))&&Dh()),Ne.update(e,W.t),ue.update(e,ct),ks.update(e));if(W.state==="lobby"||W.state==="result"){let o=W.t*.12;en.position.set(Math.sin(o)*9,3.4+Math.sin(o*1.7)*.6,6+Math.cos(o)*3),en.lookAt(Math.sin(o*.7)*6,1.3,-26)}else en.position.copy(ct.camPos),en.quaternion.copy(ct.camQuat);j0();let r=(W.state==="play"||W.state==="pause")&&ct.alive;if(bl.setVisible(r),r&&W.state==="play"&&bl.update(e,{ads:ct.ads,sprint:ct.sprinting,speed:ct.moveSpeed,grounded:ct.grounded,reloadP:ct.reloading?ct.reloadT/ct.reloadTotal:-1,lookX:ft.rx*60+Vt.mdx,lookY:ft.ry*60+Vt.mdy,choke:ct.choke}),t){Vt.pressed.clear(),Vt.mdx=0,Vt.mdy=0,Vt.wheel=0;return}Si.clear(),Si.render(jr,en),r&&(Si.clearDepth(),Si.render(ta,Ml)),W.state==="play"?(Q0(),us.draw(e,ct,!0,ct.def),ea.update(e,en),st.telemetry&&vl(kt("tele"),ct.assistOn&&!!ct.assistTarget)):(us.draw(e,ct,!1,ct.def),(W.state==="lobby"||W.state==="pause")&&vl(kt("tele2"),!1)),Vt.pressed.clear(),Vt.mdx=0,Vt.mdy=0,Vt.wheel=0}function Nh(i){let t=(i-Sl)/1e3;Sl=i,tg(t),requestAnimationFrame(Nh)}ue.setMode("free");ii("lobby");requestAnimationFrame(i=>{Sl=i,Nh(i)});})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
