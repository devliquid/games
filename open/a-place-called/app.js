/* A Place Called, by Claude. three.js (MIT), see licenses.txt */
(()=>{var ux=Object.defineProperty;var dx=(i,e)=>{for(var t in e)ux(i,t,{get:e[t],enumerable:!0})};var mr={};dx(mr,{ACESFilmicToneMapping:()=>Lu,AddEquation:()=>Di,AddOperation:()=>Lf,AdditiveAnimationBlendMode:()=>Hu,AdditiveBlending:()=>lr,AgXToneMapping:()=>Nu,AlphaFormat:()=>zu,AlwaysCompare:()=>Wf,AlwaysDepth:()=>fo,AlwaysStencilFunc:()=>bh,AmbientLight:()=>hl,AnimationAction:()=>vl,AnimationClip:()=>ys,AnimationLoader:()=>Bh,AnimationMixer:()=>jh,AnimationObjectGroup:()=>Kh,AnimationUtils:()=>Oh,ArcCurve:()=>Fo,ArrayCamera:()=>xl,ArrowHelper:()=>vu,AttachedBindMode:()=>yh,Audio:()=>_l,AudioAnalyser:()=>Jh,AudioContext:()=>va,AudioListener:()=>Zh,AudioLoader:()=>qh,AxesHelper:()=>Mu,BackSide:()=>jt,BasicDepthPacking:()=>kf,BasicShadowMap:()=>Zm,BatchedMesh:()=>Co,BezierInterpolant:()=>al,Bone:()=>na,BooleanKeyframeTrack:()=>xi,Box2:()=>lu,Box3:()=>Xt,Box3Helper:()=>_u,BoxGeometry:()=>mi,BoxHelper:()=>yu,BufferAttribute:()=>Je,BufferGeometry:()=>Ne,BufferGeometryLoader:()=>ml,ByteType:()=>Fu,Cache:()=>$n,Camera:()=>sr,CameraHelper:()=>xu,CanvasTexture:()=>sa,CapsuleGeometry:()=>Lo,CatmullRomCurve3:()=>ko,CineonToneMapping:()=>Pu,CircleGeometry:()=>Do,ClampToEdgeWrapping:()=>xn,Clock:()=>su,Color:()=>ie,ColorKeyframeTrack:()=>xa,ColorManagement:()=>st,Compatibility:()=>F0,CompressedArrayTexture:()=>Nh,CompressedCubeTexture:()=>Uh,CompressedTexture:()=>Ks,CompressedTextureLoader:()=>zh,ConeGeometry:()=>ds,ConstantAlphaFactor:()=>Rf,ConstantColorFactor:()=>Af,Controls:()=>Su,CubeCamera:()=>gl,CubeDepthTexture:()=>Po,CubeReflectionMapping:()=>ni,CubeRefractionMapping:()=>Vi,CubeTexture:()=>hs,CubeTextureLoader:()=>Vh,CubeUVReflectionMapping:()=>cr,CubicBezierCurve:()=>aa,CubicBezierCurve3:()=>Oo,CubicInterpolant:()=>sl,CullFaceBack:()=>Eu,CullFaceFront:()=>uf,CullFaceFrontBack:()=>Ym,CullFaceNone:()=>hf,Curve:()=>En,CurvePath:()=>zo,CustomBlending:()=>ff,CustomToneMapping:()=>Du,CylinderGeometry:()=>us,Cylindrical:()=>au,Data3DTexture:()=>Xs,DataArrayTexture:()=>Ws,DataTexture:()=>Qt,DataTextureLoader:()=>Hh,DataUtils:()=>wh,DecrementStencilOp:()=>f0,DecrementWrapStencilOp:()=>m0,DefaultLoadingManager:()=>Jf,DepthFormat:()=>Jn,DepthStencilFormat:()=>Hi,DepthTexture:()=>pi,DetachedBindMode:()=>Df,DirectionalLight:()=>ar,DirectionalLightHelper:()=>gu,DiscreteInterpolant:()=>rl,DodecahedronGeometry:()=>No,DoubleSide:()=>tn,DstAlphaFactor:()=>Mf,DstColorFactor:()=>Sf,DynamicCopyUsage:()=>I0,DynamicDrawUsage:()=>S0,DynamicReadUsage:()=>A0,EdgesGeometry:()=>Uo,EllipseCurve:()=>js,EqualCompare:()=>Vf,EqualDepth:()=>mo,EqualStencilFunc:()=>_0,EquirectangularReflectionMapping:()=>Ta,EquirectangularRefractionMapping:()=>Ea,Euler:()=>un,EventDispatcher:()=>Sn,ExternalTexture:()=>ra,ExtrudeGeometry:()=>Wo,FileLoader:()=>Bn,Float16BufferAttribute:()=>Rh,Float32BufferAttribute:()=>pe,FloatType:()=>ln,Fog:()=>Zs,FogExp2:()=>Mo,FramebufferTexture:()=>Dh,FrontSide:()=>fi,Frustum:()=>Fi,FrustumArray:()=>Ao,GLBufferAttribute:()=>iu,GLSL1:()=>L0,GLSL3:()=>Gu,GreaterCompare:()=>Hf,GreaterDepth:()=>xo,GreaterEqualCompare:()=>ac,GreaterEqualDepth:()=>go,GreaterEqualStencilFunc:()=>w0,GreaterStencilFunc:()=>v0,GridHelper:()=>pu,Group:()=>kn,HTMLTexture:()=>Fh,HalfFloatType:()=>si,HemisphereLight:()=>ir,HemisphereLightHelper:()=>fu,IcosahedronGeometry:()=>Qn,ImageBitmapLoader:()=>Xh,ImageLoader:()=>_s,ImageUtils:()=>vo,IncrementStencilOp:()=>d0,IncrementWrapStencilOp:()=>p0,InstancedBufferAttribute:()=>Ui,InstancedBufferGeometry:()=>pl,InstancedInterleavedBuffer:()=>nu,InstancedMesh:()=>Kn,Int16BufferAttribute:()=>Ah,Int32BufferAttribute:()=>Ch,Int8BufferAttribute:()=>Sh,IntType:()=>wl,InterleavedBuffer:()=>Js,InterleavedBufferAttribute:()=>cs,Interpolant:()=>zi,InterpolateBezier:()=>_h,InterpolateDiscrete:()=>Xr,InterpolateLinear:()=>_o,InterpolateSmooth:()=>ro,InterpolationSamplingMode:()=>U0,InterpolationSamplingType:()=>N0,InvertStencilOp:()=>g0,KeepStencilOp:()=>ns,KeyframeTrack:()=>yn,LOD:()=>So,LatheGeometry:()=>Xo,Layers:()=>qs,LessCompare:()=>zf,LessDepth:()=>po,LessEqualCompare:()=>rc,LessEqualDepth:()=>as,LessEqualStencilFunc:()=>b0,LessStencilFunc:()=>y0,Light:()=>ei,LightProbe:()=>dl,Line:()=>jn,Line3:()=>cu,LineBasicMaterial:()=>Gt,LineCurve:()=>oa,LineCurve3:()=>Bo,LineDashedMaterial:()=>il,LineLoop:()=>Ro,LineSegments:()=>dn,LinearFilter:()=>xt,LinearInterpolant:()=>ga,LinearMipMapLinearFilter:()=>Qm,LinearMipMapNearestFilter:()=>jm,LinearMipmapLinearFilter:()=>ii,LinearMipmapNearestFilter:()=>Aa,LinearSRGBColorSpace:()=>Yr,LinearToneMapping:()=>Ru,LinearTransfer:()=>Zr,Loader:()=>en,LoaderUtils:()=>ba,LoadingManager:()=>ya,LoopOnce:()=>Nf,LoopPingPong:()=>Ff,LoopRepeat:()=>Uf,MOUSE:()=>Xm,Material:()=>qt,MaterialBlending:()=>$m,MaterialLoader:()=>fl,MathUtils:()=>G0,Matrix2:()=>ou,Matrix3:()=>qe,Matrix4:()=>Oe,MaxEquation:()=>xf,Mesh:()=>rt,MeshBasicMaterial:()=>Tn,MeshDepthMaterial:()=>pa,MeshDistanceMaterial:()=>ma,MeshLambertMaterial:()=>gi,MeshMatcapMaterial:()=>nl,MeshNormalMaterial:()=>tl,MeshPhongMaterial:()=>Qo,MeshPhysicalMaterial:()=>jo,MeshStandardMaterial:()=>fa,MeshToonMaterial:()=>el,MinEquation:()=>gf,MirroredRepeatWrapping:()=>Wr,MixOperation:()=>Pf,MultiplyBlending:()=>Cu,MultiplyOperation:()=>wa,NearestFilter:()=>Lt,NearestMipMapLinearFilter:()=>Km,NearestMipMapNearestFilter:()=>Jm,NearestMipmapLinearFilter:()=>hr,NearestMipmapNearestFilter:()=>Uu,NeutralToneMapping:()=>Sa,NeverCompare:()=>Bf,NeverDepth:()=>uo,NeverStencilFunc:()=>x0,NoBlending:()=>ti,NoColorSpace:()=>bi,NoNormalPacking:()=>o0,NoToneMapping:()=>zn,NormalAnimationBlendMode:()=>sc,NormalBlending:()=>rs,NormalGAPacking:()=>c0,NormalRGPacking:()=>l0,NotEqualCompare:()=>Gf,NotEqualDepth:()=>yo,NotEqualStencilFunc:()=>M0,NumberKeyframeTrack:()=>ms,Object3D:()=>ht,ObjectLoader:()=>Wh,ObjectSpaceNormalMap:()=>Of,OctahedronGeometry:()=>fs,OneFactor:()=>_f,OneMinusConstantAlphaFactor:()=>If,OneMinusConstantColorFactor:()=>Cf,OneMinusDstAlphaFactor:()=>wf,OneMinusDstColorFactor:()=>Tf,OneMinusSrcAlphaFactor:()=>ho,OneMinusSrcColorFactor:()=>vf,OrthographicCamera:()=>bs,PCFShadowMap:()=>vs,PCFSoftShadowMap:()=>df,PMREMGenerator:()=>uc,Path:()=>Qs,PerspectiveCamera:()=>Pt,Plane:()=>qn,PlaneGeometry:()=>Bi,PlaneHelper:()=>bu,PointLight:()=>rr,PointLightHelper:()=>du,Points:()=>ki,PointsMaterial:()=>ia,PolarGridHelper:()=>mu,PolyhedronGeometry:()=>Oi,PositionalAudio:()=>$h,PropertyBinding:()=>ft,PropertyMixer:()=>bl,QuadraticBezierCurve:()=>la,QuadraticBezierCurve3:()=>ca,Quaternion:()=>Et,QuaternionKeyframeTrack:()=>gs,QuaternionLinearInterpolant:()=>ol,R11_EAC_Format:()=>Ul,RED_GREEN_RGTC2_Format:()=>Na,RED_RGTC1_Format:()=>tc,REVISION:()=>cf,RG11_EAC_Format:()=>Da,RGBADepthPacking:()=>s0,RGBAFormat:()=>cn,RGBAIntegerFormat:()=>Al,RGBA_ASTC_10x10_Format:()=>$l,RGBA_ASTC_10x5_Format:()=>ql,RGBA_ASTC_10x6_Format:()=>Yl,RGBA_ASTC_10x8_Format:()=>Zl,RGBA_ASTC_12x10_Format:()=>Jl,RGBA_ASTC_12x12_Format:()=>Kl,RGBA_ASTC_4x4_Format:()=>Ol,RGBA_ASTC_5x4_Format:()=>Bl,RGBA_ASTC_5x5_Format:()=>zl,RGBA_ASTC_6x5_Format:()=>Vl,RGBA_ASTC_6x6_Format:()=>Hl,RGBA_ASTC_8x5_Format:()=>Gl,RGBA_ASTC_8x6_Format:()=>Wl,RGBA_ASTC_8x8_Format:()=>Xl,RGBA_BPTC_Format:()=>jl,RGBA_ETC2_EAC_Format:()=>Nl,RGBA_PVRTC_2BPPV1_Format:()=>Pl,RGBA_PVRTC_4BPPV1_Format:()=>Il,RGBA_S3TC_DXT1_Format:()=>Ia,RGBA_S3TC_DXT3_Format:()=>Pa,RGBA_S3TC_DXT5_Format:()=>La,RGBDepthPacking:()=>r0,RGBFormat:()=>Vu,RGBIntegerFormat:()=>e0,RGB_BPTC_SIGNED_Format:()=>Ql,RGB_BPTC_UNSIGNED_Format:()=>ec,RGB_ETC1_Format:()=>Ll,RGB_ETC2_Format:()=>Dl,RGB_PVRTC_2BPPV1_Format:()=>Rl,RGB_PVRTC_4BPPV1_Format:()=>Cl,RGB_S3TC_DXT1_Format:()=>Ra,RGDepthPacking:()=>a0,RGFormat:()=>Gi,RGIntegerFormat:()=>El,RawShaderMaterial:()=>da,Ray:()=>Ni,Raycaster:()=>Ma,RectAreaLight:()=>ul,RedFormat:()=>Ms,RedIntegerFormat:()=>Ca,ReinhardToneMapping:()=>Iu,RenderTarget:()=>jr,RenderTarget3D:()=>Qh,RepeatWrapping:()=>Gr,ReplaceStencilOp:()=>u0,ReverseSubtractEquation:()=>mf,RingGeometry:()=>tr,SIGNED_R11_EAC_Format:()=>Fl,SIGNED_RED_GREEN_RGTC2_Format:()=>ic,SIGNED_RED_RGTC1_Format:()=>nc,SIGNED_RG11_EAC_Format:()=>kl,SRGBColorSpace:()=>mn,SRGBTransfer:()=>ut,Scene:()=>$s,ShaderChunk:()=>nt,ShaderLib:()=>ri,ShaderMaterial:()=>At,ShadowMaterial:()=>Ko,Shape:()=>di,ShapeGeometry:()=>qo,ShapePath:()=>wu,ShapeUtils:()=>On,ShortType:()=>ku,Skeleton:()=>Eo,SkeletonHelper:()=>uu,SkinnedMesh:()=>To,Source:()=>Zn,Sphere:()=>Ht,SphereGeometry:()=>ps,Spherical:()=>ru,SphericalHarmonics3:()=>_a,SplineCurve:()=>ha,SpotLight:()=>cl,SpotLightHelper:()=>hu,Sprite:()=>wo,SpriteMaterial:()=>ta,SrcAlphaFactor:()=>co,SrcAlphaSaturateFactor:()=>Ef,SrcColorFactor:()=>bf,StaticCopyUsage:()=>R0,StaticDrawUsage:()=>$r,StaticReadUsage:()=>E0,StereoCamera:()=>Yh,StreamCopyUsage:()=>P0,StreamDrawUsage:()=>T0,StreamReadUsage:()=>C0,StringKeyframeTrack:()=>yi,SubtractEquation:()=>pf,SubtractiveBlending:()=>Au,TOUCH:()=>qm,TangentSpaceNormalMap:()=>_i,TetrahedronGeometry:()=>Yo,Texture:()=>Dt,TextureLoader:()=>Gh,TextureUtils:()=>Tu,Timer:()=>yl,TimestampQuery:()=>D0,TorusGeometry:()=>nr,TorusKnotGeometry:()=>Zo,Triangle:()=>Yn,TriangleFanDrawMode:()=>i0,TriangleStripDrawMode:()=>n0,TrianglesDrawMode:()=>t0,TubeGeometry:()=>$o,UVMapping:()=>Ml,Uint16BufferAttribute:()=>Qr,Uint32BufferAttribute:()=>ea,Uint8BufferAttribute:()=>Th,Uint8ClampedBufferAttribute:()=>Eh,Uniform:()=>eu,UniformsGroup:()=>tu,UniformsLib:()=>xe,UniformsUtils:()=>oc,UnsignedByteType:()=>_n,UnsignedInt101111Type:()=>Bu,UnsignedInt248Type:()=>dr,UnsignedInt5999Type:()=>Ou,UnsignedIntType:()=>Ln,UnsignedShort4444Type:()=>Sl,UnsignedShort5551Type:()=>Tl,UnsignedShortType:()=>ur,VSMShadowMap:()=>or,Vector2:()=>J,Vector3:()=>I,Vector4:()=>pt,VectorKeyframeTrack:()=>xs,VideoFrameTexture:()=>Lh,VideoTexture:()=>Io,WebGL3DRenderTarget:()=>Mh,WebGLArrayRenderTarget:()=>vh,WebGLCoordinateSystem:()=>wn,WebGLCubeRenderTarget:()=>dc,WebGLRenderTarget:()=>hn,WebGLRenderer:()=>fc,WebGLUtils:()=>Eg,WebGPUCoordinateSystem:()=>os,WebXRController:()=>Ys,WireframeGeometry:()=>Jo,WrapAroundEnding:()=>qr,ZeroCurvatureEnding:()=>is,ZeroFactor:()=>yf,ZeroSlopeEnding:()=>ss,ZeroStencilOp:()=>h0,createCanvasElement:()=>Xf,error:()=>Re,getConsoleFunction:()=>B0,log:()=>Kr,setConsoleFunction:()=>O0,warn:()=>ue,warnOnce:()=>bo});var cf="184",Xm={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},qm={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},hf=0,Eu=1,uf=2,Ym=3,Zm=0,vs=1,df=2,or=3,fi=0,jt=1,tn=2,ti=0,rs=1,lr=2,Au=3,Cu=4,ff=5,$m=6,Di=100,pf=101,mf=102,gf=103,xf=104,yf=200,_f=201,bf=202,vf=203,co=204,ho=205,Mf=206,wf=207,Sf=208,Tf=209,Ef=210,Af=211,Cf=212,Rf=213,If=214,uo=0,fo=1,po=2,as=3,mo=4,go=5,xo=6,yo=7,wa=0,Pf=1,Lf=2,zn=0,Ru=1,Iu=2,Pu=3,Lu=4,Du=5,Nu=6,Sa=7,yh="attached",Df="detached",Ml=300,ni=301,Vi=302,Ta=303,Ea=304,cr=306,Gr=1e3,xn=1001,Wr=1002,Lt=1003,Uu=1004,Jm=1004,hr=1005,Km=1005,xt=1006,Aa=1007,jm=1007,ii=1008,Qm=1008,_n=1009,Fu=1010,ku=1011,ur=1012,wl=1013,Ln=1014,ln=1015,si=1016,Sl=1017,Tl=1018,dr=1020,Ou=35902,Bu=35899,zu=1021,Vu=1022,cn=1023,Jn=1026,Hi=1027,Ms=1028,Ca=1029,Gi=1030,El=1031,e0=1032,Al=1033,Ra=33776,Ia=33777,Pa=33778,La=33779,Cl=35840,Rl=35841,Il=35842,Pl=35843,Ll=36196,Dl=37492,Nl=37496,Ul=37488,Fl=37489,Da=37490,kl=37491,Ol=37808,Bl=37809,zl=37810,Vl=37811,Hl=37812,Gl=37813,Wl=37814,Xl=37815,ql=37816,Yl=37817,Zl=37818,$l=37819,Jl=37820,Kl=37821,jl=36492,Ql=36494,ec=36495,tc=36283,nc=36284,Na=36285,ic=36286,Nf=2200,Uf=2201,Ff=2202,Xr=2300,_o=2301,ro=2302,_h=2303,is=2400,ss=2401,qr=2402,sc=2500,Hu=2501,t0=0,n0=1,i0=2,kf=3200,s0=3201,r0=3202,a0=3203,_i=0,Of=1,bi="",mn="srgb",Yr="srgb-linear",Zr="linear",ut="srgb",o0="",l0="rg",c0="ga",h0=0,ns=7680,u0=7681,d0=7682,f0=7683,p0=34055,m0=34056,g0=5386,x0=512,y0=513,_0=514,b0=515,v0=516,M0=517,w0=518,bh=519,Bf=512,zf=513,Vf=514,rc=515,Hf=516,Gf=517,ac=518,Wf=519,$r=35044,S0=35048,T0=35040,E0=35045,A0=35049,C0=35041,R0=35046,I0=35050,P0=35042,L0="100",Gu="300 es",wn=2e3,os=2001,D0={COMPUTE:"compute",RENDER:"render"},N0={PERSPECTIVE:"perspective",LINEAR:"linear",FLAT:"flat"},U0={NORMAL:"normal",CENTROID:"centroid",SAMPLE:"sample",FIRST:"first",EITHER:"either"},F0={TEXTURE_COMPARE:"depthTextureCompare"};function fx(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var px={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};function Vr(i,e){return new px[i](e)}function k0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Jr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Xf(){let i=Jr("canvas");return i.style.display="block",i}var Fp={},ls=null;function O0(i){ls=i}function B0(){return ls}function Kr(...i){let e="THREE."+i.shift();ls?ls("log",e,...i):console.log(e,...i)}function z0(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ue(...i){i=z0(i);let e="THREE."+i.shift();if(ls)ls("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Re(...i){i=z0(i);let e="THREE."+i.shift();if(ls)ls("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function bo(...i){let e=i.join(" ");e in Fp||(Fp[e]=!0,ue(...i))}function V0(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var H0={[uo]:fo,[po]:xo,[mo]:yo,[as]:go,[fo]:uo,[xo]:po,[yo]:mo,[go]:as},Sn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],kp=1234567,Hs=Math.PI/180,Gs=180/Math.PI;function Pn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(rn[i&255]+rn[i>>8&255]+rn[i>>16&255]+rn[i>>24&255]+"-"+rn[e&255]+rn[e>>8&255]+"-"+rn[e>>16&15|64]+rn[e>>24&255]+"-"+rn[t&63|128]+rn[t>>8&255]+"-"+rn[t>>16&255]+rn[t>>24&255]+rn[n&255]+rn[n>>8&255]+rn[n>>16&255]+rn[n>>24&255]).toLowerCase()}function Ve(i,e,t){return Math.max(e,Math.min(t,i))}function qf(i,e){return(i%e+e)%e}function mx(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function gx(i,e,t){return i!==e?(t-i)/(e-i):0}function ao(i,e,t){return(1-t)*i+t*e}function xx(i,e,t,n){return ao(i,e,1-Math.exp(-t*n))}function yx(i,e=1){return e-Math.abs(qf(i,e*2)-e)}function _x(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function bx(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function vx(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Mx(i,e){return i+Math.random()*(e-i)}function wx(i){return i*(.5-Math.random())}function Sx(i){i!==void 0&&(kp=i);let e=kp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Tx(i){return i*Hs}function Ex(i){return i*Gs}function Ax(i){return(i&i-1)===0&&i!==0}function Cx(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Rx(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Ix(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),d=r((e-n)/2),u=a((e-n)/2),f=r((n-e)/2),p=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*d,l*u,o*c);break;case"YZY":i.set(l*u,o*h,l*d,o*c);break;case"ZXZ":i.set(l*d,l*u,o*h,o*c);break;case"XZX":i.set(o*h,l*p,l*f,o*c);break;case"YXY":i.set(l*f,o*h,l*p,o*c);break;case"ZYZ":i.set(l*p,l*f,o*h,o*c);break;default:ue("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function gn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Qe(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var G0={DEG2RAD:Hs,RAD2DEG:Gs,generateUUID:Pn,clamp:Ve,euclideanModulo:qf,mapLinear:mx,inverseLerp:gx,lerp:ao,damp:xx,pingpong:yx,smoothstep:_x,smootherstep:bx,randInt:vx,randFloat:Mx,randFloatSpread:wx,seededRandom:Sx,degToRad:Tx,radToDeg:Ex,isPowerOfTwo:Ax,ceilPowerOfTwo:Cx,floorPowerOfTwo:Rx,setQuaternionFromProperEuler:Ix,normalize:Qe,denormalize:gn},J=class i{static{i.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ve(this.x,e.x,t.x),this.y=Ve(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ve(this.x,e,t),this.y=Ve(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ve(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ve(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Et=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[a+0],f=r[a+1],p=r[a+2],x=r[a+3];if(d!==x||l!==u||c!==f||h!==p){let m=l*u+c*f+h*p+d*x;m<0&&(u=-u,f=-f,p=-p,x=-x,m=-m);let g=1-o;if(m<.9995){let y=Math.acos(m),_=Math.sin(y);g=Math.sin(g*y)/_,o=Math.sin(o*y)/_,l=l*g+u*o,c=c*g+f*o,h=h*g+p*o,d=d*g+x*o}else{l=l*g+u*o,c=c*g+f*o,h=h*g+p*o,d=d*g+x*o;let y=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=y,c*=y,h*=y,d*=y}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[a],u=r[a+1],f=r[a+2],p=r[a+3];return e[t]=o*p+h*d+l*f-c*u,e[t+1]=l*p+h*u+c*d-o*f,e[t+2]=c*p+h*f+o*u-l*d,e[t+3]=h*p-o*d-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(r/2),u=l(n/2),f=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"YXZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"ZXY":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"ZYX":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"YZX":this._x=u*h*d+c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d-u*f*p;break;case"XZY":this._x=u*h*d-c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d+u*f*p;break;default:ue("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=n+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ve(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class i{static{i.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Op.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Op.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ve(this.x,e.x,t.x),this.y=Ve(this.y,e.y,t.y),this.z=Ve(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ve(this.x,e,t),this.y=Ve(this.y,e,t),this.z=Ve(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ve(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return dd.copy(this).projectOnVector(e),this.sub(dd)}reflect(e){return this.sub(dd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ve(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},dd=new I,Op=new Et,qe=class i{static{i.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],p=n[8],x=s[0],m=s[3],g=s[6],y=s[1],_=s[4],v=s[7],S=s[2],w=s[5],C=s[8];return r[0]=a*x+o*y+l*S,r[3]=a*m+o*_+l*w,r[6]=a*g+o*v+l*C,r[1]=c*x+h*y+d*S,r[4]=c*m+h*_+d*w,r[7]=c*g+h*v+d*C,r[2]=u*x+f*y+p*S,r[5]=u*m+f*_+p*w,r[8]=u*g+f*v+p*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,p=t*d+n*u+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=d*x,e[1]=(s*c-h*n)*x,e[2]=(o*n-s*a)*x,e[3]=u*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-o*t)*x,e[6]=f*x,e[7]=(n*l-c*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(fd.makeScale(e,t)),this}rotate(e){return this.premultiply(fd.makeRotation(-e)),this}translate(e,t){return this.premultiply(fd.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},fd=new qe,Bp=new qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),zp=new qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Px(){let i={enabled:!0,workingColorSpace:Yr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ut&&(s.r=Li(s.r),s.g=Li(s.g),s.b=Li(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ut&&(s.r=Hr(s.r),s.g=Hr(s.g),s.b=Hr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===bi?Zr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return bo("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return bo("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Yr]:{primaries:e,whitePoint:n,transfer:Zr,toXYZ:Bp,fromXYZ:zp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:mn},outputColorSpaceConfig:{drawingBufferColorSpace:mn}},[mn]:{primaries:e,whitePoint:n,transfer:ut,toXYZ:Bp,fromXYZ:zp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:mn}}}),i}var st=Px();function Li(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Hr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var vr,vo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{vr===void 0&&(vr=Jr("canvas")),vr.width=e.width,vr.height=e.height;let s=vr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=vr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Jr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Li(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Li(t[n]/255)*255):t[n]=Li(t[n]);return{data:t,width:e.width,height:e.height}}else return ue("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Lx=0,Zn=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Lx++}),this.uuid=Pn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(pd(s[a].image)):r.push(pd(s[a]))}else r=pd(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function pd(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?vo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ue("Texture: Unable to serialize Texture."),{})}var Dx=0,md=new I,Dt=class i extends Sn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=xn,s=xn,r=xt,a=ii,o=cn,l=_n,c=i.DEFAULT_ANISOTROPY,h=bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Dx++}),this.uuid=Pn(),this.name="",this.source=new Zn(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new J(0,0),this.repeat=new J(1,1),this.center=new J(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(md).x}get height(){return this.source.getSize(md).y}get depth(){return this.source.getSize(md).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){ue(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ue(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ml)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Gr:e.x=e.x-Math.floor(e.x);break;case xn:e.x=e.x<0?0:1;break;case Wr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Gr:e.y=e.y-Math.floor(e.y);break;case xn:e.y=e.y<0?0:1;break;case Wr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Dt.DEFAULT_IMAGE=null;Dt.DEFAULT_MAPPING=Ml;Dt.DEFAULT_ANISOTROPY=1;var pt=class i{static{i.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,v=(f+1)/2,S=(g+1)/2,w=(h+u)/4,C=(d+x)/4,b=(p+m)/4;return _>v&&_>S?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=w/n,r=C/n):v>S?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=w/s,r=b/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=C/r,s=b/r),this.set(n,s,r,t),this}let y=Math.sqrt((m-p)*(m-p)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(d-x)/y,this.z=(u-h)/y,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ve(this.x,e.x,t.x),this.y=Ve(this.y,e.y,t.y),this.z=Ve(this.z,e.z,t.z),this.w=Ve(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ve(this.x,e,t),this.y=Ve(this.y,e,t),this.z=Ve(this.z,e,t),this.w=Ve(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ve(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},jr=class extends Sn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new pt(0,0,e,t),this.scissorTest=!1,this.viewport=new pt(0,0,e,t),this.textures=[];let s={width:e,height:t,depth:n.depth},r=new Dt(s),a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:xt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Zn(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this.multiview=e.multiview,this}dispose(){this.dispatchEvent({type:"dispose"})}},hn=class extends jr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ws=class extends Dt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Lt,this.minFilter=Lt,this.wrapR=xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},vh=class extends hn{constructor(e=1,t=1,n=1,s={}){super(e,t,s),this.isWebGLArrayRenderTarget=!0,this.depth=n,this.texture=new Ws(null,e,t,n),this._setTextureOptions(s),this.texture.isRenderTargetTexture=!0}},Xs=class extends Dt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Lt,this.minFilter=Lt,this.wrapR=xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Mh=class extends hn{constructor(e=1,t=1,n=1,s={}){super(e,t,s),this.isWebGL3DRenderTarget=!0,this.depth=n,this.texture=new Xs(null,e,t,n),this._setTextureOptions(s),this.texture.isRenderTargetTexture=!0}},Oe=class i{static{i.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,l,c,h,d,u,f,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,d,u,f,p,x,m)}set(e,t,n,s,r,a,o,l,c,h,d,u,f,p,x,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=d,g[14]=u,g[3]=f,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinant()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinant()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Mr.setFromMatrixColumn(e,0).length(),r=1/Mr.setFromMatrixColumn(e,1).length(),a=1/Mr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=a*h,f=a*d,p=o*h,x=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=f+p*c,t[5]=u-x*c,t[9]=-o*l,t[2]=x-u*c,t[6]=p+f*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,f=l*d,p=c*h,x=c*d;t[0]=u+x*o,t[4]=p*o-f,t[8]=a*c,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=f*o-p,t[6]=x+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,f=l*d,p=c*h,x=c*d;t[0]=u-x*o,t[4]=-a*d,t[8]=p+f*o,t[1]=f+p*o,t[5]=a*h,t[9]=x-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,f=a*d,p=o*h,x=o*d;t[0]=l*h,t[4]=p*c-f,t[8]=u*c+x,t[1]=l*d,t[5]=x*c+u,t[9]=f*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,f=a*c,p=o*l,x=o*c;t[0]=l*h,t[4]=x-u*d,t[8]=p*d+f,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*d+p,t[10]=u-x*d}else if(e.order==="XZY"){let u=a*l,f=a*c,p=o*l,x=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+x,t[5]=a*h,t[9]=f*d-p,t[2]=p*d-f,t[6]=o*h,t[10]=x*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Nx,e,Ux)}lookAt(e,t,n){let s=this.elements;return Rn.subVectors(e,t),Rn.lengthSq()===0&&(Rn.z=1),Rn.normalize(),$i.crossVectors(n,Rn),$i.lengthSq()===0&&(Math.abs(n.z)===1?Rn.x+=1e-4:Rn.z+=1e-4,Rn.normalize(),$i.crossVectors(n,Rn)),$i.normalize(),Rc.crossVectors(Rn,$i),s[0]=$i.x,s[4]=Rc.x,s[8]=Rn.x,s[1]=$i.y,s[5]=Rc.y,s[9]=Rn.y,s[2]=$i.z,s[6]=Rc.z,s[10]=Rn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],p=n[2],x=n[6],m=n[10],g=n[14],y=n[3],_=n[7],v=n[11],S=n[15],w=s[0],C=s[4],b=s[8],E=s[12],P=s[1],R=s[5],D=s[9],O=s[13],G=s[2],U=s[6],B=s[10],z=s[14],Q=s[3],ne=s[7],me=s[11],ye=s[15];return r[0]=a*w+o*P+l*G+c*Q,r[4]=a*C+o*R+l*U+c*ne,r[8]=a*b+o*D+l*B+c*me,r[12]=a*E+o*O+l*z+c*ye,r[1]=h*w+d*P+u*G+f*Q,r[5]=h*C+d*R+u*U+f*ne,r[9]=h*b+d*D+u*B+f*me,r[13]=h*E+d*O+u*z+f*ye,r[2]=p*w+x*P+m*G+g*Q,r[6]=p*C+x*R+m*U+g*ne,r[10]=p*b+x*D+m*B+g*me,r[14]=p*E+x*O+m*z+g*ye,r[3]=y*w+_*P+v*G+S*Q,r[7]=y*C+_*R+v*U+S*ne,r[11]=y*b+_*D+v*B+S*me,r[15]=y*E+_*O+v*z+S*ye,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],f=e[14],p=e[3],x=e[7],m=e[11],g=e[15],y=l*f-c*u,_=o*f-c*d,v=o*u-l*d,S=a*f-c*h,w=a*u-l*h,C=a*d-o*h;return t*(x*y-m*_+g*v)-n*(p*y-m*S+g*w)+s*(p*_-x*S+g*C)-r*(p*v-x*w+m*C)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],f=e[11],p=e[12],x=e[13],m=e[14],g=e[15],y=t*o-n*a,_=t*l-s*a,v=t*c-r*a,S=n*l-s*o,w=n*c-r*o,C=s*c-r*l,b=h*x-d*p,E=h*m-u*p,P=h*g-f*p,R=d*m-u*x,D=d*g-f*x,O=u*g-f*m,G=y*O-_*D+v*R+S*P-w*E+C*b;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/G;return e[0]=(o*O-l*D+c*R)*U,e[1]=(s*D-n*O-r*R)*U,e[2]=(x*C-m*w+g*S)*U,e[3]=(u*w-d*C-f*S)*U,e[4]=(l*P-a*O-c*E)*U,e[5]=(t*O-s*P+r*E)*U,e[6]=(m*v-p*C-g*_)*U,e[7]=(h*C-u*v+f*_)*U,e[8]=(a*D-o*P+c*b)*U,e[9]=(n*P-t*D-r*b)*U,e[10]=(p*w-x*v+g*y)*U,e[11]=(d*v-h*w-f*y)*U,e[12]=(o*E-a*R-l*b)*U,e[13]=(t*R-n*E+s*b)*U,e[14]=(x*_-p*S-m*y)*U,e[15]=(h*S-d*_+u*y)*U,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,p=r*d,x=a*h,m=a*d,g=o*d,y=l*c,_=l*h,v=l*d,S=n.x,w=n.y,C=n.z;return s[0]=(1-(x+g))*S,s[1]=(f+v)*S,s[2]=(p-_)*S,s[3]=0,s[4]=(f-v)*w,s[5]=(1-(u+g))*w,s[6]=(m+y)*w,s[7]=0,s[8]=(p+_)*C,s[9]=(m-y)*C,s[10]=(1-(u+x))*C,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinant();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Mr.set(s[0],s[1],s[2]).length(),o=Mr.set(s[4],s[5],s[6]).length(),l=Mr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Gn.copy(this);let c=1/a,h=1/o,d=1/l;return Gn.elements[0]*=c,Gn.elements[1]*=c,Gn.elements[2]*=c,Gn.elements[4]*=h,Gn.elements[5]*=h,Gn.elements[6]*=h,Gn.elements[8]*=d,Gn.elements[9]*=d,Gn.elements[10]*=d,t.setFromRotationMatrix(Gn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=wn,l=!1){let c=this.elements,h=2*r/(t-e),d=2*r/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s),p,x;if(l)p=r/(a-r),x=a*r/(a-r);else if(o===wn)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===os)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=wn,l=!1){let c=this.elements,h=2/(t-e),d=2/(n-s),u=-(t+e)/(t-e),f=-(n+s)/(n-s),p,x;if(l)p=1/(a-r),x=a/(a-r);else if(o===wn)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===os)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Mr=new I,Gn=new Oe,Nx=new I(0,0,0),Ux=new I(1,1,1),$i=new I,Rc=new I,Rn=new I,Vp=new Oe,Hp=new Et,un=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Ve(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ve(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ve(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ve(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ve(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Ve(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:ue("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Vp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Vp,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Hp.setFromEuler(this),this.setFromQuaternion(Hp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};un.DEFAULT_ORDER="XYZ";var qs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Fx=0,Gp=new I,wr=new Et,Ti=new Oe,Ic=new I,Xa=new I,kx=new I,Ox=new Et,Wp=new I(1,0,0),Xp=new I(0,1,0),qp=new I(0,0,1),Yp={type:"added"},Bx={type:"removed"},Sr={type:"childadded",child:null},gd={type:"childremoved",child:null},ht=class i extends Sn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Fx++}),this.uuid=Pn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new I,t=new un,n=new Et,s=new I(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Oe},normalMatrix:{value:new qe}}),this.matrix=new Oe,this.matrixWorld=new Oe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new qs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return wr.setFromAxisAngle(e,t),this.quaternion.multiply(wr),this}rotateOnWorldAxis(e,t){return wr.setFromAxisAngle(e,t),this.quaternion.premultiply(wr),this}rotateX(e){return this.rotateOnAxis(Wp,e)}rotateY(e){return this.rotateOnAxis(Xp,e)}rotateZ(e){return this.rotateOnAxis(qp,e)}translateOnAxis(e,t){return Gp.copy(e).applyQuaternion(this.quaternion),this.position.add(Gp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Wp,e)}translateY(e){return this.translateOnAxis(Xp,e)}translateZ(e){return this.translateOnAxis(qp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ti.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ic.copy(e):Ic.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Xa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ti.lookAt(Xa,Ic,this.up):Ti.lookAt(Ic,Xa,this.up),this.quaternion.setFromRotationMatrix(Ti),s&&(Ti.extractRotation(s.matrixWorld),wr.setFromRotationMatrix(Ti),this.quaternion.premultiply(wr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Re("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Yp),Sr.child=e,this.dispatchEvent(Sr),Sr.child=null):Re("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Bx),gd.child=e,this.dispatchEvent(gd),gd.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ti.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ti.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ti),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Yp),Sr.child=e,this.dispatchEvent(Sr),Sr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xa,e,kx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xa,Ox,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),this.static!==!1&&(s.static=this.static),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),f=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};ht.DEFAULT_UP=new I(0,1,0);ht.DEFAULT_MATRIX_AUTO_UPDATE=!0;ht.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var kn=class extends ht{constructor(){super(),this.isGroup=!0,this.type="Group"}},zx={type:"move"},Ys=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new kn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new kn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new kn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&u>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(zx)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new kn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},W0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ji={h:0,s:0,l:0},Pc={h:0,s:0,l:0};function xd(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ie=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=mn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=st.workingColorSpace){return this.r=e,this.g=t,this.b=n,st.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=st.workingColorSpace){if(e=qf(e,1),t=Ve(t,0,1),n=Ve(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=xd(a,r,e+1/3),this.g=xd(a,r,e),this.b=xd(a,r,e-1/3)}return st.colorSpaceToWorking(this,s),this}setStyle(e,t=mn){function n(r){r!==void 0&&parseFloat(r)<1&&ue("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ue("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);ue("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=mn){let n=W0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ue("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Li(e.r),this.g=Li(e.g),this.b=Li(e.b),this}copyLinearToSRGB(e){return this.r=Hr(e.r),this.g=Hr(e.g),this.b=Hr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=mn){return st.workingToColorSpace(an.copy(this),e),Math.round(Ve(an.r*255,0,255))*65536+Math.round(Ve(an.g*255,0,255))*256+Math.round(Ve(an.b*255,0,255))}getHexString(e=mn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.workingToColorSpace(an.copy(this),t);let n=an.r,s=an.g,r=an.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=st.workingColorSpace){return st.workingToColorSpace(an.copy(this),t),e.r=an.r,e.g=an.g,e.b=an.b,e}getStyle(e=mn){st.workingToColorSpace(an.copy(this),e);let t=an.r,n=an.g,s=an.b;return e!==mn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ji),this.setHSL(Ji.h+e,Ji.s+t,Ji.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ji),e.getHSL(Pc);let n=ao(Ji.h,Pc.h,t),s=ao(Ji.s,Pc.s,t),r=ao(Ji.l,Pc.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},an=new ie;ie.NAMES=W0;var Mo=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ie(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Zs=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new ie(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},$s=class extends ht{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new un,this.environmentIntensity=1,this.environmentRotation=new un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Wn=new I,Ei=new I,yd=new I,Ai=new I,Tr=new I,Er=new I,Zp=new I,_d=new I,bd=new I,vd=new I,Md=new pt,wd=new pt,Sd=new pt,Yn=class i{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Wn.subVectors(e,t),s.cross(Wn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Wn.subVectors(s,t),Ei.subVectors(n,t),yd.subVectors(e,t);let a=Wn.dot(Wn),o=Wn.dot(Ei),l=Wn.dot(yd),c=Ei.dot(Ei),h=Ei.dot(yd),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,p=(a*h-o*l)*u;return r.set(1-f-p,p,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ai)===null?!1:Ai.x>=0&&Ai.y>=0&&Ai.x+Ai.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Ai)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ai.x),l.addScaledVector(a,Ai.y),l.addScaledVector(o,Ai.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Md.setScalar(0),wd.setScalar(0),Sd.setScalar(0),Md.fromBufferAttribute(e,t),wd.fromBufferAttribute(e,n),Sd.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Md,r.x),a.addScaledVector(wd,r.y),a.addScaledVector(Sd,r.z),a}static isFrontFacing(e,t,n,s){return Wn.subVectors(n,t),Ei.subVectors(e,t),Wn.cross(Ei).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Wn.subVectors(this.c,this.b),Ei.subVectors(this.a,this.b),Wn.cross(Ei).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Tr.subVectors(s,n),Er.subVectors(r,n),_d.subVectors(e,n);let l=Tr.dot(_d),c=Er.dot(_d);if(l<=0&&c<=0)return t.copy(n);bd.subVectors(e,s);let h=Tr.dot(bd),d=Er.dot(bd);if(h>=0&&d<=h)return t.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(Tr,a);vd.subVectors(e,r);let f=Tr.dot(vd),p=Er.dot(vd);if(p>=0&&f<=p)return t.copy(r);let x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Er,o);let m=h*p-f*d;if(m<=0&&d-h>=0&&f-p>=0)return Zp.subVectors(r,s),o=(d-h)/(d-h+(f-p)),t.copy(s).addScaledVector(Zp,o);let g=1/(m+x+u);return a=x*g,o=u*g,t.copy(n).addScaledVector(Tr,a).addScaledVector(Er,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Xt=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Xn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Xn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Xn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Xn):Xn.fromBufferAttribute(r,a),Xn.applyMatrix4(e.matrixWorld),this.expandByPoint(Xn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Lc.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Lc.copy(n.boundingBox)),Lc.applyMatrix4(e.matrixWorld),this.union(Lc)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Xn),Xn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(qa),Dc.subVectors(this.max,qa),Ar.subVectors(e.a,qa),Cr.subVectors(e.b,qa),Rr.subVectors(e.c,qa),Ki.subVectors(Cr,Ar),ji.subVectors(Rr,Cr),Rs.subVectors(Ar,Rr);let t=[0,-Ki.z,Ki.y,0,-ji.z,ji.y,0,-Rs.z,Rs.y,Ki.z,0,-Ki.x,ji.z,0,-ji.x,Rs.z,0,-Rs.x,-Ki.y,Ki.x,0,-ji.y,ji.x,0,-Rs.y,Rs.x,0];return!Td(t,Ar,Cr,Rr,Dc)||(t=[1,0,0,0,1,0,0,0,1],!Td(t,Ar,Cr,Rr,Dc))?!1:(Nc.crossVectors(Ki,ji),t=[Nc.x,Nc.y,Nc.z],Td(t,Ar,Cr,Rr,Dc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Xn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Xn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ci),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ci=[new I,new I,new I,new I,new I,new I,new I,new I],Xn=new I,Lc=new Xt,Ar=new I,Cr=new I,Rr=new I,Ki=new I,ji=new I,Rs=new I,qa=new I,Dc=new I,Nc=new I,Is=new I;function Td(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Is.fromArray(i,r);let o=s.x*Math.abs(Is.x)+s.y*Math.abs(Is.y)+s.z*Math.abs(Is.z),l=e.dot(Is),c=t.dot(Is),h=n.dot(Is);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Pi=Vx();function Vx(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function Mn(i){Math.abs(i)>65504&&ue("DataUtils.toHalfFloat(): Value out of range."),i=Ve(i,-65504,65504),Pi.floatView[0]=i;let e=Pi.uint32View[0],t=e>>23&511;return Pi.baseTable[t]+((e&8388607)>>Pi.shiftTable[t])}function io(i){let e=i>>10;return Pi.uint32View[0]=Pi.mantissaTable[Pi.offsetTable[e]+(i&1023)]+Pi.exponentTable[e],Pi.floatView[0]}var wh=class{static toHalfFloat(e){return Mn(e)}static fromHalfFloat(e){return io(e)}},Vt=new I,Uc=new J,Hx=0,Je=class extends Sn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Hx++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=$r,this.updateRanges=[],this.gpuType=ln,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Uc.fromBufferAttribute(this,t),Uc.applyMatrix3(e),this.setXY(t,Uc.x,Uc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix3(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix4(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyNormalMatrix(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.transformDirection(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=gn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Qe(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=gn(t,this.array)),t}setX(e,t){return this.normalized&&(t=Qe(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=gn(t,this.array)),t}setY(e,t){return this.normalized&&(t=Qe(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=gn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Qe(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=gn(t,this.array)),t}setW(e,t){return this.normalized&&(t=Qe(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Qe(t,this.array),n=Qe(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Qe(t,this.array),n=Qe(n,this.array),s=Qe(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Qe(t,this.array),n=Qe(n,this.array),s=Qe(s,this.array),r=Qe(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==$r&&(e.usage=this.usage),e}dispose(){this.dispatchEvent({type:"dispose"})}},Sh=class extends Je{constructor(e,t,n){super(new Int8Array(e),t,n)}},Th=class extends Je{constructor(e,t,n){super(new Uint8Array(e),t,n)}},Eh=class extends Je{constructor(e,t,n){super(new Uint8ClampedArray(e),t,n)}},Ah=class extends Je{constructor(e,t,n){super(new Int16Array(e),t,n)}},Qr=class extends Je{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Ch=class extends Je{constructor(e,t,n){super(new Int32Array(e),t,n)}},ea=class extends Je{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Rh=class extends Je{constructor(e,t,n){super(new Uint16Array(e),t,n),this.isFloat16BufferAttribute=!0}getX(e){let t=io(this.array[e*this.itemSize]);return this.normalized&&(t=gn(t,this.array)),t}setX(e,t){return this.normalized&&(t=Qe(t,this.array)),this.array[e*this.itemSize]=Mn(t),this}getY(e){let t=io(this.array[e*this.itemSize+1]);return this.normalized&&(t=gn(t,this.array)),t}setY(e,t){return this.normalized&&(t=Qe(t,this.array)),this.array[e*this.itemSize+1]=Mn(t),this}getZ(e){let t=io(this.array[e*this.itemSize+2]);return this.normalized&&(t=gn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Qe(t,this.array)),this.array[e*this.itemSize+2]=Mn(t),this}getW(e){let t=io(this.array[e*this.itemSize+3]);return this.normalized&&(t=gn(t,this.array)),t}setW(e,t){return this.normalized&&(t=Qe(t,this.array)),this.array[e*this.itemSize+3]=Mn(t),this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Qe(t,this.array),n=Qe(n,this.array)),this.array[e+0]=Mn(t),this.array[e+1]=Mn(n),this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Qe(t,this.array),n=Qe(n,this.array),s=Qe(s,this.array)),this.array[e+0]=Mn(t),this.array[e+1]=Mn(n),this.array[e+2]=Mn(s),this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Qe(t,this.array),n=Qe(n,this.array),s=Qe(s,this.array),r=Qe(r,this.array)),this.array[e+0]=Mn(t),this.array[e+1]=Mn(n),this.array[e+2]=Mn(s),this.array[e+3]=Mn(r),this}},pe=class extends Je{constructor(e,t,n){super(new Float32Array(e),t,n)}},Gx=new Xt,Ya=new I,Ed=new I,Ht=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Gx.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ya.subVectors(e,this.center);let t=Ya.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ya,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ed.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ya.copy(e.center).add(Ed)),this.expandByPoint(Ya.copy(e.center).sub(Ed))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Wx=0,Fn=new Oe,Ad=new ht,Ir=new I,In=new Xt,Za=new Xt,Kt=new I,Ne=class i extends Sn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Wx++}),this.uuid=Pn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(fx(e)?ea:Qr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new qe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Fn.makeRotationFromQuaternion(e),this.applyMatrix4(Fn),this}rotateX(e){return Fn.makeRotationX(e),this.applyMatrix4(Fn),this}rotateY(e){return Fn.makeRotationY(e),this.applyMatrix4(Fn),this}rotateZ(e){return Fn.makeRotationZ(e),this.applyMatrix4(Fn),this}translate(e,t,n){return Fn.makeTranslation(e,t,n),this.applyMatrix4(Fn),this}scale(e,t,n){return Fn.makeScale(e,t,n),this.applyMatrix4(Fn),this}lookAt(e){return Ad.lookAt(e),Ad.updateMatrix(),this.applyMatrix4(Ad.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ir).negate(),this.translate(Ir.x,Ir.y,Ir.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new pe(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&ue("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Re("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];In.setFromBufferAttribute(r),this.morphTargetsRelative?(Kt.addVectors(this.boundingBox.min,In.min),this.boundingBox.expandByPoint(Kt),Kt.addVectors(this.boundingBox.max,In.max),this.boundingBox.expandByPoint(Kt)):(this.boundingBox.expandByPoint(In.min),this.boundingBox.expandByPoint(In.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Re('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ht);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Re("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){let n=this.boundingSphere.center;if(In.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Za.setFromBufferAttribute(o),this.morphTargetsRelative?(Kt.addVectors(In.min,Za.min),In.expandByPoint(Kt),Kt.addVectors(In.max,Za.max),In.expandByPoint(Kt)):(In.expandByPoint(Za.min),In.expandByPoint(Za.max))}In.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Kt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Kt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Kt.fromBufferAttribute(o,c),l&&(Ir.fromBufferAttribute(e,c),Kt.add(Ir)),s=Math.max(s,n.distanceToSquared(Kt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Re('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Re("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Je(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let b=0;b<n.count;b++)o[b]=new I,l[b]=new I;let c=new I,h=new I,d=new I,u=new J,f=new J,p=new J,x=new I,m=new I;function g(b,E,P){c.fromBufferAttribute(n,b),h.fromBufferAttribute(n,E),d.fromBufferAttribute(n,P),u.fromBufferAttribute(r,b),f.fromBufferAttribute(r,E),p.fromBufferAttribute(r,P),h.sub(c),d.sub(c),f.sub(u),p.sub(u);let R=1/(f.x*p.y-p.x*f.y);isFinite(R)&&(x.copy(h).multiplyScalar(p.y).addScaledVector(d,-f.y).multiplyScalar(R),m.copy(d).multiplyScalar(f.x).addScaledVector(h,-p.x).multiplyScalar(R),o[b].add(x),o[E].add(x),o[P].add(x),l[b].add(m),l[E].add(m),l[P].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let b=0,E=y.length;b<E;++b){let P=y[b],R=P.start,D=P.count;for(let O=R,G=R+D;O<G;O+=3)g(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let _=new I,v=new I,S=new I,w=new I;function C(b){S.fromBufferAttribute(s,b),w.copy(S);let E=o[b];_.copy(E),_.sub(S.multiplyScalar(S.dot(E))).normalize(),v.crossVectors(w,E);let R=v.dot(l[b])<0?-1:1;a.setXYZW(b,_.x,_.y,_.z,R)}for(let b=0,E=y.length;b<E;++b){let P=y[b],R=P.start,D=P.count;for(let O=R,G=R+D;O<G;O+=3)C(e.getX(O+0)),C(e.getX(O+1)),C(e.getX(O+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Je(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new I,r=new I,a=new I,o=new I,l=new I,c=new I,h=new I,d=new I;if(e)for(let u=0,f=e.count;u<f;u+=3){let p=e.getX(u+0),x=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Kt.fromBufferAttribute(e,t),Kt.normalize(),e.setXYZ(t,Kt.x,Kt.y,Kt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,p=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*h;for(let g=0;g<h;g++)u[p++]=c[f++]}return new Je(u,h,d)}if(this.index===null)return ue("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=e(u,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Js=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=$r,this.updateRanges=[],this.version=0,this.uuid=Pn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Pn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Pn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},pn=new I,cs=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.applyMatrix4(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.applyNormalMatrix(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.transformDirection(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=gn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Qe(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Qe(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Qe(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Qe(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Qe(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=gn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=gn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=gn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=gn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Qe(t,this.array),n=Qe(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Qe(t,this.array),n=Qe(n,this.array),s=Qe(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Qe(t,this.array),n=Qe(n,this.array),s=Qe(s,this.array),r=Qe(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Kr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Je(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Kr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Xx=0,qt=class extends Sn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Xx++}),this.uuid=Pn(),this.name="",this.type="Material",this.blending=rs,this.side=fi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=co,this.blendDst=ho,this.blendEquation=Di,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ie(0,0,0),this.blendAlpha=0,this.depthFunc=as,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=bh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ns,this.stencilZFail=ns,this.stencilZPass=ns,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){ue(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ue(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==rs&&(n.blending=this.blending),this.side!==fi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==co&&(n.blendSrc=this.blendSrc),this.blendDst!==ho&&(n.blendDst=this.blendDst),this.blendEquation!==Di&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==as&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==bh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ns&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ns&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ns&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ta=class extends qt{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ie(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Pr,$a=new I,Lr=new I,Dr=new I,Nr=new J,Ja=new J,X0=new Oe,Fc=new I,Ka=new I,kc=new I,$p=new J,Cd=new J,Jp=new J,wo=class extends ht{constructor(e=new ta){if(super(),this.isSprite=!0,this.type="Sprite",Pr===void 0){Pr=new Ne;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Js(t,5);Pr.setIndex([0,1,2,0,2,3]),Pr.setAttribute("position",new cs(n,3,0,!1)),Pr.setAttribute("uv",new cs(n,2,3,!1))}this.geometry=Pr,this.material=e,this.center=new J(.5,.5),this.count=1}raycast(e,t){e.camera===null&&Re('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Lr.setFromMatrixScale(this.matrixWorld),X0.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Dr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Lr.multiplyScalar(-Dr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Oc(Fc.set(-.5,-.5,0),Dr,a,Lr,s,r),Oc(Ka.set(.5,-.5,0),Dr,a,Lr,s,r),Oc(kc.set(.5,.5,0),Dr,a,Lr,s,r),$p.set(0,0),Cd.set(1,0),Jp.set(1,1);let o=e.ray.intersectTriangle(Fc,Ka,kc,!1,$a);if(o===null&&(Oc(Ka.set(-.5,.5,0),Dr,a,Lr,s,r),Cd.set(0,1),o=e.ray.intersectTriangle(Fc,kc,Ka,!1,$a),o===null))return;let l=e.ray.origin.distanceTo($a);l<e.near||l>e.far||t.push({distance:l,point:$a.clone(),uv:Yn.getInterpolation($a,Fc,Ka,kc,$p,Cd,Jp,new J),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Oc(i,e,t,n,s,r){Nr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Ja.x=r*Nr.x-s*Nr.y,Ja.y=s*Nr.x+r*Nr.y):Ja.copy(Nr),i.copy(e),i.x+=Ja.x,i.y+=Ja.y,i.applyMatrix4(X0)}var Bc=new I,Kp=new I,So=class extends ht{constructor(){super(),this.isLOD=!0,this._currentLevel=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0}copy(e){super.copy(e,!1);let t=e.levels;for(let n=0,s=t.length;n<s;n++){let r=t[n];this.addLevel(r.object.clone(),r.distance,r.hysteresis)}return this.autoUpdate=e.autoUpdate,this}addLevel(e,t=0,n=0){t=Math.abs(t);let s=this.levels,r;for(r=0;r<s.length&&!(t<s[r].distance);r++);return s.splice(r,0,{distance:t,hysteresis:n,object:e}),this.add(e),this}removeLevel(e){let t=this.levels;for(let n=0;n<t.length;n++)if(t[n].distance===e){let s=t.splice(n,1);return this.remove(s[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getObjectForDistance(e){let t=this.levels;if(t.length>0){let n,s;for(n=1,s=t.length;n<s;n++){let r=t[n].distance;if(t[n].object.visible&&(r-=r*t[n].hysteresis),e<r)break}return t[n-1].object}return null}raycast(e,t){if(this.levels.length>0){Bc.setFromMatrixPosition(this.matrixWorld);let s=e.ray.origin.distanceTo(Bc);this.getObjectForDistance(s).raycast(e,t)}}update(e){let t=this.levels;if(t.length>1){Bc.setFromMatrixPosition(e.matrixWorld),Kp.setFromMatrixPosition(this.matrixWorld);let n=Bc.distanceTo(Kp)/e.zoom;t[0].object.visible=!0;let s,r;for(s=1,r=t.length;s<r;s++){let a=t[s].distance;if(t[s].object.visible&&(a-=a*t[s].hysteresis),n>=a)t[s-1].object.visible=!1,t[s].object.visible=!0;else break}for(this._currentLevel=s-1;s<r;s++)t[s].object.visible=!1}}toJSON(e){let t=super.toJSON(e);this.autoUpdate===!1&&(t.object.autoUpdate=!1),t.object.levels=[];let n=this.levels;for(let s=0,r=n.length;s<r;s++){let a=n[s];t.object.levels.push({object:a.object.uuid,distance:a.distance,hysteresis:a.hysteresis})}return t}},Ri=new I,Rd=new I,zc=new I,Qi=new I,Id=new I,Vc=new I,Pd=new I,Ni=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ri)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ri.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ri.copy(this.origin).addScaledVector(this.direction,t),Ri.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Rd.copy(e).add(t).multiplyScalar(.5),zc.copy(t).sub(e).normalize(),Qi.copy(this.origin).sub(Rd);let r=e.distanceTo(t)*.5,a=-this.direction.dot(zc),o=Qi.dot(this.direction),l=-Qi.dot(zc),c=Qi.lengthSq(),h=Math.abs(1-a*a),d,u,f,p;if(h>0)if(d=a*l-o,u=a*o-l,p=r*h,d>=0)if(u>=-p)if(u<=p){let x=1/h;d*=x,u*=x,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-p?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=p?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Rd).addScaledVector(zc,u),f}intersectSphere(e,t){Ri.subVectors(e.center,this.origin);let n=Ri.dot(this.direction),s=Ri.dot(Ri)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ri)!==null}intersectTriangle(e,t,n,s,r){Id.subVectors(t,e),Vc.subVectors(n,e),Pd.crossVectors(Id,Vc);let a=this.direction.dot(Pd),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Qi.subVectors(this.origin,e);let l=o*this.direction.dot(Vc.crossVectors(Qi,Vc));if(l<0)return null;let c=o*this.direction.dot(Id.cross(Qi));if(c<0||l+c>a)return null;let h=-o*Qi.dot(Pd);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Tn=class extends qt{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=wa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},jp=new Oe,Ps=new Ni,Hc=new Ht,Qp=new I,Gc=new I,Wc=new I,Xc=new I,Ld=new I,qc=new I,em=new I,Yc=new I,rt=class extends ht{constructor(e=new Ne,t=new Tn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){qc.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],d=r[l];h!==0&&(Ld.fromBufferAttribute(d,e),a?qc.addScaledVector(Ld,h):qc.addScaledVector(Ld.sub(t),h))}t.add(qc)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Hc.copy(n.boundingSphere),Hc.applyMatrix4(r),Ps.copy(e.ray).recast(e.near),!(Hc.containsPoint(Ps.origin)===!1&&(Ps.intersectSphere(Hc,Qp)===null||Ps.origin.distanceToSquared(Qp)>(e.far-e.near)**2))&&(jp.copy(r).invert(),Ps.copy(e.ray).applyMatrix4(jp),!(n.boundingBox!==null&&Ps.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ps)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=u.length;p<x;p++){let m=u[p],g=a[m.materialIndex],y=Math.max(m.start,f.start),_=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let v=y,S=_;v<S;v+=3){let w=o.getX(v),C=o.getX(v+1),b=o.getX(v+2);s=Zc(this,g,e,n,c,h,d,w,C,b),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let y=o.getX(m),_=o.getX(m+1),v=o.getX(m+2);s=Zc(this,a,e,n,c,h,d,y,_,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=u.length;p<x;p++){let m=u[p],g=a[m.materialIndex],y=Math.max(m.start,f.start),_=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let v=y,S=_;v<S;v+=3){let w=v,C=v+1,b=v+2;s=Zc(this,g,e,n,c,h,d,w,C,b),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let y=m,_=m+1,v=m+2;s=Zc(this,a,e,n,c,h,d,y,_,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function qx(i,e,t,n,s,r,a,o){let l;if(e.side===jt?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===fi,o),l===null)return null;Yc.copy(o),Yc.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Yc);return c<t.near||c>t.far?null:{distance:c,point:Yc.clone(),object:i}}function Zc(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,Gc),i.getVertexPosition(l,Wc),i.getVertexPosition(c,Xc);let h=qx(i,e,t,n,Gc,Wc,Xc,em);if(h){let d=new I;Yn.getBarycoord(em,Gc,Wc,Xc,d),s&&(h.uv=Yn.getInterpolatedAttribute(s,o,l,c,d,new J)),r&&(h.uv1=Yn.getInterpolatedAttribute(r,o,l,c,d,new J)),a&&(h.normal=Yn.getInterpolatedAttribute(a,o,l,c,d,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new I,materialIndex:0};Yn.getNormal(Gc,Wc,Xc,u.normal),h.face=u,h.barycoord=d}return h}var ja=new pt,tm=new pt,nm=new pt,Yx=new pt,im=new Oe,$c=new I,Dd=new Ht,sm=new Oe,Nd=new Ni,To=class extends rt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=yh,this.bindMatrix=new Oe,this.bindMatrixInverse=new Oe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Xt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,$c),this.boundingBox.expandByPoint($c)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ht),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,$c),this.boundingSphere.expandByPoint($c)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Dd.copy(this.boundingSphere),Dd.applyMatrix4(s),e.ray.intersectsSphere(Dd)!==!1&&(sm.copy(s).invert(),Nd.copy(e.ray).applyMatrix4(sm),!(this.boundingBox!==null&&Nd.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Nd)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new pt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===yh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Df?this.bindMatrixInverse.copy(this.bindMatrix).invert():ue("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;tm.fromBufferAttribute(s.attributes.skinIndex,e),nm.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(ja.copy(t),t.set(0,0,0,0)):(ja.set(...t,1),t.set(0,0,0)),ja.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=nm.getComponent(r);if(a!==0){let o=tm.getComponent(r);im.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(Yx.copy(ja).applyMatrix4(im),a)}}return t.isVector4&&(t.w=ja.w),t.applyMatrix4(this.bindMatrixInverse)}},na=class extends ht{constructor(){super(),this.isBone=!0,this.type="Bone"}},Qt=class extends Dt{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Lt,h=Lt,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},rm=new Oe,Zx=new Oe,Eo=class i{constructor(e=[],t=[]){this.uuid=Pn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){ue("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Oe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Oe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:Zx;rm.multiplyMatrices(o,t[r]),rm.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Qt(t,e,e,cn,ln);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(ue("Skeleton: No bone found with UUID:",r),a=new na),this.bones.push(a),this.boneInverses.push(new Oe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},Ui=class extends Je{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ur=new Oe,am=new Oe,Jc=[],om=new Xt,$x=new Oe,Qa=new rt,eo=new Ht,Kn=class extends rt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ui(new Float32Array(n*16),16),this.previousInstanceMatrix=null,this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,$x)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Xt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ur),om.copy(e.boundingBox).applyMatrix4(Ur),this.boundingBox.union(om)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ht),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ur),eo.copy(e.boundingSphere).applyMatrix4(Ur),this.boundingSphere.union(eo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.previousInstanceMatrix!==null&&(this.previousInstanceMatrix=e.previousInstanceMatrix.clone()),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Qa.geometry=this.geometry,Qa.material=this.material,Qa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),eo.copy(this.boundingSphere),eo.applyMatrix4(n),e.ray.intersectsSphere(eo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ur),am.multiplyMatrices(n,Ur),Qa.matrixWorld=am,Qa.raycast(e,Jc);for(let a=0,o=Jc.length;a<o;a++){let l=Jc[a];l.instanceId=r,l.object=this,t.push(l)}Jc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ui(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Qt(new Float32Array(s*this.count),s,this.count,Ms,ln));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ud=new I,Jx=new I,Kx=new qe,qn=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Ud.subVectors(n,t).cross(Jx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Ud),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Kx.getNormalMatrix(e),s=this.coplanarPoint(Ud).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ls=new Ht,jx=new J(.5,.5),Kc=new I,Fi=class{constructor(e=new qn,t=new qn,n=new qn,s=new qn,r=new qn,a=new qn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=wn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],p=r[8],x=r[9],m=r[10],g=r[11],y=r[12],_=r[13],v=r[14],S=r[15];if(s[0].setComponents(c-a,f-h,g-p,S-y).normalize(),s[1].setComponents(c+a,f+h,g+p,S+y).normalize(),s[2].setComponents(c+o,f+d,g+x,S+_).normalize(),s[3].setComponents(c-o,f-d,g-x,S-_).normalize(),n)s[4].setComponents(l,u,m,v).normalize(),s[5].setComponents(c-l,f-u,g-m,S-v).normalize();else if(s[4].setComponents(c-l,f-u,g-m,S-v).normalize(),t===wn)s[5].setComponents(c+l,f+u,g+m,S+v).normalize();else if(t===os)s[5].setComponents(l,u,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ls.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ls.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ls)}intersectsSprite(e){Ls.center.set(0,0,0);let t=jx.distanceTo(e.center);return Ls.radius=.7071067811865476+t,Ls.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ls)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Kc.x=s.normal.x>0?e.max.x:e.min.x,Kc.y=s.normal.y>0?e.max.y:e.min.y,Kc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Kc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ci=new Oe,hi=new Fi,Ao=class i{constructor(){this.coordinateSystem=wn}intersectsObject(e,t){if(!t.isArrayCamera||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let s=t.cameras[n];if(ci.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),hi.setFromProjectionMatrix(ci,s.coordinateSystem,s.reversedDepth),hi.intersectsObject(e))return!0}return!1}intersectsSprite(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let s=t.cameras[n];if(ci.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),hi.setFromProjectionMatrix(ci,s.coordinateSystem,s.reversedDepth),hi.intersectsSprite(e))return!0}return!1}intersectsSphere(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let s=t.cameras[n];if(ci.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),hi.setFromProjectionMatrix(ci,s.coordinateSystem,s.reversedDepth),hi.intersectsSphere(e))return!0}return!1}intersectsBox(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let s=t.cameras[n];if(ci.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),hi.setFromProjectionMatrix(ci,s.coordinateSystem,s.reversedDepth),hi.intersectsBox(e))return!0}return!1}containsPoint(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let s=t.cameras[n];if(ci.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),hi.setFromProjectionMatrix(ci,s.coordinateSystem,s.reversedDepth),hi.containsPoint(e))return!0}return!1}clone(){return new i}};function Fd(i,e){return i-e}function Qx(i,e){return i.z-e.z}function ey(i,e){return e.z-i.z}var Jd=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,s){let r=this.pool,a=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});let o=r[this.index];a.push(o),this.index++,o.start=e,o.count=t,o.z=n,o.index=s}reset(){this.list.length=0,this.index=0}},vn=new Oe,ty=new ie(1,1,1),lm=new Fi,ny=new Ao,jc=new Xt,Ds=new Ht,to=new I,cm=new I,iy=new I,kd=new Jd,on=new rt,Qc=[];function sy(i,e,t=0){let n=e.itemSize;if(i.isInterleavedBufferAttribute||i.array.constructor!==e.array.constructor){let s=i.count;for(let r=0;r<s;r++)for(let a=0;a<n;a++)e.setComponent(r+t,a,i.getComponent(r,a))}else e.array.set(i.array,t*n);e.needsUpdate=!0}function Ns(i,e){if(i.constructor!==e.constructor){let t=Math.min(i.length,e.length);for(let n=0;n<t;n++)e[n]=i[n]}else{let t=Math.min(i.length,e.length);e.set(new i.constructor(i.buffer,0,t))}}var Co=class extends rt{constructor(e,t,n=t*2,s){super(new Ne,s),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=e,this._maxVertexCount=t,this._maxIndexCount=n,this._multiDrawCounts=new Int32Array(e),this._multiDrawStarts=new Int32Array(e),this._multiDrawCount=0,this._matricesTexture=null,this._indirectTexture=null,this._colorsTexture=null,this._initMatricesTexture(),this._initIndirectTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_initMatricesTexture(){let e=Math.sqrt(this._maxInstanceCount*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4),n=new Qt(t,e,e,cn,ln);this._matricesTexture=n}_initIndirectTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Uint32Array(e*e),n=new Qt(t,e,e,Ca,Ln);this._indirectTexture=n}_initColorsTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Float32Array(e*e*4).fill(1),n=new Qt(t,e,e,cn,ln);n.colorSpace=st.workingColorSpace,this._colorsTexture=n}_initializeGeometry(e){let t=this.geometry,n=this._maxVertexCount,s=this._maxIndexCount;if(this._geometryInitialized===!1){for(let r in e.attributes){let a=e.getAttribute(r),{array:o,itemSize:l,normalized:c}=a,h=new o.constructor(n*l),d=new Je(h,l,c);t.setAttribute(r,d)}if(e.getIndex()!==null){let r=n>65535?new Uint32Array(s):new Uint16Array(s);t.setIndex(new Je(r,1))}this._geometryInitialized=!0}}_validateGeometry(e){let t=this.geometry;if(!!e.getIndex()!=!!t.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(let n in t.attributes){if(!e.hasAttribute(n))throw new Error(`THREE.BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);let s=e.getAttribute(n),r=t.getAttribute(n);if(s.itemSize!==r.itemSize||s.normalized!==r.normalized)throw new Error("THREE.BatchedMesh: All attributes must have a consistent itemSize and normalized value.")}}validateInstanceId(e){let t=this._instanceInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${e}. Instance is either out of range or has been deleted.`)}validateGeometryId(e){let t=this._geometryInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${e}. Geometry is either out of range or has been deleted.`)}setCustomSort(e){return this.customSort=e,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xt);let e=this.boundingBox,t=this._instanceInfo;e.makeEmpty();for(let n=0,s=t.length;n<s;n++){if(t[n].active===!1)continue;let r=t[n].geometryIndex;this.getMatrixAt(n,vn),this.getBoundingBoxAt(r,jc).applyMatrix4(vn),e.union(jc)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ht);let e=this.boundingSphere,t=this._instanceInfo;e.makeEmpty();for(let n=0,s=t.length;n<s;n++){if(t[n].active===!1)continue;let r=t[n].geometryIndex;this.getMatrixAt(n,vn),this.getBoundingSphereAt(r,Ds).applyMatrix4(vn),e.union(Ds)}}addInstance(e){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");let n={visible:!0,active:!0,geometryIndex:e},s=null;this._availableInstanceIds.length>0?(this._availableInstanceIds.sort(Fd),s=this._availableInstanceIds.shift(),this._instanceInfo[s]=n):(s=this._instanceInfo.length,this._instanceInfo.push(n));let r=this._matricesTexture;vn.identity().toArray(r.image.data,s*16),r.needsUpdate=!0;let a=this._colorsTexture;return a&&(ty.toArray(a.image.data,s*4),a.needsUpdate=!0),this._visibilityChanged=!0,s}addGeometry(e,t=-1,n=-1){this._initializeGeometry(e),this._validateGeometry(e);let s={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},r=this._geometryInfo;s.vertexStart=this._nextVertexStart,s.reservedVertexCount=t===-1?e.getAttribute("position").count:t;let a=e.getIndex();if(a!==null&&(s.indexStart=this._nextIndexStart,s.reservedIndexCount=n===-1?a.count:n),s.indexStart!==-1&&s.indexStart+s.reservedIndexCount>this._maxIndexCount||s.vertexStart+s.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let l;return this._availableGeometryIds.length>0?(this._availableGeometryIds.sort(Fd),l=this._availableGeometryIds.shift(),r[l]=s):(l=this._geometryCount,this._geometryCount++,r.push(s)),this.setGeometryAt(l,e),this._nextIndexStart=s.indexStart+s.reservedIndexCount,this._nextVertexStart=s.vertexStart+s.reservedVertexCount,l}setGeometryAt(e,t){if(e>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(t);let n=this.geometry,s=n.getIndex()!==null,r=n.getIndex(),a=t.getIndex(),o=this._geometryInfo[e];if(s&&a.count>o.reservedIndexCount||t.attributes.position.count>o.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");let l=o.vertexStart,c=o.reservedVertexCount;o.vertexCount=t.getAttribute("position").count;for(let h in n.attributes){let d=t.getAttribute(h),u=n.getAttribute(h);sy(d,u,l);let f=d.itemSize;for(let p=d.count,x=c;p<x;p++){let m=l+p;for(let g=0;g<f;g++)u.setComponent(m,g,0)}u.needsUpdate=!0,u.addUpdateRange(l*f,c*f)}if(s){let h=o.indexStart,d=o.reservedIndexCount;o.indexCount=t.getIndex().count;for(let u=0;u<a.count;u++)r.setX(h+u,l+a.getX(u));for(let u=a.count,f=d;u<f;u++)r.setX(h+u,l);r.needsUpdate=!0,r.addUpdateRange(h,o.reservedIndexCount)}return o.start=s?o.indexStart:o.vertexStart,o.count=s?o.indexCount:o.vertexCount,o.boundingBox=null,t.boundingBox!==null&&(o.boundingBox=t.boundingBox.clone()),o.boundingSphere=null,t.boundingSphere!==null&&(o.boundingSphere=t.boundingSphere.clone()),this._visibilityChanged=!0,e}deleteGeometry(e){let t=this._geometryInfo;if(e>=t.length||t[e].active===!1)return this;let n=this._instanceInfo;for(let s=0,r=n.length;s<r;s++)n[s].active&&n[s].geometryIndex===e&&this.deleteInstance(s);return t[e].active=!1,this._availableGeometryIds.push(e),this._visibilityChanged=!0,this}deleteInstance(e){return this.validateInstanceId(e),this._instanceInfo[e].active=!1,this._availableInstanceIds.push(e),this._visibilityChanged=!0,this}optimize(){let e=0,t=0,n=this._geometryInfo,s=n.map((a,o)=>o).sort((a,o)=>n[a].vertexStart-n[o].vertexStart),r=this.geometry;for(let a=0,o=n.length;a<o;a++){let l=s[a],c=n[l];if(c.active!==!1){if(r.index!==null){if(c.indexStart!==t){let{indexStart:h,vertexStart:d,reservedIndexCount:u}=c,f=r.index,p=f.array,x=e-d;for(let m=h;m<h+u;m++)p[m]=p[m]+x;f.array.copyWithin(t,h,h+u),f.addUpdateRange(t,u),f.needsUpdate=!0,c.indexStart=t}t+=c.reservedIndexCount}if(c.vertexStart!==e){let{vertexStart:h,reservedVertexCount:d}=c,u=r.attributes;for(let f in u){let p=u[f],{array:x,itemSize:m}=p;x.copyWithin(e*m,h*m,(h+d)*m),p.addUpdateRange(e*m,d*m),p.needsUpdate=!0}c.vertexStart=e}e+=c.reservedVertexCount,c.start=r.index?c.indexStart:c.vertexStart}}return this._nextIndexStart=t,this._nextVertexStart=e,this._visibilityChanged=!0,this}getBoundingBoxAt(e,t){if(e>=this._geometryCount)return null;let n=this.geometry,s=this._geometryInfo[e];if(s.boundingBox===null){let r=new Xt,a=n.index,o=n.attributes.position;for(let l=s.start,c=s.start+s.count;l<c;l++){let h=l;a&&(h=a.getX(h)),r.expandByPoint(to.fromBufferAttribute(o,h))}s.boundingBox=r}return t.copy(s.boundingBox),t}getBoundingSphereAt(e,t){if(e>=this._geometryCount)return null;let n=this.geometry,s=this._geometryInfo[e];if(s.boundingSphere===null){let r=new Ht;this.getBoundingBoxAt(e,jc),jc.getCenter(r.center);let a=n.index,o=n.attributes.position,l=0;for(let c=s.start,h=s.start+s.count;c<h;c++){let d=c;a&&(d=a.getX(d)),to.fromBufferAttribute(o,d),l=Math.max(l,r.center.distanceToSquared(to))}r.radius=Math.sqrt(l),s.boundingSphere=r}return t.copy(s.boundingSphere),t}setMatrixAt(e,t){this.validateInstanceId(e);let n=this._matricesTexture,s=this._matricesTexture.image.data;return t.toArray(s,e*16),n.needsUpdate=!0,this}getMatrixAt(e,t){return this.validateInstanceId(e),t.fromArray(this._matricesTexture.image.data,e*16)}setColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null&&this._initColorsTexture(),t.toArray(this._colorsTexture.image.data,e*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null?t.isVector4?t.set(1,1,1,1):t.setRGB(1,1,1):t.fromArray(this._colorsTexture.image.data,e*4)}setVisibleAt(e,t){return this.validateInstanceId(e),this._instanceInfo[e].visible===t?this:(this._instanceInfo[e].visible=t,this._visibilityChanged=!0,this)}getVisibleAt(e){return this.validateInstanceId(e),this._instanceInfo[e].visible}setGeometryIdAt(e,t){return this.validateInstanceId(e),this.validateGeometryId(t),this._instanceInfo[e].geometryIndex=t,this}getGeometryIdAt(e){return this.validateInstanceId(e),this._instanceInfo[e].geometryIndex}getGeometryRangeAt(e,t={}){this.validateGeometryId(e);let n=this._geometryInfo[e];return t.vertexStart=n.vertexStart,t.vertexCount=n.vertexCount,t.reservedVertexCount=n.reservedVertexCount,t.indexStart=n.indexStart,t.indexCount=n.indexCount,t.reservedIndexCount=n.reservedIndexCount,t.start=n.start,t.count=n.count,t}setInstanceCount(e){let t=this._availableInstanceIds,n=this._instanceInfo;for(t.sort(Fd);t[t.length-1]===n.length-1;)n.pop(),t.pop();if(e<n.length)throw new Error(`BatchedMesh: Instance ids outside the range ${e} are being used. Cannot shrink instance count.`);let s=new Int32Array(e),r=new Int32Array(e);Ns(this._multiDrawCounts,s),Ns(this._multiDrawStarts,r),this._multiDrawCounts=s,this._multiDrawStarts=r,this._maxInstanceCount=e;let a=this._indirectTexture,o=this._matricesTexture,l=this._colorsTexture;a.dispose(),this._initIndirectTexture(),Ns(a.image.data,this._indirectTexture.image.data),o.dispose(),this._initMatricesTexture(),Ns(o.image.data,this._matricesTexture.image.data),l&&(l.dispose(),this._initColorsTexture(),Ns(l.image.data,this._colorsTexture.image.data))}setGeometrySize(e,t){let n=[...this._geometryInfo].filter(o=>o.active);if(Math.max(...n.map(o=>o.vertexStart+o.reservedVertexCount))>e)throw new Error(`BatchedMesh: Geometry vertex values are being used outside the range ${t}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...n.map(l=>l.indexStart+l.reservedIndexCount))>t)throw new Error(`BatchedMesh: Geometry index values are being used outside the range ${t}. Cannot shrink further.`);let r=this.geometry;r.dispose(),this._maxVertexCount=e,this._maxIndexCount=t,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new Ne,this._initializeGeometry(r));let a=this.geometry;r.index&&Ns(r.index.array,a.index.array);for(let o in r.attributes)Ns(r.attributes[o].array,a.attributes[o].array)}raycast(e,t){let n=this._instanceInfo,s=this._geometryInfo,r=this.matrixWorld,a=this.geometry;on.material=this.material,on.geometry.index=a.index,on.geometry.attributes=a.attributes,on.geometry.boundingBox===null&&(on.geometry.boundingBox=new Xt),on.geometry.boundingSphere===null&&(on.geometry.boundingSphere=new Ht);for(let o=0,l=n.length;o<l;o++){if(!n[o].visible||!n[o].active)continue;let c=n[o].geometryIndex,h=s[c];on.geometry.setDrawRange(h.start,h.count),this.getMatrixAt(o,on.matrixWorld).premultiply(r),this.getBoundingBoxAt(c,on.geometry.boundingBox),this.getBoundingSphereAt(c,on.geometry.boundingSphere),on.raycast(e,Qc);for(let d=0,u=Qc.length;d<u;d++){let f=Qc[d];f.object=this,f.batchId=o,t.push(f)}Qc.length=0}on.material=null,on.geometry.index=null,on.geometry.attributes={},on.geometry.setDrawRange(0,1/0)}copy(e){return super.copy(e),this.geometry=e.geometry.clone(),this.perObjectFrustumCulled=e.perObjectFrustumCulled,this.sortObjects=e.sortObjects,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this._geometryInfo=e._geometryInfo.map(t=>({...t,boundingBox:t.boundingBox!==null?t.boundingBox.clone():null,boundingSphere:t.boundingSphere!==null?t.boundingSphere.clone():null})),this._instanceInfo=e._instanceInfo.map(t=>({...t})),this._availableInstanceIds=e._availableInstanceIds.slice(),this._availableGeometryIds=e._availableGeometryIds.slice(),this._nextIndexStart=e._nextIndexStart,this._nextVertexStart=e._nextVertexStart,this._geometryCount=e._geometryCount,this._maxInstanceCount=e._maxInstanceCount,this._maxVertexCount=e._maxVertexCount,this._maxIndexCount=e._maxIndexCount,this._geometryInitialized=e._geometryInitialized,this._multiDrawCounts=e._multiDrawCounts.slice(),this._multiDrawStarts=e._multiDrawStarts.slice(),this._indirectTexture=e._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=e._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),this._colorsTexture!==null&&(this._colorsTexture=e._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()),this}dispose(){this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null)}onBeforeRender(e,t,n,s,r){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let a=s.getIndex(),o=a===null?1:a.array.BYTES_PER_ELEMENT,l=1;r.wireframe&&(l=2,o=s.attributes.position.count>65535?4:2);let c=this._instanceInfo,h=this._multiDrawStarts,d=this._multiDrawCounts,u=this._geometryInfo,f=this.perObjectFrustumCulled,p=this._indirectTexture,x=p.image.data,m=n.isArrayCamera?ny:lm;f&&!n.isArrayCamera&&(vn.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse).multiply(this.matrixWorld),lm.setFromProjectionMatrix(vn,n.coordinateSystem,n.reversedDepth));let g=0;if(this.sortObjects){vn.copy(this.matrixWorld).invert(),to.setFromMatrixPosition(n.matrixWorld).applyMatrix4(vn),cm.set(0,0,-1).transformDirection(n.matrixWorld).transformDirection(vn);for(let v=0,S=c.length;v<S;v++)if(c[v].visible&&c[v].active){let w=c[v].geometryIndex;this.getMatrixAt(v,vn),this.getBoundingSphereAt(w,Ds).applyMatrix4(vn);let C=!1;if(f&&(C=!m.intersectsSphere(Ds,n)),!C){let b=u[w],E=iy.subVectors(Ds.center,to).dot(cm);kd.push(b.start,b.count,E,v)}}let y=kd.list,_=this.customSort;_===null?y.sort(r.transparent?ey:Qx):_.call(this,y,n);for(let v=0,S=y.length;v<S;v++){let w=y[v];h[g]=w.start*o*l,d[g]=w.count*l,x[g]=w.index,g++}kd.reset()}else for(let y=0,_=c.length;y<_;y++)if(c[y].visible&&c[y].active){let v=c[y].geometryIndex,S=!1;if(f&&(this.getMatrixAt(y,vn),this.getBoundingSphereAt(v,Ds).applyMatrix4(vn),S=!m.intersectsSphere(Ds,n)),!S){let w=u[v];h[g]=w.start*o*l,d[g]=w.count*l,x[g]=y,g++}}p.needsUpdate=!0,this._multiDrawCount=g,this._visibilityChanged=!1}onBeforeShadow(e,t,n,s,r,a){this.onBeforeRender(e,null,s,r,a)}},Gt=class extends qt{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ie(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ih=new I,Ph=new I,hm=new Oe,no=new Ni,eh=new Ht,Od=new I,um=new I,jn=class extends ht{constructor(e=new Ne,t=new Gt){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Ih.fromBufferAttribute(t,s-1),Ph.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Ih.distanceTo(Ph);e.setAttribute("lineDistance",new pe(n,1))}else ue("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),eh.copy(n.boundingSphere),eh.applyMatrix4(s),eh.radius+=r,e.ray.intersectsSphere(eh)===!1)return;hm.copy(s).invert(),no.copy(e.ray).applyMatrix4(hm);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let x=f,m=p-1;x<m;x+=c){let g=h.getX(x),y=h.getX(x+1),_=th(this,e,no,l,g,y,x);_&&t.push(_)}if(this.isLineLoop){let x=h.getX(p-1),m=h.getX(f),g=th(this,e,no,l,x,m,p-1);g&&t.push(g)}}else{let f=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let x=f,m=p-1;x<m;x+=c){let g=th(this,e,no,l,x,x+1,x);g&&t.push(g)}if(this.isLineLoop){let x=th(this,e,no,l,p-1,f,p-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function th(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(Ih.fromBufferAttribute(o,s),Ph.fromBufferAttribute(o,r),t.distanceSqToSegment(Ih,Ph,Od,um)>n)return;Od.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Od);if(!(c<e.near||c>e.far))return{distance:c,point:um.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var dm=new I,fm=new I,dn=class extends jn{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)dm.fromBufferAttribute(t,s),fm.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+dm.distanceTo(fm);e.setAttribute("lineDistance",new pe(n,1))}else ue("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ro=class extends jn{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},ia=class extends qt{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ie(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},pm=new Oe,Kd=new Ni,nh=new Ht,ih=new I,ki=class extends ht{constructor(e=new Ne,t=new ia){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),nh.copy(n.boundingSphere),nh.applyMatrix4(s),nh.radius+=r,e.ray.intersectsSphere(nh)===!1)return;pm.copy(s).invert(),Kd.copy(e.ray).applyMatrix4(pm);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let p=u,x=f;p<x;p++){let m=c.getX(p);ih.fromBufferAttribute(d,m),mm(ih,m,l,s,e,t,this)}}else{let u=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let p=u,x=f;p<x;p++)ih.fromBufferAttribute(d,p),mm(ih,p,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function mm(i,e,t,n,s,r,a){let o=Kd.distanceSqToPoint(i);if(o<t){let l=new I;Kd.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Io=class extends Dt{constructor(e,t,n,s,r=xt,a=xt,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;let h=this;function d(){h.needsUpdate=!0,h._requestVideoFrameCallbackId=e.requestVideoFrameCallback(d)}"requestVideoFrameCallback"in e&&(this._requestVideoFrameCallbackId=e.requestVideoFrameCallback(d))}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&(this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),this._requestVideoFrameCallbackId=0),super.dispose()}},Lh=class extends Io{constructor(e,t,n,s,r,a,o,l){super({},e,t,n,s,r,a,o,l),this.isVideoFrameTexture=!0}update(){}clone(){return new this.constructor().copy(this)}setFrame(e){this.image=e,this.needsUpdate=!0}},Dh=class extends Dt{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=Lt,this.minFilter=Lt,this.generateMipmaps=!1,this.needsUpdate=!0}},Ks=class extends Dt{constructor(e,t,n,s,r,a,o,l,c,h,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isCompressedTexture=!0,this.image={width:t,height:n},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}},Nh=class extends Ks{constructor(e,t,n,s,r,a){super(e,t,n,r,a),this.isCompressedArrayTexture=!0,this.image.depth=s,this.wrapR=xn,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Uh=class extends Ks{constructor(e,t,n){super(void 0,e[0].width,e[0].height,t,n,ni),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=e}},hs=class extends Dt{constructor(e=[],t=ni,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},sa=class extends Dt{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Fh=class extends Dt{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isHTMLTexture=!0,this.generateMipmaps=!1,this.needsUpdate=!0;let h=e?e.parentNode:null;h!==null&&"requestPaint"in h&&(h.onpaint=()=>{this.needsUpdate=!0},h.requestPaint())}dispose(){let e=this.image?this.image.parentNode:null;e!==null&&"onpaint"in e&&(e.onpaint=null),super.dispose()}},pi=class extends Dt{constructor(e,t,n=Ln,s,r,a,o=Lt,l=Lt,c,h=Jn,d=1){if(h!==Jn&&h!==Hi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Zn(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Po=class extends pi{constructor(e,t=Ln,n=ni,s,r,a=Lt,o=Lt,l,c=Jn){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ra=class extends Dt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},mi=class i extends Ne{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,f=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,s,a,2),p("x","z","y",1,-1,e,n,-t,s,a,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new pe(c,3)),this.setAttribute("normal",new pe(h,3)),this.setAttribute("uv",new pe(d,2));function p(x,m,g,y,_,v,S,w,C,b,E){let P=v/C,R=S/b,D=v/2,O=S/2,G=w/2,U=C+1,B=b+1,z=0,Q=0,ne=new I;for(let me=0;me<B;me++){let ye=me*R-O;for(let Ce=0;Ce<U;Ce++){let et=Ce*P-D;ne[x]=et*y,ne[m]=ye*_,ne[g]=G,c.push(ne.x,ne.y,ne.z),ne[x]=0,ne[m]=0,ne[g]=w>0?1:-1,h.push(ne.x,ne.y,ne.z),d.push(Ce/C),d.push(1-me/b),z+=1}}for(let me=0;me<b;me++)for(let ye=0;ye<C;ye++){let Ce=u+ye+U*me,et=u+ye+U*(me+1),at=u+(ye+1)+U*(me+1),Ye=u+(ye+1)+U*me;l.push(Ce,et,Ye),l.push(et,at,Ye),Q+=6}o.addGroup(f,Q,E),f+=Q,u+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Lo=class i extends Ne{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=t/2,d=Math.PI/2*e,u=t,f=2*d+u,p=n*2+r,x=s+1,m=new I,g=new I;for(let y=0;y<=p;y++){let _=0,v=0,S=0,w=0;if(y<=n){let E=y/n,P=E*Math.PI/2;v=-h-e*Math.cos(P),S=e*Math.sin(P),w=-e*Math.cos(P),_=E*d}else if(y<=n+r){let E=(y-n)/r;v=-h+E*t,S=e,w=0,_=d+E*u}else{let E=(y-n-r)/n,P=E*Math.PI/2;v=h+e*Math.sin(P),S=e*Math.cos(P),w=e*Math.sin(P),_=d+u+E*d}let C=Math.max(0,Math.min(1,_/f)),b=0;y===0?b=.5/s:y===p&&(b=-.5/s);for(let E=0;E<=s;E++){let P=E/s,R=P*Math.PI*2,D=Math.sin(R),O=Math.cos(R);g.x=-S*O,g.y=v,g.z=S*D,o.push(g.x,g.y,g.z),m.set(-S*O,w,S*D),m.normalize(),l.push(m.x,m.y,m.z),c.push(P+b,C)}if(y>0){let E=(y-1)*x;for(let P=0;P<s;P++){let R=E+P,D=E+P+1,O=y*x+P,G=y*x+P+1;a.push(R,D,O),a.push(D,G,O)}}}this.setIndex(a),this.setAttribute("position",new pe(o,3)),this.setAttribute("normal",new pe(l,3)),this.setAttribute("uv",new pe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Do=class i extends Ne{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new I,h=new J;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){let f=n+d/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/e+1)/2,h.y=(a[u+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new pe(a,3)),this.setAttribute("normal",new pe(o,3)),this.setAttribute("uv",new pe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},us=class i extends Ne{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],p=0,x=[],m=n/2,g=0;y(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new pe(d,3)),this.setAttribute("normal",new pe(u,3)),this.setAttribute("uv",new pe(f,2));function y(){let v=new I,S=new I,w=0,C=(t-e)/n;for(let b=0;b<=r;b++){let E=[],P=b/r,R=P*(t-e)+e;for(let D=0;D<=s;D++){let O=D/s,G=O*l+o,U=Math.sin(G),B=Math.cos(G);S.x=R*U,S.y=-P*n+m,S.z=R*B,d.push(S.x,S.y,S.z),v.set(U,C,B).normalize(),u.push(v.x,v.y,v.z),f.push(O,1-P),E.push(p++)}x.push(E)}for(let b=0;b<s;b++)for(let E=0;E<r;E++){let P=x[E][b],R=x[E+1][b],D=x[E+1][b+1],O=x[E][b+1];(e>0||E!==0)&&(h.push(P,R,O),w+=3),(t>0||E!==r-1)&&(h.push(R,D,O),w+=3)}c.addGroup(g,w,0),g+=w}function _(v){let S=p,w=new J,C=new I,b=0,E=v===!0?e:t,P=v===!0?1:-1;for(let D=1;D<=s;D++)d.push(0,m*P,0),u.push(0,P,0),f.push(.5,.5),p++;let R=p;for(let D=0;D<=s;D++){let G=D/s*l+o,U=Math.cos(G),B=Math.sin(G);C.x=E*B,C.y=m*P,C.z=E*U,d.push(C.x,C.y,C.z),u.push(0,P,0),w.x=U*.5+.5,w.y=B*.5*P+.5,f.push(w.x,w.y),p++}for(let D=0;D<s;D++){let O=S+D,G=R+D;v===!0?h.push(G,G+1,O):h.push(G+1,G,O),b+=3}c.addGroup(g,b,v===!0?1:2),g+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ds=class i extends us{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Oi=class i extends Ne{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new pe(r,3)),this.setAttribute("normal",new pe(r.slice(),3)),this.setAttribute("uv",new pe(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let _=new I,v=new I,S=new I;for(let w=0;w<t.length;w+=3)f(t[w+0],_),f(t[w+1],v),f(t[w+2],S),l(_,v,S,y)}function l(y,_,v,S){let w=S+1,C=[];for(let b=0;b<=w;b++){C[b]=[];let E=y.clone().lerp(v,b/w),P=_.clone().lerp(v,b/w),R=w-b;for(let D=0;D<=R;D++)D===0&&b===w?C[b][D]=E:C[b][D]=E.clone().lerp(P,D/R)}for(let b=0;b<w;b++)for(let E=0;E<2*(w-b)-1;E++){let P=Math.floor(E/2);E%2===0?(u(C[b][P+1]),u(C[b+1][P]),u(C[b][P])):(u(C[b][P+1]),u(C[b+1][P+1]),u(C[b+1][P]))}}function c(y){let _=new I;for(let v=0;v<r.length;v+=3)_.x=r[v+0],_.y=r[v+1],_.z=r[v+2],_.normalize().multiplyScalar(y),r[v+0]=_.x,r[v+1]=_.y,r[v+2]=_.z}function h(){let y=new I;for(let _=0;_<r.length;_+=3){y.x=r[_+0],y.y=r[_+1],y.z=r[_+2];let v=m(y)/2/Math.PI+.5,S=g(y)/Math.PI+.5;a.push(v,1-S)}p(),d()}function d(){for(let y=0;y<a.length;y+=6){let _=a[y+0],v=a[y+2],S=a[y+4],w=Math.max(_,v,S),C=Math.min(_,v,S);w>.9&&C<.1&&(_<.2&&(a[y+0]+=1),v<.2&&(a[y+2]+=1),S<.2&&(a[y+4]+=1))}}function u(y){r.push(y.x,y.y,y.z)}function f(y,_){let v=y*3;_.x=e[v+0],_.y=e[v+1],_.z=e[v+2]}function p(){let y=new I,_=new I,v=new I,S=new I,w=new J,C=new J,b=new J;for(let E=0,P=0;E<r.length;E+=9,P+=6){y.set(r[E+0],r[E+1],r[E+2]),_.set(r[E+3],r[E+4],r[E+5]),v.set(r[E+6],r[E+7],r[E+8]),w.set(a[P+0],a[P+1]),C.set(a[P+2],a[P+3]),b.set(a[P+4],a[P+5]),S.copy(y).add(_).add(v).divideScalar(3);let R=m(S);x(w,P+0,y,R),x(C,P+2,_,R),x(b,P+4,v,R)}}function x(y,_,v,S){S<0&&y.x===1&&(a[_]=y.x-1),v.x===0&&v.z===0&&(a[_]=S/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},No=class i extends Oi{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},sh=new I,rh=new I,Bd=new I,ah=new Yn,Uo=class extends Ne{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),r=Math.cos(Hs*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],d=new Array(3),u={},f=[];for(let p=0;p<l;p+=3){a?(c[0]=a.getX(p),c[1]=a.getX(p+1),c[2]=a.getX(p+2)):(c[0]=p,c[1]=p+1,c[2]=p+2);let{a:x,b:m,c:g}=ah;if(x.fromBufferAttribute(o,c[0]),m.fromBufferAttribute(o,c[1]),g.fromBufferAttribute(o,c[2]),ah.getNormal(Bd),d[0]=`${Math.round(x.x*s)},${Math.round(x.y*s)},${Math.round(x.z*s)}`,d[1]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,d[2]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,!(d[0]===d[1]||d[1]===d[2]||d[2]===d[0]))for(let y=0;y<3;y++){let _=(y+1)%3,v=d[y],S=d[_],w=ah[h[y]],C=ah[h[_]],b=`${v}_${S}`,E=`${S}_${v}`;E in u&&u[E]?(Bd.dot(u[E].normal)<=r&&(f.push(w.x,w.y,w.z),f.push(C.x,C.y,C.z)),u[E]=null):b in u||(u[b]={index0:c[y],index1:c[_],normal:Bd.clone()})}}for(let p in u)if(u[p]){let{index0:x,index1:m}=u[p];sh.fromBufferAttribute(o,x),rh.fromBufferAttribute(o,m),f.push(sh.x,sh.y,sh.z),f.push(rh.x,rh.y,rh.z)}this.setAttribute("position",new pe(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},En=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ue("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,f=(a-h)/u;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new J:new I);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new I,s=[],r=[],a=[],o=new I,l=new Oe;for(let f=0;f<=e;f++){let p=f/e;s[f]=this.getTangentAt(p,new I)}r[0]=new I,a[0]=new I;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(Ve(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(Ve(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},js=class extends En{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new J){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Fo=class extends js{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Yf(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,f*=h,s(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var gm=new I,xm=new I,zd=new Yf,Vd=new Yf,Hd=new Yf,ko=class extends En{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new I){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(xm.subVectors(s[0],s[1]).add(s[0]),c=xm);let d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(gm.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=gm),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(h),f);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),zd.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,p,x,m),Vd.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,p,x,m),Hd.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,p,x,m)}else this.curveType==="catmullrom"&&(zd.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),Vd.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),Hd.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(zd.calc(l),Vd.calc(l),Hd.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new I().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function ym(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function ry(i,e){let t=1-i;return t*t*e}function ay(i,e){return 2*(1-i)*i*e}function oy(i,e){return i*i*e}function oo(i,e,t,n){return ry(i,e)+ay(i,t)+oy(i,n)}function ly(i,e){let t=1-i;return t*t*t*e}function cy(i,e){let t=1-i;return 3*t*t*i*e}function hy(i,e){return 3*(1-i)*i*i*e}function uy(i,e){return i*i*i*e}function lo(i,e,t,n,s){return ly(i,e)+cy(i,t)+hy(i,n)+uy(i,s)}var aa=class extends En{constructor(e=new J,t=new J,n=new J,s=new J){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new J){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(lo(e,s.x,r.x,a.x,o.x),lo(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Oo=class extends En{constructor(e=new I,t=new I,n=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new I){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(lo(e,s.x,r.x,a.x,o.x),lo(e,s.y,r.y,a.y,o.y),lo(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},oa=class extends En{constructor(e=new J,t=new J){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new J){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new J){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Bo=class extends En{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},la=class extends En{constructor(e=new J,t=new J,n=new J){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new J){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(oo(e,s.x,r.x,a.x),oo(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ca=class extends En{constructor(e=new I,t=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new I){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(oo(e,s.x,r.x,a.x),oo(e,s.y,r.y,a.y),oo(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ha=class extends En{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new J){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(ym(o,l.x,c.x,h.x,d.x),ym(o,l.y,c.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new J().fromArray(s))}return this}},kh=Object.freeze({__proto__:null,ArcCurve:Fo,CatmullRomCurve3:ko,CubicBezierCurve:aa,CubicBezierCurve3:Oo,EllipseCurve:js,LineCurve:oa,LineCurve3:Bo,QuadraticBezierCurve:la,QuadraticBezierCurve3:ca,SplineCurve:ha}),zo=class extends En{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new kh[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new kh[s.type]().fromJSON(s))}return this}},Qs=class extends zo{constructor(e){super(),this.type="Path",this.currentPoint=new J,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new oa(this.currentPoint.clone(),new J(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new la(this.currentPoint.clone(),new J(e,t),new J(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new aa(this.currentPoint.clone(),new J(e,t),new J(n,s),new J(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ha(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new js(e,t,n,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},di=class extends Qs{constructor(e){super(e),this.uuid=Pn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Qs().fromJSON(s))}return this}};function dy(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=q0(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=xy(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let h=o,d=l;for(let u=t;u<s;u+=t){let f=i[u],p=i[u+1];f<o&&(o=f),p<l&&(l=p),f>h&&(h=f),p>d&&(d=p)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return Vo(r,a,t,o,l,c,0),a}function q0(i,e,t,n,s){let r;if(s===Cy(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=_m(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=_m(a/n|0,i[a],i[a+1],r);return r&&ua(r,r.next)&&(Go(r),r=r.next),r}function er(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(ua(t,t.next)||Tt(t.prev,t,t.next)===0)){if(Go(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Vo(i,e,t,n,s,r,a){if(!i)return;!a&&r&&My(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?py(i,n,s,r):fy(i)){e.push(l.i,i.i,c.i),Go(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=my(er(i),e),Vo(i,e,t,n,s,r,2)):a===2&&gy(i,e,t,n,s,r):Vo(er(i),e,t,n,s,r,1);break}}}function fy(i){let e=i.prev,t=i,n=i.next;if(Tt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(s,r,a),d=Math.min(o,l,c),u=Math.max(s,r,a),f=Math.max(o,l,c),p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=u&&p.y>=d&&p.y<=f&&so(s,o,r,l,a,c,p.x,p.y)&&Tt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function py(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Tt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,u=a.y,f=Math.min(o,l,c),p=Math.min(h,d,u),x=Math.max(o,l,c),m=Math.max(h,d,u),g=jd(f,p,e,t,n),y=jd(x,m,e,t,n),_=i.prevZ,v=i.nextZ;for(;_&&_.z>=g&&v&&v.z<=y;){if(_.x>=f&&_.x<=x&&_.y>=p&&_.y<=m&&_!==s&&_!==a&&so(o,h,l,d,c,u,_.x,_.y)&&Tt(_.prev,_,_.next)>=0||(_=_.prevZ,v.x>=f&&v.x<=x&&v.y>=p&&v.y<=m&&v!==s&&v!==a&&so(o,h,l,d,c,u,v.x,v.y)&&Tt(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;_&&_.z>=g;){if(_.x>=f&&_.x<=x&&_.y>=p&&_.y<=m&&_!==s&&_!==a&&so(o,h,l,d,c,u,_.x,_.y)&&Tt(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;v&&v.z<=y;){if(v.x>=f&&v.x<=x&&v.y>=p&&v.y<=m&&v!==s&&v!==a&&so(o,h,l,d,c,u,v.x,v.y)&&Tt(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function my(i,e){let t=i;do{let n=t.prev,s=t.next.next;!ua(n,s)&&Z0(n,t,t.next,s)&&Ho(n,s)&&Ho(s,n)&&(e.push(n.i,t.i,s.i),Go(t),Go(t.next),t=i=s),t=t.next}while(t!==i);return er(t)}function gy(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Ty(a,o)){let l=$0(a,o);a=er(a,a.next),l=er(l,l.next),Vo(a,e,t,n,s,r,0),Vo(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function xy(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=q0(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Sy(c))}s.sort(yy);for(let r=0;r<s.length;r++)t=_y(s[r],t);return t}function yy(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function _y(i,e){let t=by(i,e);if(!t)return e;let n=$0(t,i);return er(n,n.next),er(t,t.next)}function by(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(ua(i,t))return t;do{if(ua(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>r&&(r=d,a=t.x<t.next.x?t:t.next,d===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Y0(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let d=Math.abs(s-t.y)/(n-t.x);Ho(t,i)&&(d<h||d===h&&(t.x>a.x||t.x===a.x&&vy(a,t)))&&(a=t,h=d)}t=t.next}while(t!==o);return a}function vy(i,e){return Tt(i.prev,i,e.prev)<0&&Tt(e.next,i,i.next)<0}function My(i,e,t,n){let s=i;do s.z===0&&(s.z=jd(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,wy(s)}function wy(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function jd(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Sy(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Y0(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function so(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Y0(i,e,t,n,s,r,a,o)}function Ty(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Ey(i,e)&&(Ho(i,e)&&Ho(e,i)&&Ay(i,e)&&(Tt(i.prev,i,e.prev)||Tt(i,e.prev,e))||ua(i,e)&&Tt(i.prev,i,i.next)>0&&Tt(e.prev,e,e.next)>0)}function Tt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function ua(i,e){return i.x===e.x&&i.y===e.y}function Z0(i,e,t,n){let s=lh(Tt(i,e,t)),r=lh(Tt(i,e,n)),a=lh(Tt(t,n,i)),o=lh(Tt(t,n,e));return!!(s!==r&&a!==o||s===0&&oh(i,t,e)||r===0&&oh(i,n,e)||a===0&&oh(t,i,n)||o===0&&oh(t,e,n))}function oh(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function lh(i){return i>0?1:i<0?-1:0}function Ey(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Z0(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Ho(i,e){return Tt(i.prev,i,i.next)<0?Tt(i,e,i.next)>=0&&Tt(i,i.prev,e)>=0:Tt(i,e,i.prev)<0||Tt(i,i.next,e)<0}function Ay(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function $0(i,e){let t=Qd(i.i,i.x,i.y),n=Qd(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function _m(i,e,t,n){let s=Qd(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Go(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Qd(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Cy(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var ef=class{static triangulate(e,t,n=2){return dy(e,t,n)}},On=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];bm(e),vm(n,e);let a=e.length;t.forEach(bm);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,vm(n,t[l]);let o=ef.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function bm(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function vm(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Wo=class i extends Ne{constructor(e=new di([new J(.5,.5),new J(-.5,.5),new J(-.5,-.5),new J(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new pe(s,3)),this.setAttribute("uv",new pe(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:Ry,_,v=!1,S,w,C,b;if(g){_=g.getSpacedPoints(h),v=!0,u=!1;let K=g.isCatmullRomCurve3?g.closed:!1;S=g.computeFrenetFrames(h,K),w=new I,C=new I,b=new I}u||(m=0,f=0,p=0,x=0);let E=o.extractPoints(c),P=E.shape,R=E.holes;if(!On.isClockWise(P)){P=P.reverse();for(let K=0,se=R.length;K<se;K++){let j=R[K];On.isClockWise(j)&&(R[K]=j.reverse())}}function O(K){let j=10000000000000001e-36,ve=K[0];for(let ge=1;ge<=K.length;ge++){let We=ge%K.length,L=K[We],Ze=L.x-ve.x,Ie=L.y-ve.y,Xe=Ze*Ze+Ie*Ie,re=Math.max(Math.abs(L.x),Math.abs(L.y),Math.abs(ve.x),Math.abs(ve.y)),dt=j*re*re;if(Xe<=dt){K.splice(We,1),ge--;continue}ve=L}}O(P),R.forEach(O);let G=R.length,U=P;for(let K=0;K<G;K++){let se=R[K];P=P.concat(se)}function B(K,se,j){return se||Re("ExtrudeGeometry: vec does not exist"),K.clone().addScaledVector(se,j)}let z=P.length;function Q(K,se,j){let ve,ge,We,L=K.x-se.x,Ze=K.y-se.y,Ie=j.x-K.x,Xe=j.y-K.y,re=L*L+Ze*Ze,dt=L*Xe-Ze*Ie;if(Math.abs(dt)>Number.EPSILON){let A=Math.sqrt(re),M=Math.sqrt(Ie*Ie+Xe*Xe),k=se.x-Ze/A,Y=se.y+L/A,ee=j.x-Xe/M,ae=j.y+Ie/M,he=((ee-k)*Xe-(ae-Y)*Ie)/(L*Xe-Ze*Ie);ve=k+L*he-K.x,ge=Y+Ze*he-K.y;let X=ve*ve+ge*ge;if(X<=2)return new J(ve,ge);We=Math.sqrt(X/2)}else{let A=!1;L>Number.EPSILON?Ie>Number.EPSILON&&(A=!0):L<-Number.EPSILON?Ie<-Number.EPSILON&&(A=!0):Math.sign(Ze)===Math.sign(Xe)&&(A=!0),A?(ve=-Ze,ge=L,We=Math.sqrt(re)):(ve=L,ge=Ze,We=Math.sqrt(re/2))}return new J(ve/We,ge/We)}let ne=[];for(let K=0,se=U.length,j=se-1,ve=K+1;K<se;K++,j++,ve++)j===se&&(j=0),ve===se&&(ve=0),ne[K]=Q(U[K],U[j],U[ve]);let me=[],ye,Ce=ne.concat();for(let K=0,se=G;K<se;K++){let j=R[K];ye=[];for(let ve=0,ge=j.length,We=ge-1,L=ve+1;ve<ge;ve++,We++,L++)We===ge&&(We=0),L===ge&&(L=0),ye[ve]=Q(j[ve],j[We],j[L]);me.push(ye),Ce=Ce.concat(ye)}let et;if(m===0)et=On.triangulateShape(U,R);else{let K=[],se=[];for(let j=0;j<m;j++){let ve=j/m,ge=f*Math.cos(ve*Math.PI/2),We=p*Math.sin(ve*Math.PI/2)+x;for(let L=0,Ze=U.length;L<Ze;L++){let Ie=B(U[L],ne[L],We);Le(Ie.x,Ie.y,-ge),ve===0&&K.push(Ie)}for(let L=0,Ze=G;L<Ze;L++){let Ie=R[L];ye=me[L];let Xe=[];for(let re=0,dt=Ie.length;re<dt;re++){let A=B(Ie[re],ye[re],We);Le(A.x,A.y,-ge),ve===0&&Xe.push(A)}ve===0&&se.push(Xe)}}et=On.triangulateShape(K,se)}let at=et.length,Ye=p+x;for(let K=0;K<z;K++){let se=u?B(P[K],Ce[K],Ye):P[K];v?(C.copy(S.normals[0]).multiplyScalar(se.x),w.copy(S.binormals[0]).multiplyScalar(se.y),b.copy(_[0]).add(C).add(w),Le(b.x,b.y,b.z)):Le(se.x,se.y,0)}for(let K=1;K<=h;K++)for(let se=0;se<z;se++){let j=u?B(P[se],Ce[se],Ye):P[se];v?(C.copy(S.normals[K]).multiplyScalar(j.x),w.copy(S.binormals[K]).multiplyScalar(j.y),b.copy(_[K]).add(C).add(w),Le(b.x,b.y,b.z)):Le(j.x,j.y,d/h*K)}for(let K=m-1;K>=0;K--){let se=K/m,j=f*Math.cos(se*Math.PI/2),ve=p*Math.sin(se*Math.PI/2)+x;for(let ge=0,We=U.length;ge<We;ge++){let L=B(U[ge],ne[ge],ve);Le(L.x,L.y,d+j)}for(let ge=0,We=R.length;ge<We;ge++){let L=R[ge];ye=me[ge];for(let Ze=0,Ie=L.length;Ze<Ie;Ze++){let Xe=B(L[Ze],ye[Ze],ve);v?Le(Xe.x,Xe.y+_[h-1].y,_[h-1].x+j):Le(Xe.x,Xe.y,d+j)}}}$(),_e();function $(){let K=s.length/3;if(u){let se=0,j=z*se;for(let ve=0;ve<at;ve++){let ge=et[ve];He(ge[2]+j,ge[1]+j,ge[0]+j)}se=h+m*2,j=z*se;for(let ve=0;ve<at;ve++){let ge=et[ve];He(ge[0]+j,ge[1]+j,ge[2]+j)}}else{for(let se=0;se<at;se++){let j=et[se];He(j[2],j[1],j[0])}for(let se=0;se<at;se++){let j=et[se];He(j[0]+z*h,j[1]+z*h,j[2]+z*h)}}n.addGroup(K,s.length/3-K,0)}function _e(){let K=s.length/3,se=0;oe(U,se),se+=U.length;for(let j=0,ve=R.length;j<ve;j++){let ge=R[j];oe(ge,se),se+=ge.length}n.addGroup(K,s.length/3-K,1)}function oe(K,se){let j=K.length;for(;--j>=0;){let ve=j,ge=j-1;ge<0&&(ge=K.length-1);for(let We=0,L=h+m*2;We<L;We++){let Ze=z*We,Ie=z*(We+1),Xe=se+ve+Ze,re=se+ge+Ze,dt=se+ge+Ie,A=se+ve+Ie;Be(Xe,re,dt,A)}}}function Le(K,se,j){l.push(K),l.push(se),l.push(j)}function He(K,se,j){ot(K),ot(se),ot(j);let ve=s.length/3,ge=y.generateTopUV(n,s,ve-3,ve-2,ve-1);Ge(ge[0]),Ge(ge[1]),Ge(ge[2])}function Be(K,se,j,ve){ot(K),ot(se),ot(ve),ot(se),ot(j),ot(ve);let ge=s.length/3,We=y.generateSideWallUV(n,s,ge-6,ge-3,ge-2,ge-1);Ge(We[0]),Ge(We[1]),Ge(We[3]),Ge(We[1]),Ge(We[2]),Ge(We[3])}function ot(K){s.push(l[K*3+0]),s.push(l[K*3+1]),s.push(l[K*3+2])}function Ge(K){r.push(K.x),r.push(K.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Iy(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new kh[s.type]().fromJSON(s)),new i(n,e.options)}},Ry={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new J(r,a),new J(o,l),new J(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],d=e[n*3+2],u=e[s*3],f=e[s*3+1],p=e[s*3+2],x=e[r*3],m=e[r*3+1],g=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new J(a,1-l),new J(c,1-d),new J(u,1-p),new J(x,1-g)]:[new J(o,1-l),new J(h,1-d),new J(f,1-p),new J(m,1-g)]}};function Iy(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Qn=class i extends Oi{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Xo=class i extends Ne{constructor(e=[new J(0,-.5),new J(.5,0),new J(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Ve(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/t,d=new I,u=new J,f=new I,p=new I,x=new I,m=0,g=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:m=e[y+1].x-e[y].x,g=e[y+1].y-e[y].y,f.x=g*1,f.y=-m,f.z=g*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:m=e[y+1].x-e[y].x,g=e[y+1].y-e[y].y,f.x=g*1,f.y=-m,f.z=g*0,p.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(p)}for(let y=0;y<=t;y++){let _=n+y*h*s,v=Math.sin(_),S=Math.cos(_);for(let w=0;w<=e.length-1;w++){d.x=e[w].x*v,d.y=e[w].y,d.z=e[w].x*S,a.push(d.x,d.y,d.z),u.x=y/t,u.y=w/(e.length-1),o.push(u.x,u.y);let C=l[3*w+0]*v,b=l[3*w+1],E=l[3*w+0]*S;c.push(C,b,E)}}for(let y=0;y<t;y++)for(let _=0;_<e.length-1;_++){let v=_+y*e.length,S=v,w=v+e.length,C=v+e.length+1,b=v+1;r.push(S,w,b),r.push(C,b,w)}this.setIndex(r),this.setAttribute("position",new pe(a,3)),this.setAttribute("uv",new pe(o,2)),this.setAttribute("normal",new pe(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},fs=class i extends Oi{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Bi=class i extends Ne{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=e/o,u=t/l,f=[],p=[],x=[],m=[];for(let g=0;g<h;g++){let y=g*u-a;for(let _=0;_<c;_++){let v=_*d-r;p.push(v,-y,0),x.push(0,0,1),m.push(_/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<o;y++){let _=y+c*g,v=y+c*(g+1),S=y+1+c*(g+1),w=y+1+c*g;f.push(_,v,w),f.push(v,S,w)}this.setIndex(f),this.setAttribute("position",new pe(p,3)),this.setAttribute("normal",new pe(x,3)),this.setAttribute("uv",new pe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},tr=class i extends Ne{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],d=e,u=(t-e)/s,f=new I,p=new J;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){let g=r+m/n*a;f.x=d*Math.cos(g),f.y=d*Math.sin(g),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,h.push(p.x,p.y)}d+=u}for(let x=0;x<s;x++){let m=x*(n+1);for(let g=0;g<n;g++){let y=g+m,_=y,v=y+n+1,S=y+n+2,w=y+1;o.push(_,v,w),o.push(v,S,w)}}this.setIndex(o),this.setAttribute("position",new pe(l,3)),this.setAttribute("normal",new pe(c,3)),this.setAttribute("uv",new pe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},qo=class i extends Ne{constructor(e=new di([new J(0,.5),new J(-.5,-.5),new J(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new pe(s,3)),this.setAttribute("normal",new pe(r,3)),this.setAttribute("uv",new pe(a,2));function c(h){let d=s.length/3,u=h.extractPoints(t),f=u.shape,p=u.holes;On.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,g=p.length;m<g;m++){let y=p[m];On.isClockWise(y)===!0&&(p[m]=y.reverse())}let x=On.triangulateShape(f,p);for(let m=0,g=p.length;m<g;m++){let y=p[m];f=f.concat(y)}for(let m=0,g=f.length;m<g;m++){let y=f[m];s.push(y.x,y.y,0),r.push(0,0,1),a.push(y.x,y.y)}for(let m=0,g=x.length;m<g;m++){let y=x[m],_=y[0]+d,v=y[1]+d,S=y[2]+d;n.push(_,v,S),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Py(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}return new i(n,e.curveSegments)}};function Py(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var ps=class i extends Ne{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new I,u=new I,f=[],p=[],x=[],m=[];for(let g=0;g<=n;g++){let y=[],_=g/n,v=0;g===0&&a===0?v=.5/t:g===n&&l===Math.PI&&(v=-.5/t);for(let S=0;S<=t;S++){let w=S/t;d.x=-e*Math.cos(s+w*r)*Math.sin(a+_*o),d.y=e*Math.cos(a+_*o),d.z=e*Math.sin(s+w*r)*Math.sin(a+_*o),p.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),m.push(w+v,1-_),y.push(c++)}h.push(y)}for(let g=0;g<n;g++)for(let y=0;y<t;y++){let _=h[g][y+1],v=h[g][y],S=h[g+1][y],w=h[g+1][y+1];(g!==0||a>0)&&f.push(_,v,w),(g!==n-1||l<Math.PI)&&f.push(v,S,w)}this.setIndex(f),this.setAttribute("position",new pe(p,3)),this.setAttribute("normal",new pe(x,3)),this.setAttribute("uv",new pe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Yo=class i extends Oi{constructor(e=1,t=0){let n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],s=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,s,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},nr=class i extends Ne{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],d=[],u=new I,f=new I,p=new I;for(let x=0;x<=n;x++){let m=a+x/n*o;for(let g=0;g<=s;g++){let y=g/s*r;f.x=(e+t*Math.cos(m))*Math.cos(y),f.y=(e+t*Math.cos(m))*Math.sin(y),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),u.x=e*Math.cos(y),u.y=e*Math.sin(y),p.subVectors(f,u).normalize(),h.push(p.x,p.y,p.z),d.push(g/s),d.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=s;m++){let g=(s+1)*x+m-1,y=(s+1)*(x-1)+m-1,_=(s+1)*(x-1)+m,v=(s+1)*x+m;l.push(g,y,v),l.push(y,_,v)}this.setIndex(l),this.setAttribute("position",new pe(c,3)),this.setAttribute("normal",new pe(h,3)),this.setAttribute("uv",new pe(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},Zo=class i extends Ne{constructor(e=1,t=.4,n=64,s=8,r=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:s,p:r,q:a},n=Math.floor(n),s=Math.floor(s);let o=[],l=[],c=[],h=[],d=new I,u=new I,f=new I,p=new I,x=new I,m=new I,g=new I;for(let _=0;_<=n;++_){let v=_/n*r*Math.PI*2;y(v,r,a,e,f),y(v+.01,r,a,e,p),m.subVectors(p,f),g.addVectors(p,f),x.crossVectors(m,g),g.crossVectors(x,m),x.normalize(),g.normalize();for(let S=0;S<=s;++S){let w=S/s*Math.PI*2,C=-t*Math.cos(w),b=t*Math.sin(w);d.x=f.x+(C*g.x+b*x.x),d.y=f.y+(C*g.y+b*x.y),d.z=f.z+(C*g.z+b*x.z),l.push(d.x,d.y,d.z),u.subVectors(d,f).normalize(),c.push(u.x,u.y,u.z),h.push(_/n),h.push(S/s)}}for(let _=1;_<=n;_++)for(let v=1;v<=s;v++){let S=(s+1)*(_-1)+(v-1),w=(s+1)*_+(v-1),C=(s+1)*_+v,b=(s+1)*(_-1)+v;o.push(S,w,b),o.push(w,C,b)}this.setIndex(o),this.setAttribute("position",new pe(l,3)),this.setAttribute("normal",new pe(c,3)),this.setAttribute("uv",new pe(h,2));function y(_,v,S,w,C){let b=Math.cos(_),E=Math.sin(_),P=S/v*_,R=Math.cos(P);C.x=w*(2+R)*.5*b,C.y=w*(2+R)*E*.5,C.z=w*Math.sin(P)*.5}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},$o=class i extends Ne{constructor(e=new ca(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new I,l=new I,c=new J,h=new I,d=[],u=[],f=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new pe(d,3)),this.setAttribute("normal",new pe(u,3)),this.setAttribute("uv",new pe(f,2));function x(){for(let _=0;_<t;_++)m(_);m(r===!1?t:0),y(),g()}function m(_){h=e.getPointAt(_/t,h);let v=a.normals[_],S=a.binormals[_];for(let w=0;w<=s;w++){let C=w/s*Math.PI*2,b=Math.sin(C),E=-Math.cos(C);l.x=E*v.x+b*S.x,l.y=E*v.y+b*S.y,l.z=E*v.z+b*S.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,d.push(o.x,o.y,o.z)}}function g(){for(let _=1;_<=t;_++)for(let v=1;v<=s;v++){let S=(s+1)*(_-1)+(v-1),w=(s+1)*_+(v-1),C=(s+1)*_+v,b=(s+1)*(_-1)+v;p.push(S,w,b),p.push(w,C,b)}}function y(){for(let _=0;_<=t;_++)for(let v=0;v<=s;v++)c.x=_/t,c.y=v/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new kh[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Jo=class extends Ne{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,s=new I,r=new I;if(e.index!==null){let a=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let d=l[c],u=d.start,f=d.count;for(let p=u,x=u+f;p<x;p+=3)for(let m=0;m<3;m++){let g=o.getX(p+m),y=o.getX(p+(m+1)%3);s.fromBufferAttribute(a,g),r.fromBufferAttribute(a,y),Mm(s,r,n)===!0&&(t.push(s.x,s.y,s.z),t.push(r.x,r.y,r.z))}}}else{let a=e.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,d=3*o+(c+1)%3;s.fromBufferAttribute(a,h),r.fromBufferAttribute(a,d),Mm(s,r,n)===!0&&(t.push(s.x,s.y,s.z),t.push(r.x,r.y,r.z))}}this.setAttribute("position",new pe(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function Mm(i,e,t){let n=`${i.x},${i.y},${i.z}-${e.x},${e.y},${e.z}`,s=`${e.x},${e.y},${e.z}-${i.x},${i.y},${i.z}`;return t.has(n)===!0||t.has(s)===!0?!1:(t.add(n),t.add(s),!0)}var wm=Object.freeze({__proto__:null,BoxGeometry:mi,CapsuleGeometry:Lo,CircleGeometry:Do,ConeGeometry:ds,CylinderGeometry:us,DodecahedronGeometry:No,EdgesGeometry:Uo,ExtrudeGeometry:Wo,IcosahedronGeometry:Qn,LatheGeometry:Xo,OctahedronGeometry:fs,PlaneGeometry:Bi,PolyhedronGeometry:Oi,RingGeometry:tr,ShapeGeometry:qo,SphereGeometry:ps,TetrahedronGeometry:Yo,TorusGeometry:nr,TorusKnotGeometry:Zo,TubeGeometry:$o,WireframeGeometry:Jo}),Ko=class extends qt{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new ie(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};function fr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Sm(s))s.isRenderTargetTexture?(ue("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Sm(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function fn(i){let e={};for(let t=0;t<i.length;t++){let n=fr(i[t]);for(let s in n)e[s]=n[s]}return e}function Sm(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Ly(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Zf(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}var oc={clone:fr,merge:fn},Dy=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ny=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,At=class extends qt{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Dy,this.fragmentShader=Ny,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=fr(e.uniforms),this.uniformsGroups=Ly(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},da=class extends At{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},fa=class extends qt{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ie(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_i,this.normalScale=new J(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},jo=class extends fa{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new J(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ve(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ie(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ie(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ie(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Qo=class extends qt{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new ie(16777215),this.specular=new ie(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_i,this.normalScale=new J(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=wa,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},el=class extends qt{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new ie(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_i,this.normalScale=new J(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},tl=class extends qt{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_i,this.normalScale=new J(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}},gi=class extends qt{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_i,this.normalScale=new J(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=wa,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},pa=class extends qt{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=kf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ma=class extends qt{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},nl=class extends qt{constructor(e){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new ie(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_i,this.normalScale=new J(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={MATCAP:""},this.color.copy(e.color),this.matcap=e.matcap,this.map=e.map,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this.fog=e.fog,this}},il=class extends Gt{constructor(e){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}};function Vs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function J0(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function tf(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let l=0;l!==e;++l)s[a++]=i[o+l]}return s}function $f(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}function Uy(i,e,t,n,s=30){let r=i.clone();r.name=e;let a=[];for(let l=0;l<r.tracks.length;++l){let c=r.tracks[l],h=c.getValueSize(),d=[],u=[];for(let f=0;f<c.times.length;++f){let p=c.times[f]*s;if(!(p<t||p>=n)){d.push(c.times[f]);for(let x=0;x<h;++x)u.push(c.values[f*h+x])}}d.length!==0&&(c.times=Vs(d,c.times.constructor),c.values=Vs(u,c.values.constructor),a.push(c))}r.tracks=a;let o=1/0;for(let l=0;l<r.tracks.length;++l)o>r.tracks[l].times[0]&&(o=r.tracks[l].times[0]);for(let l=0;l<r.tracks.length;++l)r.tracks[l].shift(-1*o);return r.resetDuration(),r}function Fy(i,e=0,t=i,n=30){n<=0&&(n=30);let s=t.tracks.length,r=e/n;for(let a=0;a<s;++a){let o=t.tracks[a],l=o.ValueTypeName;if(l==="bool"||l==="string")continue;let c=i.tracks.find(function(g){return g.name===o.name&&g.ValueTypeName===l});if(c===void 0)continue;let h=0,d=o.getValueSize();o.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(h=d/3);let u=0,f=c.getValueSize();c.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(u=f/3);let p=o.times.length-1,x;if(r<=o.times[0]){let g=h,y=d-h;x=o.values.slice(g,y)}else if(r>=o.times[p]){let g=p*d+h,y=g+d-h;x=o.values.slice(g,y)}else{let g=o.createInterpolant(),y=h,_=d-h;g.evaluate(r),x=g.resultBuffer.slice(y,_)}l==="quaternion"&&new Et().fromArray(x).normalize().conjugate().toArray(x);let m=c.times.length;for(let g=0;g<m;++g){let y=g*f+u;if(l==="quaternion")Et.multiplyQuaternionsFlat(c.values,y,x,0,c.values,y);else{let _=f-u*2;for(let v=0;v<_;++v)c.values[y+v]-=x[v]}}}return i.blendMode=Hu,i}var Oh=class{static convertArray(e,t){return Vs(e,t)}static isTypedArray(e){return k0(e)}static getKeyframeOrder(e){return J0(e)}static sortedArray(e,t,n){return tf(e,t,n)}static flattenJSON(e,t,n,s){$f(e,t,n,s)}static subclip(e,t,n,s,r=30){return Uy(e,t,n,s,r)}static makeClipAdditive(e,t=0,n=e,s=30){return Fy(e,t,n,s)}},zi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let a;n:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break t}a=t.length;break n}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break t}a=n,n=0;break n}break e}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},sl=class extends zi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:is,endingEnd:is}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case ss:r=e,o=2*t-n;break;case qr:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ss:a=e,l=2*n-t;break;case qr:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,p=(n-t)/(s-t),x=p*p,m=x*p,g=-u*m+2*u*x-u*p,y=(1+u)*m+(-1.5-2*u)*x+(-.5+u)*p+1,_=(-1-f)*m+(1.5+f)*x+.5*p,v=f*m-f*x;for(let S=0;S!==o;++S)r[S]=g*a[h+S]+y*a[c+S]+_*a[l+S]+v*a[d+S];return r}},ga=class extends zi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},rl=class extends zi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},al=class extends zi{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.settings||this.DefaultSettings_,d=h.inTangents,u=h.outTangents;if(!d||!u){let x=(n-t)/(s-t),m=1-x;for(let g=0;g!==o;++g)r[g]=a[c+g]*m+a[l+g]*x;return r}let f=o*2,p=e-1;for(let x=0;x!==o;++x){let m=a[c+x],g=a[l+x],y=p*f+x*2,_=u[y],v=u[y+1],S=e*f+x*2,w=d[S],C=d[S+1],b=(n-t)/(s-t),E,P,R,D,O;for(let G=0;G<8;G++){E=b*b,P=E*b,R=1-b,D=R*R,O=D*R;let B=O*t+3*D*b*_+3*R*E*w+P*s-n;if(Math.abs(B)<1e-10)break;let z=3*D*(_-t)+6*R*b*(w-_)+3*E*(s-w);if(Math.abs(z)<1e-10)break;b=b-B/z,b=Math.max(0,Math.min(1,b))}r[x]=O*m+3*D*b*v+3*R*E*C+P*g}return r}},yn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Vs(t,this.TimeBufferType),this.values=Vs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Vs(e.times,Array),values:Vs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new rl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ga(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new sl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new al(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.settings=this.settings),t}setInterpolation(e){let t;switch(e){case Xr:t=this.InterpolantFactoryMethodDiscrete;break;case _o:t=this.InterpolantFactoryMethodLinear;break;case ro:t=this.InterpolantFactoryMethodSmooth;break;case _h:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ue("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Xr;case this.InterpolantFactoryMethodLinear:return _o;case this.InterpolantFactoryMethodSmooth:return ro;case this.InterpolantFactoryMethodBezier:return _h}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Re("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Re("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Re("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Re("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&k0(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Re("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ro,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let d=o*n,u=d-n,f=d+n;for(let p=0;p!==n;++p){let x=t[d+p];if(x!==t[u+p]||x!==t[f+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*n,u=a*n;for(let f=0;f!==n;++f)t[u+f]=t[d+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};yn.prototype.ValueTypeName="";yn.prototype.TimeBufferType=Float32Array;yn.prototype.ValueBufferType=Float32Array;yn.prototype.DefaultInterpolation=_o;var xi=class extends yn{constructor(e,t,n){super(e,t,n)}};xi.prototype.ValueTypeName="bool";xi.prototype.ValueBufferType=Array;xi.prototype.DefaultInterpolation=Xr;xi.prototype.InterpolantFactoryMethodLinear=void 0;xi.prototype.InterpolantFactoryMethodSmooth=void 0;var xa=class extends yn{constructor(e,t,n,s){super(e,t,n,s)}};xa.prototype.ValueTypeName="color";var ms=class extends yn{constructor(e,t,n,s){super(e,t,n,s)}};ms.prototype.ValueTypeName="number";var ol=class extends zi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Et.slerpFlat(r,0,a,c-o,a,c,l);return r}},gs=class extends yn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new ol(this.times,this.values,this.getValueSize(),e)}};gs.prototype.ValueTypeName="quaternion";gs.prototype.InterpolantFactoryMethodSmooth=void 0;var yi=class extends yn{constructor(e,t,n){super(e,t,n)}};yi.prototype.ValueTypeName="string";yi.prototype.ValueBufferType=Array;yi.prototype.DefaultInterpolation=Xr;yi.prototype.InterpolantFactoryMethodLinear=void 0;yi.prototype.InterpolantFactoryMethodSmooth=void 0;var xs=class extends yn{constructor(e,t,n,s){super(e,t,n,s)}};xs.prototype.ValueTypeName="vector";var ys=class{constructor(e="",t=-1,n=[],s=sc){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Pn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(Oy(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(yn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let h=J0(l);l=tf(l,1,h),c=tf(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new ms(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],h=c.name.match(r);if(h&&h.length>1){let d=h[1],u=s[d];u||(s[d]=u=[]),u.push(c)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}static parseAnimation(e,t){if(ue("AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return Re("AnimationClip: No animation in JSONLoader data."),null;let n=function(d,u,f,p,x){if(f.length!==0){let m=[],g=[];$f(f,m,g,p),m.length!==0&&x.push(new d(u,m,g))}},s=[],r=e.name||"default",a=e.fps||30,o=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let d=0;d<c.length;d++){let u=c[d].keys;if(!(!u||u.length===0))if(u[0].morphTargets){let f={},p;for(p=0;p<u.length;p++)if(u[p].morphTargets)for(let x=0;x<u[p].morphTargets.length;x++)f[u[p].morphTargets[x]]=-1;for(let x in f){let m=[],g=[];for(let y=0;y!==u[p].morphTargets.length;++y){let _=u[p];m.push(_.time),g.push(_.morphTarget===x?1:0)}s.push(new ms(".morphTargetInfluence["+x+"]",m,g))}l=f.length*a}else{let f=".bones["+t[d].name+"]";n(xs,f+".position",u,"pos",s),n(gs,f+".quaternion",u,"rot",s),n(xs,f+".scale",u,"scl",s)}}return s.length===0?null:new this(r,l,s,o)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function ky(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ms;case"vector":case"vector2":case"vector3":case"vector4":return xs;case"color":return xa;case"quaternion":return gs;case"bool":case"boolean":return xi;case"string":return yi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Oy(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=ky(i.type);if(i.times===void 0){let t=[],n=[];$f(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var $n={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Tm(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Tm(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Tm(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var ya=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Jf=new ya,en=class{constructor(e){this.manager=e!==void 0?e:Jf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};en.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ii={},nf=class extends Error{constructor(e,t){super(e),this.response=t}},Bn=class extends en{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=$n.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Ii[e]!==void 0){Ii[e].push({onLoad:t,onProgress:n,onError:s});return}Ii[e]=[],Ii[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&ue("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Ii[e],d=c.body.getReader(),u=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=u?parseInt(u):0,p=f!==0,x=0,m=new ReadableStream({start(g){y();function y(){d.read().then(({done:_,value:v})=>{if(_)g.close();else{x+=v.byteLength;let S=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:f});for(let w=0,C=h.length;w<C;w++){let b=h[w];b.onProgress&&b.onProgress(S)}g.enqueue(v),y()}},_=>{g.error(_)})}}});return new Response(m)}else throw new nf(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let d=/charset="?([^;"\s]*)"?/i.exec(o),u=d&&d[1]?d[1].toLowerCase():void 0,f=new TextDecoder(u);return c.arrayBuffer().then(p=>f.decode(p))}}}).then(c=>{$n.add(`file:${e}`,c);let h=Ii[e];delete Ii[e];for(let d=0,u=h.length;d<u;d++){let f=h[d];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=Ii[e];if(h===void 0)throw this.manager.itemError(e),c;delete Ii[e];for(let d=0,u=h.length;d<u;d++){let f=h[d];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Bh=class extends en{constructor(e){super(e)}load(e,t,n,s){let r=this,a=new Bn(this.manager);a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(o){try{t(r.parse(JSON.parse(o)))}catch(l){s?s(l):Re(l),r.manager.itemError(e)}},n,s)}parse(e){let t=[];for(let n=0;n<e.length;n++){let s=ys.parse(e[n]);t.push(s)}return t}},zh=class extends en{constructor(e){super(e)}load(e,t,n,s){let r=this,a=[],o=new Ks,l=new Bn(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(r.withCredentials);let c=0;function h(d){l.load(e[d],function(u){let f=r.parse(u,!0);a[d]={width:f.width,height:f.height,format:f.format,mipmaps:f.mipmaps},c+=1,c===6&&(f.mipmapCount===1&&(o.minFilter=xt),o.image=a,o.format=f.format,o.needsUpdate=!0,t&&t(o))},n,s)}if(Array.isArray(e))for(let d=0,u=e.length;d<u;++d)h(d);else l.load(e,function(d){let u=r.parse(d,!0);if(u.isCubemap){let f=u.mipmaps.length/u.mipmapCount;for(let p=0;p<f;p++){a[p]={mipmaps:[]};for(let x=0;x<u.mipmapCount;x++)a[p].mipmaps.push(u.mipmaps[p*u.mipmapCount+x]),a[p].format=u.format,a[p].width=u.width,a[p].height=u.height}o.image=a}else o.image.width=u.width,o.image.height=u.height,o.mipmaps=u.mipmaps;u.mipmapCount===1&&(o.minFilter=xt),o.format=u.format,o.needsUpdate=!0,t&&t(o)},n,s);return o}},Fr=new WeakMap,_s=class extends en{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=$n.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let d=Fr.get(a);d===void 0&&(d=[],Fr.set(a,d)),d.push({onLoad:t,onError:s})}return a}let o=Jr("img");function l(){h(),t&&t(this);let d=Fr.get(this)||[];for(let u=0;u<d.length;u++){let f=d[u];f.onLoad&&f.onLoad(this)}Fr.delete(this),r.manager.itemEnd(e)}function c(d){h(),s&&s(d),$n.remove(`image:${e}`);let u=Fr.get(this)||[];for(let f=0;f<u.length;f++){let p=u[f];p.onError&&p.onError(d)}Fr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),$n.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}},Vh=class extends en{constructor(e){super(e)}load(e,t,n,s){let r=new hs;r.colorSpace=mn;let a=new _s(this.manager);a.setCrossOrigin(this.crossOrigin),a.setPath(this.path);let o=0;function l(c){a.load(e[c],function(h){r.images[c]=h,o++,o===6&&(r.needsUpdate=!0,t&&t(r))},void 0,s)}for(let c=0;c<e.length;++c)l(c);return r}},Hh=class extends en{constructor(e){super(e)}load(e,t,n,s){let r=this,a=new Qt,o=new Bn(this.manager);return o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(r.withCredentials),o.load(e,function(l){let c;try{c=r.parse(l)}catch(h){s!==void 0?s(h):Re(h);return}c.image!==void 0?a.image=c.image:c.data!==void 0&&(a.image.width=c.width,a.image.height=c.height,a.image.data=c.data),a.wrapS=c.wrapS!==void 0?c.wrapS:xn,a.wrapT=c.wrapT!==void 0?c.wrapT:xn,a.magFilter=c.magFilter!==void 0?c.magFilter:xt,a.minFilter=c.minFilter!==void 0?c.minFilter:xt,a.anisotropy=c.anisotropy!==void 0?c.anisotropy:1,c.colorSpace!==void 0&&(a.colorSpace=c.colorSpace),c.flipY!==void 0&&(a.flipY=c.flipY),c.format!==void 0&&(a.format=c.format),c.type!==void 0&&(a.type=c.type),c.mipmaps!==void 0&&(a.mipmaps=c.mipmaps,a.minFilter=ii),c.mipmapCount===1&&(a.minFilter=xt),c.generateMipmaps!==void 0&&(a.generateMipmaps=c.generateMipmaps),a.needsUpdate=!0,t&&t(a,c)},n,s),a}},Gh=class extends en{constructor(e){super(e)}load(e,t,n,s){let r=new Dt,a=new _s(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},ei=class extends ht{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ie(e),this.intensity=t}dispose(){this.dispatchEvent({type:"dispose"})}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ir=class extends ei{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ht.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ie(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Gd=new Oe,Em=new I,Am=new I,ll=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new J(512,512),this.mapType=_n,this.map=null,this.mapPass=null,this.matrix=new Oe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fi,this._frameExtents=new J(1,1),this._viewportCount=1,this._viewports=[new pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Em.setFromMatrixPosition(e.matrixWorld),t.position.copy(Em),Am.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Am),t.updateMatrixWorld(),Gd.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Gd,t.coordinateSystem,t.reversedDepth),t.coordinateSystem===os||t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Gd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ch=new I,hh=new Et,ui=new I,sr=class extends ht{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Oe,this.projectionMatrix=new Oe,this.projectionMatrixInverse=new Oe,this.coordinateSystem=wn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ch,hh,ui),ui.x===1&&ui.y===1&&ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ch,hh,ui.set(1,1,1)).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorld.decompose(ch,hh,ui),ui.x===1&&ui.y===1&&ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ch,hh,ui.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},es=new I,Cm=new J,Rm=new J,Pt=class extends sr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Gs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Hs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Gs*2*Math.atan(Math.tan(Hs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){es.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(es.x,es.y).multiplyScalar(-e/es.z),es.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(es.x,es.y).multiplyScalar(-e/es.z)}getViewSize(e,t){return this.getViewBounds(e,Cm,Rm),t.subVectors(Rm,Cm)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Hs*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},sf=class extends ll{constructor(){super(new Pt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Gs*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},cl=class extends ei{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ht.DEFAULT_UP),this.updateMatrix(),this.target=new ht,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new sf}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},rf=class extends ll{constructor(){super(new Pt(90,1,.5,500)),this.isPointLightShadow=!0}},rr=class extends ei{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new rf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},bs=class extends sr{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},af=class extends ll{constructor(){super(new bs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ar=class extends ei{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ht.DEFAULT_UP),this.updateMatrix(),this.target=new ht,this.shadow=new af}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},hl=class extends ei{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}},ul=class extends ei{constructor(e,t,n=10,s=10){super(e,t),this.isRectAreaLight=!0,this.type="RectAreaLight",this.width=n,this.height=s}get power(){return this.intensity*this.width*this.height*Math.PI}set power(e){this.intensity=e/(this.width*this.height*Math.PI)}copy(e){return super.copy(e),this.width=e.width,this.height=e.height,this}toJSON(e){let t=super.toJSON(e);return t.object.width=this.width,t.object.height=this.height,t}},_a=class{constructor(){this.isSphericalHarmonics3=!0,this.coefficients=[];for(let e=0;e<9;e++)this.coefficients.push(new I)}set(e){for(let t=0;t<9;t++)this.coefficients[t].copy(e[t]);return this}zero(){for(let e=0;e<9;e++)this.coefficients[e].set(0,0,0);return this}getAt(e,t){let n=e.x,s=e.y,r=e.z,a=this.coefficients;return t.copy(a[0]).multiplyScalar(.282095),t.addScaledVector(a[1],.488603*s),t.addScaledVector(a[2],.488603*r),t.addScaledVector(a[3],.488603*n),t.addScaledVector(a[4],1.092548*(n*s)),t.addScaledVector(a[5],1.092548*(s*r)),t.addScaledVector(a[6],.315392*(3*r*r-1)),t.addScaledVector(a[7],1.092548*(n*r)),t.addScaledVector(a[8],.546274*(n*n-s*s)),t}getIrradianceAt(e,t){let n=e.x,s=e.y,r=e.z,a=this.coefficients;return t.copy(a[0]).multiplyScalar(.886227),t.addScaledVector(a[1],2*.511664*s),t.addScaledVector(a[2],2*.511664*r),t.addScaledVector(a[3],2*.511664*n),t.addScaledVector(a[4],2*.429043*n*s),t.addScaledVector(a[5],2*.429043*s*r),t.addScaledVector(a[6],.743125*r*r-.247708),t.addScaledVector(a[7],2*.429043*n*r),t.addScaledVector(a[8],.429043*(n*n-s*s)),t}add(e){for(let t=0;t<9;t++)this.coefficients[t].add(e.coefficients[t]);return this}addScaledSH(e,t){for(let n=0;n<9;n++)this.coefficients[n].addScaledVector(e.coefficients[n],t);return this}scale(e){for(let t=0;t<9;t++)this.coefficients[t].multiplyScalar(e);return this}lerp(e,t){for(let n=0;n<9;n++)this.coefficients[n].lerp(e.coefficients[n],t);return this}equals(e){for(let t=0;t<9;t++)if(!this.coefficients[t].equals(e.coefficients[t]))return!1;return!0}copy(e){return this.set(e.coefficients)}clone(){return new this.constructor().copy(this)}fromArray(e,t=0){let n=this.coefficients;for(let s=0;s<9;s++)n[s].fromArray(e,t+s*3);return this}toArray(e=[],t=0){let n=this.coefficients;for(let s=0;s<9;s++)n[s].toArray(e,t+s*3);return e}static getBasisAt(e,t){let n=e.x,s=e.y,r=e.z;t[0]=.282095,t[1]=.488603*s,t[2]=.488603*r,t[3]=.488603*n,t[4]=1.092548*n*s,t[5]=1.092548*s*r,t[6]=.315392*(3*r*r-1),t[7]=1.092548*n*r,t[8]=.546274*(n*n-s*s)}},dl=class extends ei{constructor(e=new _a,t=1){super(void 0,t),this.isLightProbe=!0,this.sh=e}copy(e){return super.copy(e),this.sh.copy(e.sh),this}toJSON(e){let t=super.toJSON(e);return t.object.sh=this.sh.toArray(),t}},fl=class i extends en{constructor(e){super(e),this.textures={}}load(e,t,n,s){let r=this,a=new Bn(r.manager);a.setPath(r.path),a.setRequestHeader(r.requestHeader),a.setWithCredentials(r.withCredentials),a.load(e,function(o){try{t(r.parse(JSON.parse(o)))}catch(l){s?s(l):Re(l),r.manager.itemError(e)}},n,s)}parse(e){let t=this.textures;function n(r){return t[r]===void 0&&ue("MaterialLoader: Undefined texture",r),t[r]}let s=this.createMaterialFromType(e.type);if(e.uuid!==void 0&&(s.uuid=e.uuid),e.name!==void 0&&(s.name=e.name),e.color!==void 0&&s.color!==void 0&&s.color.setHex(e.color),e.roughness!==void 0&&(s.roughness=e.roughness),e.metalness!==void 0&&(s.metalness=e.metalness),e.sheen!==void 0&&(s.sheen=e.sheen),e.sheenColor!==void 0&&(s.sheenColor=new ie().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(s.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&s.emissive!==void 0&&s.emissive.setHex(e.emissive),e.specular!==void 0&&s.specular!==void 0&&s.specular.setHex(e.specular),e.specularIntensity!==void 0&&(s.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&s.specularColor!==void 0&&s.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(s.shininess=e.shininess),e.clearcoat!==void 0&&(s.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(s.dispersion=e.dispersion),e.iridescence!==void 0&&(s.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(s.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(s.transmission=e.transmission),e.thickness!==void 0&&(s.thickness=e.thickness),e.attenuationDistance!==void 0&&(s.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&s.attenuationColor!==void 0&&s.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(s.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(s.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(s.fog=e.fog),e.flatShading!==void 0&&(s.flatShading=e.flatShading),e.blending!==void 0&&(s.blending=e.blending),e.combine!==void 0&&(s.combine=e.combine),e.side!==void 0&&(s.side=e.side),e.shadowSide!==void 0&&(s.shadowSide=e.shadowSide),e.opacity!==void 0&&(s.opacity=e.opacity),e.transparent!==void 0&&(s.transparent=e.transparent),e.alphaTest!==void 0&&(s.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(s.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(s.depthFunc=e.depthFunc),e.depthTest!==void 0&&(s.depthTest=e.depthTest),e.depthWrite!==void 0&&(s.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(s.colorWrite=e.colorWrite),e.blendSrc!==void 0&&(s.blendSrc=e.blendSrc),e.blendDst!==void 0&&(s.blendDst=e.blendDst),e.blendEquation!==void 0&&(s.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(s.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(s.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(s.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&s.blendColor!==void 0&&s.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(s.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(s.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(s.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(s.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(s.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(s.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(s.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(s.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(s.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(s.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(s.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(s.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(s.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(s.rotation=e.rotation),e.linewidth!==void 0&&(s.linewidth=e.linewidth),e.dashSize!==void 0&&(s.dashSize=e.dashSize),e.gapSize!==void 0&&(s.gapSize=e.gapSize),e.scale!==void 0&&(s.scale=e.scale),e.polygonOffset!==void 0&&(s.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(s.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(s.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(s.dithering=e.dithering),e.alphaToCoverage!==void 0&&(s.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(s.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(s.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(s.allowOverride=e.allowOverride),e.visible!==void 0&&(s.visible=e.visible),e.toneMapped!==void 0&&(s.toneMapped=e.toneMapped),e.userData!==void 0&&(s.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?s.vertexColors=e.vertexColors>0:s.vertexColors=e.vertexColors),e.uniforms!==void 0)for(let r in e.uniforms){let a=e.uniforms[r];switch(s.uniforms[r]={},a.type){case"t":s.uniforms[r].value=n(a.value);break;case"c":s.uniforms[r].value=new ie().setHex(a.value);break;case"v2":s.uniforms[r].value=new J().fromArray(a.value);break;case"v3":s.uniforms[r].value=new I().fromArray(a.value);break;case"v4":s.uniforms[r].value=new pt().fromArray(a.value);break;case"m3":s.uniforms[r].value=new qe().fromArray(a.value);break;case"m4":s.uniforms[r].value=new Oe().fromArray(a.value);break;default:s.uniforms[r].value=a.value}}if(e.defines!==void 0&&(s.defines=e.defines),e.vertexShader!==void 0&&(s.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(s.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(s.glslVersion=e.glslVersion),e.extensions!==void 0)for(let r in e.extensions)s.extensions[r]=e.extensions[r];if(e.lights!==void 0&&(s.lights=e.lights),e.clipping!==void 0&&(s.clipping=e.clipping),e.size!==void 0&&(s.size=e.size),e.sizeAttenuation!==void 0&&(s.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(s.map=n(e.map)),e.matcap!==void 0&&(s.matcap=n(e.matcap)),e.alphaMap!==void 0&&(s.alphaMap=n(e.alphaMap)),e.bumpMap!==void 0&&(s.bumpMap=n(e.bumpMap)),e.bumpScale!==void 0&&(s.bumpScale=e.bumpScale),e.normalMap!==void 0&&(s.normalMap=n(e.normalMap)),e.normalMapType!==void 0&&(s.normalMapType=e.normalMapType),e.normalScale!==void 0){let r=e.normalScale;Array.isArray(r)===!1&&(r=[r,r]),s.normalScale=new J().fromArray(r)}return e.displacementMap!==void 0&&(s.displacementMap=n(e.displacementMap)),e.displacementScale!==void 0&&(s.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(s.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(s.roughnessMap=n(e.roughnessMap)),e.metalnessMap!==void 0&&(s.metalnessMap=n(e.metalnessMap)),e.emissiveMap!==void 0&&(s.emissiveMap=n(e.emissiveMap)),e.emissiveIntensity!==void 0&&(s.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(s.specularMap=n(e.specularMap)),e.specularIntensityMap!==void 0&&(s.specularIntensityMap=n(e.specularIntensityMap)),e.specularColorMap!==void 0&&(s.specularColorMap=n(e.specularColorMap)),e.envMap!==void 0&&(s.envMap=n(e.envMap)),e.envMapRotation!==void 0&&s.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(s.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(s.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(s.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(s.lightMap=n(e.lightMap)),e.lightMapIntensity!==void 0&&(s.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(s.aoMap=n(e.aoMap)),e.aoMapIntensity!==void 0&&(s.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(s.gradientMap=n(e.gradientMap)),e.clearcoatMap!==void 0&&(s.clearcoatMap=n(e.clearcoatMap)),e.clearcoatRoughnessMap!==void 0&&(s.clearcoatRoughnessMap=n(e.clearcoatRoughnessMap)),e.clearcoatNormalMap!==void 0&&(s.clearcoatNormalMap=n(e.clearcoatNormalMap)),e.clearcoatNormalScale!==void 0&&(s.clearcoatNormalScale=new J().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(s.iridescenceMap=n(e.iridescenceMap)),e.iridescenceThicknessMap!==void 0&&(s.iridescenceThicknessMap=n(e.iridescenceThicknessMap)),e.transmissionMap!==void 0&&(s.transmissionMap=n(e.transmissionMap)),e.thicknessMap!==void 0&&(s.thicknessMap=n(e.thicknessMap)),e.anisotropyMap!==void 0&&(s.anisotropyMap=n(e.anisotropyMap)),e.sheenColorMap!==void 0&&(s.sheenColorMap=n(e.sheenColorMap)),e.sheenRoughnessMap!==void 0&&(s.sheenRoughnessMap=n(e.sheenRoughnessMap)),s}setTextures(e){return this.textures=e,this}createMaterialFromType(e){return i.createMaterialFromType(e)}static createMaterialFromType(e){let t={ShadowMaterial:Ko,SpriteMaterial:ta,RawShaderMaterial:da,ShaderMaterial:At,PointsMaterial:ia,MeshPhysicalMaterial:jo,MeshStandardMaterial:fa,MeshPhongMaterial:Qo,MeshToonMaterial:el,MeshNormalMaterial:tl,MeshLambertMaterial:gi,MeshDepthMaterial:pa,MeshDistanceMaterial:ma,MeshBasicMaterial:Tn,MeshMatcapMaterial:nl,LineDashedMaterial:il,LineBasicMaterial:Gt,Material:qt};return new t[e]}},ba=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},pl=class extends Ne{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},ml=class extends en{constructor(e){super(e)}load(e,t,n,s){let r=this,a=new Bn(r.manager);a.setPath(r.path),a.setRequestHeader(r.requestHeader),a.setWithCredentials(r.withCredentials),a.load(e,function(o){try{t(r.parse(JSON.parse(o)))}catch(l){s?s(l):Re(l),r.manager.itemError(e)}},n,s)}parse(e){let t={},n={};function s(f,p){if(t[p]!==void 0)return t[p];let m=f.interleavedBuffers[p],g=r(f,m.buffer),y=Vr(m.type,g),_=new Js(y,m.stride);return _.uuid=m.uuid,t[p]=_,_}function r(f,p){if(n[p]!==void 0)return n[p];let m=f.arrayBuffers[p],g=new Uint32Array(m).buffer;return n[p]=g,g}let a=e.isInstancedBufferGeometry?new pl:new Ne,o=e.data.index;if(o!==void 0){let f=Vr(o.type,o.array);a.setIndex(new Je(f,1))}let l=e.data.attributes;for(let f in l){let p=l[f],x;if(p.isInterleavedBufferAttribute){let m=s(e.data,p.data);x=new cs(m,p.itemSize,p.offset,p.normalized)}else{let m=Vr(p.type,p.array),g=p.isInstancedBufferAttribute?Ui:Je;x=new g(m,p.itemSize,p.normalized)}p.name!==void 0&&(x.name=p.name),p.usage!==void 0&&x.setUsage(p.usage),a.setAttribute(f,x)}let c=e.data.morphAttributes;if(c)for(let f in c){let p=c[f],x=[];for(let m=0,g=p.length;m<g;m++){let y=p[m],_;if(y.isInterleavedBufferAttribute){let v=s(e.data,y.data);_=new cs(v,y.itemSize,y.offset,y.normalized)}else{let v=Vr(y.type,y.array);_=new Je(v,y.itemSize,y.normalized)}y.name!==void 0&&(_.name=y.name),x.push(_)}a.morphAttributes[f]=x}e.data.morphTargetsRelative&&(a.morphTargetsRelative=!0);let d=e.data.groups||e.data.drawcalls||e.data.offsets;if(d!==void 0)for(let f=0,p=d.length;f!==p;++f){let x=d[f];a.addGroup(x.start,x.count,x.materialIndex)}let u=e.data.boundingSphere;return u!==void 0&&(a.boundingSphere=new Ht().fromJSON(u)),e.name&&(a.name=e.name),e.userData&&(a.userData=e.userData),a}},Wd={},Wh=class extends en{constructor(e){super(e)}load(e,t,n,s){let r=this,a=this.path===""?ba.extractUrlBase(e):this.path;this.resourcePath=this.resourcePath||a;let o=new Bn(this.manager);o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(l){let c=null;try{c=JSON.parse(l)}catch(d){s!==void 0&&s(d),Re("ObjectLoader: Can't parse "+e+".",d.message);return}let h=c.metadata;if(h===void 0||h.type===void 0||h.type.toLowerCase()==="geometry"){s!==void 0&&s(new Error("THREE.ObjectLoader: Can't load "+e)),Re("ObjectLoader: Can't load "+e);return}r.parse(c,t)},n,s)}async loadAsync(e,t){let n=this,s=this.path===""?ba.extractUrlBase(e):this.path;this.resourcePath=this.resourcePath||s;let r=new Bn(this.manager);r.setPath(this.path),r.setRequestHeader(this.requestHeader),r.setWithCredentials(this.withCredentials);let a=await r.loadAsync(e,t),o;try{o=JSON.parse(a)}catch(c){throw new Error("ObjectLoader: Can't parse "+e+". "+c.message)}let l=o.metadata;if(l===void 0||l.type===void 0||l.type.toLowerCase()==="geometry")throw new Error("THREE.ObjectLoader: Can't load "+e);return await n.parseAsync(o)}parse(e,t){let n=this.parseAnimations(e.animations),s=this.parseShapes(e.shapes),r=this.parseGeometries(e.geometries,s),a=this.parseImages(e.images,function(){t!==void 0&&t(c)}),o=this.parseTextures(e.textures,a),l=this.parseMaterials(e.materials,o),c=this.parseObject(e.object,r,l,o,n),h=this.parseSkeletons(e.skeletons,c);if(this.bindSkeletons(c,h),this.bindLightTargets(c),t!==void 0){let d=!1;for(let u in a)if(a[u].data instanceof HTMLImageElement){d=!0;break}d===!1&&t(c)}return c}async parseAsync(e){let t=this.parseAnimations(e.animations),n=this.parseShapes(e.shapes),s=this.parseGeometries(e.geometries,n),r=await this.parseImagesAsync(e.images),a=this.parseTextures(e.textures,r),o=this.parseMaterials(e.materials,a),l=this.parseObject(e.object,s,o,a,t),c=this.parseSkeletons(e.skeletons,l);return this.bindSkeletons(l,c),this.bindLightTargets(l),l}static registerGeometry(e,t){Wd[e]=t}parseShapes(e){let t={};if(e!==void 0)for(let n=0,s=e.length;n<s;n++){let r=new di().fromJSON(e[n]);t[r.uuid]=r}return t}parseSkeletons(e,t){let n={},s={};if(t.traverse(function(r){r.isBone&&(s[r.uuid]=r)}),e!==void 0)for(let r=0,a=e.length;r<a;r++){let o=new Eo().fromJSON(e[r],s);n[o.uuid]=o}return n}parseGeometries(e,t){let n={};if(e!==void 0){let s=new ml;for(let r=0,a=e.length;r<a;r++){let o,l=e[r];switch(l.type){case"BufferGeometry":case"InstancedBufferGeometry":o=s.parse(l);break;default:l.type in wm?o=wm[l.type].fromJSON(l,t):l.type in Wd?o=Wd[l.type].fromJSON(l,t):ue(`ObjectLoader: Unknown geometry type "${l.type}". Use .registerGeometry() before starting the deserialization process.`)}o.uuid=l.uuid,l.name!==void 0&&(o.name=l.name),l.userData!==void 0&&(o.userData=l.userData),n[l.uuid]=o}}return n}parseMaterials(e,t){let n={},s={};if(e!==void 0){let r=new fl;r.setTextures(t);for(let a=0,o=e.length;a<o;a++){let l=e[a];n[l.uuid]===void 0&&(n[l.uuid]=r.parse(l)),s[l.uuid]=n[l.uuid]}}return s}parseAnimations(e){let t={};if(e!==void 0)for(let n=0;n<e.length;n++){let s=e[n],r=ys.parse(s);t[r.uuid]=r}return t}parseImages(e,t){let n=this,s={},r;function a(l){return n.manager.itemStart(l),r.load(l,function(){n.manager.itemEnd(l)},void 0,function(){n.manager.itemError(l),n.manager.itemEnd(l)})}function o(l){if(typeof l=="string"){let c=l,h=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(c)?c:n.resourcePath+c;return a(h)}else return l.data?{data:Vr(l.type,l.data),width:l.width,height:l.height}:null}if(e!==void 0&&e.length>0){let l=new ya(t);r=new _s(l),r.setCrossOrigin(this.crossOrigin);for(let c=0,h=e.length;c<h;c++){let d=e[c],u=d.url;if(Array.isArray(u)){let f=[];for(let p=0,x=u.length;p<x;p++){let m=u[p],g=o(m);g!==null&&(g instanceof HTMLImageElement?f.push(g):f.push(new Qt(g.data,g.width,g.height)))}s[d.uuid]=new Zn(f)}else{let f=o(d.url);s[d.uuid]=new Zn(f)}}}return s}async parseImagesAsync(e){let t=this,n={},s;async function r(a){if(typeof a=="string"){let o=a,l=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(o)?o:t.resourcePath+o;return await s.loadAsync(l)}else return a.data?{data:Vr(a.type,a.data),width:a.width,height:a.height}:null}if(e!==void 0&&e.length>0){s=new _s(this.manager),s.setCrossOrigin(this.crossOrigin);for(let a=0,o=e.length;a<o;a++){let l=e[a],c=l.url;if(Array.isArray(c)){let h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d],p=await r(f);p!==null&&(p instanceof HTMLImageElement?h.push(p):h.push(new Qt(p.data,p.width,p.height)))}n[l.uuid]=new Zn(h)}else{let h=await r(l.url);n[l.uuid]=new Zn(h)}}}return n}parseTextures(e,t){function n(r,a){return typeof r=="number"?r:(ue("ObjectLoader.parseTexture: Constant should be in numeric form.",r),a[r])}let s={};if(e!==void 0)for(let r=0,a=e.length;r<a;r++){let o=e[r];o.image===void 0&&ue('ObjectLoader: No "image" specified for',o.uuid),t[o.image]===void 0&&ue("ObjectLoader: Undefined image",o.image);let l=t[o.image],c=l.data,h;Array.isArray(c)?(h=new hs,c.length===6&&(h.needsUpdate=!0)):(c&&c.data?h=new Qt:h=new Dt,c&&(h.needsUpdate=!0)),h.source=l,h.uuid=o.uuid,o.name!==void 0&&(h.name=o.name),o.mapping!==void 0&&(h.mapping=n(o.mapping,By)),o.channel!==void 0&&(h.channel=o.channel),o.offset!==void 0&&h.offset.fromArray(o.offset),o.repeat!==void 0&&h.repeat.fromArray(o.repeat),o.center!==void 0&&h.center.fromArray(o.center),o.rotation!==void 0&&(h.rotation=o.rotation),o.wrap!==void 0&&(h.wrapS=n(o.wrap[0],Im),h.wrapT=n(o.wrap[1],Im)),o.format!==void 0&&(h.format=o.format),o.internalFormat!==void 0&&(h.internalFormat=o.internalFormat),o.type!==void 0&&(h.type=o.type),o.colorSpace!==void 0&&(h.colorSpace=o.colorSpace),o.minFilter!==void 0&&(h.minFilter=n(o.minFilter,Pm)),o.magFilter!==void 0&&(h.magFilter=n(o.magFilter,Pm)),o.anisotropy!==void 0&&(h.anisotropy=o.anisotropy),o.flipY!==void 0&&(h.flipY=o.flipY),o.generateMipmaps!==void 0&&(h.generateMipmaps=o.generateMipmaps),o.premultiplyAlpha!==void 0&&(h.premultiplyAlpha=o.premultiplyAlpha),o.unpackAlignment!==void 0&&(h.unpackAlignment=o.unpackAlignment),o.compareFunction!==void 0&&(h.compareFunction=o.compareFunction),o.normalized!==void 0&&(h.normalized=o.normalized),o.userData!==void 0&&(h.userData=o.userData),s[o.uuid]=h}return s}parseObject(e,t,n,s,r){let a;function o(u){return t[u]===void 0&&ue("ObjectLoader: Undefined geometry",u),t[u]}function l(u){if(u!==void 0){if(Array.isArray(u)){let f=[];for(let p=0,x=u.length;p<x;p++){let m=u[p];n[m]===void 0&&ue("ObjectLoader: Undefined material",m),f.push(n[m])}return f}return n[u]===void 0&&ue("ObjectLoader: Undefined material",u),n[u]}}function c(u){return s[u]===void 0&&ue("ObjectLoader: Undefined texture",u),s[u]}let h,d;switch(e.type){case"Scene":a=new $s,e.background!==void 0&&(Number.isInteger(e.background)?a.background=new ie(e.background):a.background=c(e.background)),e.environment!==void 0&&(a.environment=c(e.environment)),e.fog!==void 0&&(e.fog.type==="Fog"?a.fog=new Zs(e.fog.color,e.fog.near,e.fog.far):e.fog.type==="FogExp2"&&(a.fog=new Mo(e.fog.color,e.fog.density)),e.fog.name!==""&&(a.fog.name=e.fog.name)),e.backgroundBlurriness!==void 0&&(a.backgroundBlurriness=e.backgroundBlurriness),e.backgroundIntensity!==void 0&&(a.backgroundIntensity=e.backgroundIntensity),e.backgroundRotation!==void 0&&a.backgroundRotation.fromArray(e.backgroundRotation),e.environmentIntensity!==void 0&&(a.environmentIntensity=e.environmentIntensity),e.environmentRotation!==void 0&&a.environmentRotation.fromArray(e.environmentRotation);break;case"PerspectiveCamera":a=new Pt(e.fov,e.aspect,e.near,e.far),e.focus!==void 0&&(a.focus=e.focus),e.zoom!==void 0&&(a.zoom=e.zoom),e.filmGauge!==void 0&&(a.filmGauge=e.filmGauge),e.filmOffset!==void 0&&(a.filmOffset=e.filmOffset),e.view!==void 0&&(a.view=Object.assign({},e.view));break;case"OrthographicCamera":a=new bs(e.left,e.right,e.top,e.bottom,e.near,e.far),e.zoom!==void 0&&(a.zoom=e.zoom),e.view!==void 0&&(a.view=Object.assign({},e.view));break;case"AmbientLight":a=new hl(e.color,e.intensity);break;case"DirectionalLight":a=new ar(e.color,e.intensity),a.target=e.target||"";break;case"PointLight":a=new rr(e.color,e.intensity,e.distance,e.decay);break;case"RectAreaLight":a=new ul(e.color,e.intensity,e.width,e.height);break;case"SpotLight":a=new cl(e.color,e.intensity,e.distance,e.angle,e.penumbra,e.decay),a.target=e.target||"";break;case"HemisphereLight":a=new ir(e.color,e.groundColor,e.intensity);break;case"LightProbe":let u=new _a().fromArray(e.sh);a=new dl(u,e.intensity);break;case"SkinnedMesh":h=o(e.geometry),d=l(e.material),a=new To(h,d),e.bindMode!==void 0&&(a.bindMode=e.bindMode),e.bindMatrix!==void 0&&a.bindMatrix.fromArray(e.bindMatrix),e.skeleton!==void 0&&(a.skeleton=e.skeleton);break;case"Mesh":h=o(e.geometry),d=l(e.material),a=new rt(h,d);break;case"InstancedMesh":h=o(e.geometry),d=l(e.material);let f=e.count,p=e.instanceMatrix,x=e.instanceColor;a=new Kn(h,d,f),a.instanceMatrix=new Ui(new Float32Array(p.array),16),x!==void 0&&(a.instanceColor=new Ui(new Float32Array(x.array),x.itemSize));break;case"BatchedMesh":h=o(e.geometry),d=l(e.material),a=new Co(e.maxInstanceCount,e.maxVertexCount,e.maxIndexCount,d),a.geometry=h,a.perObjectFrustumCulled=e.perObjectFrustumCulled,a.sortObjects=e.sortObjects,a._drawRanges=e.drawRanges,a._reservedRanges=e.reservedRanges,a._geometryInfo=e.geometryInfo.map(m=>{let g=null,y=null;return m.boundingBox!==void 0&&(g=new Xt().fromJSON(m.boundingBox)),m.boundingSphere!==void 0&&(y=new Ht().fromJSON(m.boundingSphere)),{...m,boundingBox:g,boundingSphere:y}}),a._instanceInfo=e.instanceInfo,a._availableInstanceIds=e._availableInstanceIds,a._availableGeometryIds=e._availableGeometryIds,a._nextIndexStart=e.nextIndexStart,a._nextVertexStart=e.nextVertexStart,a._geometryCount=e.geometryCount,a._maxInstanceCount=e.maxInstanceCount,a._maxVertexCount=e.maxVertexCount,a._maxIndexCount=e.maxIndexCount,a._geometryInitialized=e.geometryInitialized,a._matricesTexture=c(e.matricesTexture.uuid),a._indirectTexture=c(e.indirectTexture.uuid),e.colorsTexture!==void 0&&(a._colorsTexture=c(e.colorsTexture.uuid)),e.boundingSphere!==void 0&&(a.boundingSphere=new Ht().fromJSON(e.boundingSphere)),e.boundingBox!==void 0&&(a.boundingBox=new Xt().fromJSON(e.boundingBox));break;case"LOD":a=new So;break;case"Line":a=new jn(o(e.geometry),l(e.material));break;case"LineLoop":a=new Ro(o(e.geometry),l(e.material));break;case"LineSegments":a=new dn(o(e.geometry),l(e.material));break;case"PointCloud":case"Points":a=new ki(o(e.geometry),l(e.material));break;case"Sprite":a=new wo(l(e.material));break;case"Group":a=new kn;break;case"Bone":a=new na;break;default:a=new ht}if(a.uuid=e.uuid,e.name!==void 0&&(a.name=e.name),e.matrix!==void 0?(a.matrix.fromArray(e.matrix),e.matrixAutoUpdate!==void 0&&(a.matrixAutoUpdate=e.matrixAutoUpdate),a.matrixAutoUpdate&&a.matrix.decompose(a.position,a.quaternion,a.scale)):(e.position!==void 0&&a.position.fromArray(e.position),e.rotation!==void 0&&a.rotation.fromArray(e.rotation),e.quaternion!==void 0&&a.quaternion.fromArray(e.quaternion),e.scale!==void 0&&a.scale.fromArray(e.scale)),e.up!==void 0&&a.up.fromArray(e.up),e.pivot!==void 0&&(a.pivot=new I().fromArray(e.pivot)),e.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),e.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=e.morphTargetInfluences.slice()),e.castShadow!==void 0&&(a.castShadow=e.castShadow),e.receiveShadow!==void 0&&(a.receiveShadow=e.receiveShadow),e.shadow&&(e.shadow.intensity!==void 0&&(a.shadow.intensity=e.shadow.intensity),e.shadow.bias!==void 0&&(a.shadow.bias=e.shadow.bias),e.shadow.normalBias!==void 0&&(a.shadow.normalBias=e.shadow.normalBias),e.shadow.radius!==void 0&&(a.shadow.radius=e.shadow.radius),e.shadow.mapSize!==void 0&&a.shadow.mapSize.fromArray(e.shadow.mapSize),e.shadow.camera!==void 0&&(a.shadow.camera=this.parseObject(e.shadow.camera))),e.visible!==void 0&&(a.visible=e.visible),e.frustumCulled!==void 0&&(a.frustumCulled=e.frustumCulled),e.renderOrder!==void 0&&(a.renderOrder=e.renderOrder),e.static!==void 0&&(a.static=e.static),e.userData!==void 0&&(a.userData=e.userData),e.layers!==void 0&&(a.layers.mask=e.layers),e.children!==void 0){let u=e.children;for(let f=0;f<u.length;f++)a.add(this.parseObject(u[f],t,n,s,r))}if(e.animations!==void 0){let u=e.animations;for(let f=0;f<u.length;f++){let p=u[f];a.animations.push(r[p])}}if(e.type==="LOD"){e.autoUpdate!==void 0&&(a.autoUpdate=e.autoUpdate);let u=e.levels;for(let f=0;f<u.length;f++){let p=u[f],x=a.getObjectByProperty("uuid",p.object);x!==void 0&&a.addLevel(x,p.distance,p.hysteresis)}}return a}bindSkeletons(e,t){Object.keys(t).length!==0&&e.traverse(function(n){if(n.isSkinnedMesh===!0&&n.skeleton!==void 0){let s=t[n.skeleton];s===void 0?ue("ObjectLoader: No skeleton found with UUID:",n.skeleton):n.bind(s,n.bindMatrix)}})}bindLightTargets(e){e.traverse(function(t){if(t.isDirectionalLight||t.isSpotLight){let n=t.target,s=e.getObjectByProperty("uuid",n);s!==void 0?t.target=s:t.target=new ht}})}},By={UVMapping:Ml,CubeReflectionMapping:ni,CubeRefractionMapping:Vi,EquirectangularReflectionMapping:Ta,EquirectangularRefractionMapping:Ea,CubeUVReflectionMapping:cr},Im={RepeatWrapping:Gr,ClampToEdgeWrapping:xn,MirroredRepeatWrapping:Wr},Pm={NearestFilter:Lt,NearestMipmapNearestFilter:Uu,NearestMipmapLinearFilter:hr,LinearFilter:xt,LinearMipmapNearestFilter:Aa,LinearMipmapLinearFilter:ii},Xd=new WeakMap,Xh=class extends en{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&ue("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&ue("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=$n.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{Xd.has(a)===!0?(s&&s(Xd.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){$n.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e)}).catch(function(c){s&&s(c),Xd.set(l,c),$n.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});$n.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},uh,va=class{static getContext(){return uh===void 0&&(uh=new(window.AudioContext||window.webkitAudioContext)),uh}static setContext(e){uh=e}},qh=class extends en{constructor(e){super(e)}load(e,t,n,s){let r=this,a=new Bn(this.manager);a.setResponseType("arraybuffer"),a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(l){try{let c=l.slice(0),h=va.getContext(),d=e+"#decode";r.manager.itemStart(d),h.decodeAudioData(c,function(u){t(u),r.manager.itemEnd(d)}).catch(function(u){o(u),r.manager.itemEnd(d)})}catch(c){o(c)}},n,s);function o(l){s?s(l):Re(l),r.manager.itemError(e)}}},Lm=new Oe,Dm=new Oe,Us=new Oe,Yh=class{constructor(){this.type="StereoCamera",this.aspect=1,this.eyeSep=.064,this.cameraL=new Pt,this.cameraL.layers.enable(1),this.cameraL.matrixAutoUpdate=!1,this.cameraR=new Pt,this.cameraR.layers.enable(2),this.cameraR.matrixAutoUpdate=!1,this._cache={focus:null,fov:null,aspect:null,near:null,far:null,zoom:null,eyeSep:null}}update(e){let t=this._cache;if(t.focus!==e.focus||t.fov!==e.fov||t.aspect!==e.aspect*this.aspect||t.near!==e.near||t.far!==e.far||t.zoom!==e.zoom||t.eyeSep!==this.eyeSep){t.focus=e.focus,t.fov=e.fov,t.aspect=e.aspect*this.aspect,t.near=e.near,t.far=e.far,t.zoom=e.zoom,t.eyeSep=this.eyeSep,Us.copy(e.projectionMatrix);let s=t.eyeSep/2,r=s*t.near/t.focus,a=t.near*Math.tan(Hs*t.fov*.5)/t.zoom,o,l;Dm.elements[12]=-s,Lm.elements[12]=s,o=-a*t.aspect+r,l=a*t.aspect+r,Us.elements[0]=2*t.near/(l-o),Us.elements[8]=(l+o)/(l-o),this.cameraL.projectionMatrix.copy(Us),o=-a*t.aspect-r,l=a*t.aspect-r,Us.elements[0]=2*t.near/(l-o),Us.elements[8]=(l+o)/(l-o),this.cameraR.projectionMatrix.copy(Us)}this.cameraL.matrixWorld.copy(e.matrixWorld).multiply(Dm),this.cameraR.matrixWorld.copy(e.matrixWorld).multiply(Lm)}},kr=-90,Or=1,gl=class extends ht{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Pt(kr,Or,e,t);s.layers=this.layers,this.add(s);let r=new Pt(kr,Or,e,t);r.layers=this.layers,this.add(r);let a=new Pt(kr,Or,e,t);a.layers=this.layers,this.add(a);let o=new Pt(kr,Or,e,t);o.layers=this.layers,this.add(o);let l=new Pt(kr,Or,e,t);l.layers=this.layers,this.add(l);let c=new Pt(kr,Or,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===wn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===os)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},xl=class extends Pt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},yl=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=zy.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function zy(){this._document.hidden===!1&&this.reset()}var Fs=new I,qd=new Et,Vy=new I,ks=new I,Os=new I,Zh=class extends ht{constructor(){super(),this.type="AudioListener",this.context=va.getContext(),this.gain=this.context.createGain(),this.gain.connect(this.context.destination),this.filter=null,this.timeDelta=0,this._timer=new yl}getInput(){return this.gain}removeFilter(){return this.filter!==null&&(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination),this.gain.connect(this.context.destination),this.filter=null),this}getFilter(){return this.filter}setFilter(e){return this.filter!==null?(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination)):this.gain.disconnect(this.context.destination),this.filter=e,this.gain.connect(this.filter),this.filter.connect(this.context.destination),this}getMasterVolume(){return this.gain.gain.value}setMasterVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}updateMatrixWorld(e){super.updateMatrixWorld(e),this._timer.update();let t=this.context.listener;if(this.timeDelta=this._timer.getDelta(),this.matrixWorld.decompose(Fs,qd,Vy),ks.set(0,0,-1).applyQuaternion(qd),Os.set(0,1,0).applyQuaternion(qd),t.positionX){let n=this.context.currentTime+this.timeDelta;t.positionX.linearRampToValueAtTime(Fs.x,n),t.positionY.linearRampToValueAtTime(Fs.y,n),t.positionZ.linearRampToValueAtTime(Fs.z,n),t.forwardX.linearRampToValueAtTime(ks.x,n),t.forwardY.linearRampToValueAtTime(ks.y,n),t.forwardZ.linearRampToValueAtTime(ks.z,n),t.upX.linearRampToValueAtTime(Os.x,n),t.upY.linearRampToValueAtTime(Os.y,n),t.upZ.linearRampToValueAtTime(Os.z,n)}else t.setPosition(Fs.x,Fs.y,Fs.z),t.setOrientation(ks.x,ks.y,ks.z,Os.x,Os.y,Os.z)}},_l=class extends ht{constructor(e){super(),this.type="Audio",this.listener=e,this.context=e.context,this.gain=this.context.createGain(),this.gain.connect(e.getInput()),this.autoplay=!1,this.buffer=null,this.detune=0,this.loop=!1,this.loopStart=0,this.loopEnd=0,this.offset=0,this.duration=void 0,this.playbackRate=1,this.isPlaying=!1,this.hasPlaybackControl=!0,this.source=null,this.sourceType="empty",this._startedAt=0,this._progress=0,this._connected=!1,this.filters=[]}getOutput(){return this.gain}setNodeSource(e){return this.hasPlaybackControl=!1,this.sourceType="audioNode",this.source=e,this.connect(),this}setMediaElementSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaNode",this.source=this.context.createMediaElementSource(e),this.connect(),this}setMediaStreamSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaStreamNode",this.source=this.context.createMediaStreamSource(e),this.connect(),this}setBuffer(e){return this.buffer=e,this.sourceType="buffer",this.autoplay&&this.play(),this}play(e=0){if(this.isPlaying===!0){ue("Audio: Audio is already playing.");return}if(this.hasPlaybackControl===!1){ue("Audio: this Audio has no playback control.");return}this._startedAt=this.context.currentTime+e;let t=this.context.createBufferSource();return t.buffer=this.buffer,t.loop=this.loop,t.loopStart=this.loopStart,t.loopEnd=this.loopEnd,t.onended=this.onEnded.bind(this),t.start(this._startedAt,this._progress+this.offset,this.duration),this.isPlaying=!0,this.source=t,this.setDetune(this.detune),this.setPlaybackRate(this.playbackRate),this.connect()}pause(){if(this.hasPlaybackControl===!1){ue("Audio: this Audio has no playback control.");return}return this.isPlaying===!0&&(this._progress+=Math.max(this.context.currentTime-this._startedAt,0)*this.playbackRate,this.loop===!0&&(this._progress=this._progress%(this.duration||this.buffer.duration)),this.source.stop(),this.source.onended=null,this.isPlaying=!1),this}stop(e=0){if(this.hasPlaybackControl===!1){ue("Audio: this Audio has no playback control.");return}return this._progress=0,this.source!==null&&(this.source.stop(this.context.currentTime+e),this.source.onended=null),this.isPlaying=!1,this}connect(){if(this.filters.length>0){this.source.connect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].connect(this.filters[e]);this.filters[this.filters.length-1].connect(this.getOutput())}else this.source.connect(this.getOutput());return this._connected=!0,this}disconnect(){if(this._connected!==!1){if(this.filters.length>0){this.source.disconnect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].disconnect(this.filters[e]);this.filters[this.filters.length-1].disconnect(this.getOutput())}else this.source.disconnect(this.getOutput());return this._connected=!1,this}}getFilters(){return this.filters}setFilters(e){return e||(e=[]),this._connected===!0?(this.disconnect(),this.filters=e.slice(),this.connect()):this.filters=e.slice(),this}setDetune(e){return this.detune=e,this.isPlaying===!0&&this.source.detune!==void 0&&this.source.detune.setTargetAtTime(this.detune,this.context.currentTime,.01),this}getDetune(){return this.detune}getFilter(){return this.getFilters()[0]}setFilter(e){return this.setFilters(e?[e]:[])}setPlaybackRate(e){if(this.hasPlaybackControl===!1){ue("Audio: this Audio has no playback control.");return}return this.playbackRate=e,this.isPlaying===!0&&this.source.playbackRate.setTargetAtTime(this.playbackRate,this.context.currentTime,.01),this}getPlaybackRate(){return this.playbackRate}onEnded(){this.isPlaying=!1,this._progress=0}getLoop(){return this.hasPlaybackControl===!1?(ue("Audio: this Audio has no playback control."),!1):this.loop}setLoop(e){if(this.hasPlaybackControl===!1){ue("Audio: this Audio has no playback control.");return}return this.loop=e,this.isPlaying===!0&&(this.source.loop=this.loop),this}setLoopStart(e){return this.loopStart=e,this}setLoopEnd(e){return this.loopEnd=e,this}getVolume(){return this.gain.gain.value}setVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}copy(e,t){return super.copy(e,t),e.sourceType!=="buffer"?(ue("Audio: Audio source type cannot be copied."),this):(this.autoplay=e.autoplay,this.buffer=e.buffer,this.detune=e.detune,this.loop=e.loop,this.loopStart=e.loopStart,this.loopEnd=e.loopEnd,this.offset=e.offset,this.duration=e.duration,this.playbackRate=e.playbackRate,this.hasPlaybackControl=e.hasPlaybackControl,this.sourceType=e.sourceType,this.filters=e.filters.slice(),this)}clone(e){return new this.constructor(this.listener).copy(this,e)}},Bs=new I,Nm=new Et,Hy=new I,zs=new I,$h=class extends _l{constructor(e){super(e),this.panner=this.context.createPanner(),this.panner.panningModel="HRTF",this.panner.connect(this.gain)}connect(){return super.connect(),this.panner.connect(this.gain),this}disconnect(){return super.disconnect(),this.panner.disconnect(this.gain),this}getOutput(){return this.panner}getRefDistance(){return this.panner.refDistance}setRefDistance(e){return this.panner.refDistance=e,this}getRolloffFactor(){return this.panner.rolloffFactor}setRolloffFactor(e){return this.panner.rolloffFactor=e,this}getDistanceModel(){return this.panner.distanceModel}setDistanceModel(e){return this.panner.distanceModel=e,this}getMaxDistance(){return this.panner.maxDistance}setMaxDistance(e){return this.panner.maxDistance=e,this}setDirectionalCone(e,t,n){return this.panner.coneInnerAngle=e,this.panner.coneOuterAngle=t,this.panner.coneOuterGain=n,this}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.hasPlaybackControl===!0&&this.isPlaying===!1)return;this.matrixWorld.decompose(Bs,Nm,Hy),zs.set(0,0,1).applyQuaternion(Nm);let t=this.panner;if(t.positionX){let n=this.context.currentTime+this.listener.timeDelta;t.positionX.linearRampToValueAtTime(Bs.x,n),t.positionY.linearRampToValueAtTime(Bs.y,n),t.positionZ.linearRampToValueAtTime(Bs.z,n),t.orientationX.linearRampToValueAtTime(zs.x,n),t.orientationY.linearRampToValueAtTime(zs.y,n),t.orientationZ.linearRampToValueAtTime(zs.z,n)}else t.setPosition(Bs.x,Bs.y,Bs.z),t.setOrientation(zs.x,zs.y,zs.z)}},Jh=class{constructor(e,t=2048){this.analyser=e.context.createAnalyser(),this.analyser.fftSize=t,this.data=new Uint8Array(this.analyser.frequencyBinCount),e.getOutput().connect(this.analyser)}getFrequencyData(){return this.analyser.getByteFrequencyData(this.data),this.data}getAverageFrequency(){let e=0,t=this.getFrequencyData();for(let n=0;n<t.length;n++)e+=t[n];return e/t.length}},bl=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let s,r,a;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,s=this.valueSize,r=e*s+s,a=this.cumulativeWeight;if(a===0){for(let o=0;o!==s;++o)n[r+o]=n[o];a=t}else{a+=t;let o=t/a;this._mixBufferRegion(n,r,0,o,s)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,s=e*t+t,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=t*this._origIndex;this._mixBufferRegion(n,s,l,1-r,t)}a>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){o.setValue(n,s);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,s=n*this._origIndex;e.getValue(t,s);for(let r=n,a=s;r!==a;++r)t[r]=t[s+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,s,r){if(s>=.5)for(let a=0;a!==r;++a)e[t+a]=e[n+a]}_slerp(e,t,n,s){Et.slerpFlat(e,t,e,t,e,n,s)}_slerpAdditive(e,t,n,s,r){let a=this._workIndex*r;Et.multiplyQuaternionsFlat(e,a,e,t,e,n),Et.slerpFlat(e,t,e,t,e,a,s)}_lerp(e,t,n,s,r){let a=1-s;for(let o=0;o!==r;++o){let l=t+o;e[l]=e[l]*a+e[n+o]*s}}_lerpAdditive(e,t,n,s,r){for(let a=0;a!==r;++a){let o=t+a;e[o]=e[o]+e[n+a]*s}}},Kf="\\[\\]\\.:\\/",Gy=new RegExp("["+Kf+"]","g"),jf="[^"+Kf+"]",Wy="[^"+Kf.replace("\\.","")+"]",Xy=/((?:WC+[\/:])*)/.source.replace("WC",jf),qy=/(WCOD+)?/.source.replace("WCOD",Wy),Yy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",jf),Zy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",jf),$y=new RegExp("^"+Xy+qy+Yy+Zy+"$"),Jy=["material","materials","bones","map"],of=class{constructor(e,t,n){let s=n||ft.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ft=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Gy,"")}static parseTrackName(e){let t=$y.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Jy.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ue("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Re("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Re("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Re("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Re("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Re("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Re("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Re("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Re("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Re("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Re("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ft.Composite=of;ft.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ft.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ft.prototype.GetterByBindingType=[ft.prototype._getValue_direct,ft.prototype._getValue_array,ft.prototype._getValue_arrayElement,ft.prototype._getValue_toArray];ft.prototype.SetterByBindingTypeAndVersioning=[[ft.prototype._setValue_direct,ft.prototype._setValue_direct_setNeedsUpdate,ft.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_array,ft.prototype._setValue_array_setNeedsUpdate,ft.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_arrayElement,ft.prototype._setValue_arrayElement_setNeedsUpdate,ft.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_fromArray,ft.prototype._setValue_fromArray_setNeedsUpdate,ft.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Kh=class{constructor(){this.isAnimationObjectGroup=!0,this.uuid=Pn(),this._objects=Array.prototype.slice.call(arguments),this.nCachedObjects_=0;let e={};this._indicesByUUID=e;for(let n=0,s=arguments.length;n!==s;++n)e[arguments[n].uuid]=n;this._paths=[],this._parsedPaths=[],this._bindings=[],this._bindingsIndicesByPath={};let t=this;this.stats={objects:{get total(){return t._objects.length},get inUse(){return this.total-t.nCachedObjects_}},get bindingsPerObject(){return t._bindings.length}}}add(){let e=this._objects,t=this._indicesByUUID,n=this._paths,s=this._parsedPaths,r=this._bindings,a=r.length,o,l=e.length,c=this.nCachedObjects_;for(let h=0,d=arguments.length;h!==d;++h){let u=arguments[h],f=u.uuid,p=t[f];if(p===void 0){p=l++,t[f]=p,e.push(u);for(let x=0,m=a;x!==m;++x)r[x].push(new ft(u,n[x],s[x]))}else if(p<c){o=e[p];let x=--c,m=e[x];t[m.uuid]=p,e[p]=m,t[f]=x,e[x]=u;for(let g=0,y=a;g!==y;++g){let _=r[g],v=_[x],S=_[p];_[p]=v,S===void 0&&(S=new ft(u,n[g],s[g])),_[x]=S}}else e[p]!==o&&Re("AnimationObjectGroup: Different objects with the same UUID detected. Clean the caches or recreate your infrastructure when reloading scenes.")}this.nCachedObjects_=c}remove(){let e=this._objects,t=this._indicesByUUID,n=this._bindings,s=n.length,r=this.nCachedObjects_;for(let a=0,o=arguments.length;a!==o;++a){let l=arguments[a],c=l.uuid,h=t[c];if(h!==void 0&&h>=r){let d=r++,u=e[d];t[u.uuid]=h,e[h]=u,t[c]=d,e[d]=l;for(let f=0,p=s;f!==p;++f){let x=n[f],m=x[d],g=x[h];x[h]=m,x[d]=g}}}this.nCachedObjects_=r}uncache(){let e=this._objects,t=this._indicesByUUID,n=this._bindings,s=n.length,r=this.nCachedObjects_,a=e.length;for(let o=0,l=arguments.length;o!==l;++o){let c=arguments[o],h=c.uuid,d=t[h];if(d!==void 0)if(delete t[h],d<r){let u=--r,f=e[u],p=--a,x=e[p];t[f.uuid]=d,e[d]=f,t[x.uuid]=u,e[u]=x,e.pop();for(let m=0,g=s;m!==g;++m){let y=n[m],_=y[u],v=y[p];y[d]=_,y[u]=v,y.pop()}}else{let u=--a,f=e[u];u>0&&(t[f.uuid]=d),e[d]=f,e.pop();for(let p=0,x=s;p!==x;++p){let m=n[p];m[d]=m[u],m.pop()}}}this.nCachedObjects_=r}subscribe_(e,t){let n=this._bindingsIndicesByPath,s=n[e],r=this._bindings;if(s!==void 0)return r[s];let a=this._paths,o=this._parsedPaths,l=this._objects,c=l.length,h=this.nCachedObjects_,d=new Array(c);s=r.length,n[e]=s,a.push(e),o.push(t),r.push(d);for(let u=h,f=l.length;u!==f;++u){let p=l[u];d[u]=new ft(p,e,t)}return d}unsubscribe_(e){let t=this._bindingsIndicesByPath,n=t[e];if(n!==void 0){let s=this._paths,r=this._parsedPaths,a=this._bindings,o=a.length-1,l=a[o],c=e[o];t[c]=n,a[n]=l,a.pop(),r[n]=r[o],r.pop(),s[n]=s[o],s.pop()}}},vl=class{constructor(e,t,n=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=s;let r=t.tracks,a=r.length,o=new Array(a),l={endingStart:is,endingEnd:is};for(let c=0;c!==a;++c){let h=r[c].createInterpolant(null);o[c]=h,h.settings&&Object.assign(l,h.settings),h.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=Uf,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let s=this._clip.duration,r=e._clip.duration,a=r/s,o=s/r;e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let s=this._mixer,r=s.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=s._lendControlInterpolant(),this._timeScaleInterpolant=o);let l=o.parameterPositions,c=o.sampleValues;return l[0]=r,l[1]=r+n,c[0]=e/a,c[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,s){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let l=(e-r)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case Hu:for(let h=0,d=l.length;h!==d;++h)l[h].evaluate(a),c[h].accumulateAdditive(o);break;case sc:default:for(let h=0,d=l.length;h!==d;++h)l[h].evaluate(a),c[h].accumulate(s,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,s=this.time+e,r=this._loopCount,a=n===Ff;if(e===0)return r===-1?s:a&&(r&1)===1?t-s:s;if(n===Nf){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),s>=t||s<0){let o=Math.floor(s/t);s-=t*o,r+=Math.abs(o);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this._loopCount=r,this.time=s;if(a&&(r&1)===1)return t-s}return s}_setEndings(e,t,n){let s=this._interpolantSettings;n?(s.endingStart=ss,s.endingEnd=ss):(e?s.endingStart=this.zeroSlopeAtStart?ss:is:s.endingStart=qr,t?s.endingEnd=this.zeroSlopeAtEnd?ss:is:s.endingEnd=qr)}_scheduleFading(e,t,n){let s=this._mixer,r=s.time,a=this._weightInterpolant;a===null&&(a=s._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,l=a.sampleValues;return o[0]=r,l[0]=t,o[1]=r+e,l[1]=n,this}},Ky=new Float32Array(1),jh=class extends Sn{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,s=e._clip.tracks,r=s.length,a=e._propertyBindings,o=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName,h=c[l];h===void 0&&(h={},c[l]=h);for(let d=0;d!==r;++d){let u=s[d],f=u.name,p=h[f];if(p!==void 0)++p.referenceCount,a[d]=p;else{if(p=a[d],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,l,f));continue}let x=t&&t._propertyBindings[d].binding.parsedPath;p=new bl(ft.create(n,f,x),u.ValueTypeName,u.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,l,f),a[d]=p}o[d].resultBuffer=p.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip[s];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,n)}let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let s=this._actions,r=this._actionsByClip,a=r[t];if(a===void 0)a={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=a;else{let o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=s.length,s.push(e),a.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],s=e._cacheIndex;n._cacheIndex=s,t[s]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,a=this._actionsByClip,o=a[r],l=o.knownActions,c=l[l.length-1],h=e._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),e._byClipCacheIndex=null;let d=o.actionByRoot,u=(e._localRoot||this._root).uuid;delete d[u],l.length===0&&delete a[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let s=this._bindingsByRootAndName,r=this._bindings,a=s[t];a===void 0&&(a={},s[t]=a),a[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,s=n.rootNode.uuid,r=n.path,a=this._bindingsByRootAndName,o=a[s],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete o[r],Object.keys(o).length===0&&delete a[s]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new ga(new Float32Array(2),new Float32Array(2),1,Ky),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let s=t||this._root,r=s.uuid,a=typeof e=="string"?ys.findByName(s,e):e,o=a!==null?a.uuid:e,l=this._actionsByClip[o],c=null;if(n===void 0&&(a!==null?n=a.blendMode:n=sc),l!==void 0){let d=l.actionByRoot[r];if(d!==void 0&&d.blendMode===n)return d;c=l.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;let h=new vl(this,a,t,n);return this._bindAction(h,c),this._addInactiveAction(h,o,r),h}existingAction(e,t){let n=t||this._root,s=n.uuid,r=typeof e=="string"?ys.findByName(n,e):e,a=r?r.uuid:e,o=this._actionsByClip[a];return o!==void 0&&o.actionByRoot[s]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,s=this.time+=e,r=Math.sign(e),a=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(s,e,r,a);let o=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)o[c].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,s=this._actionsByClip,r=s[n];if(r!==void 0){let a=r.knownActions;for(let o=0,l=a.length;o!==l;++o){let c=a[o];this._deactivateAction(c);let h=c._cacheIndex,d=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,d._cacheIndex=h,t[h]=d,t.pop(),this._removeInactiveBindingsForAction(c)}delete s[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let a in n){let o=n[a].actionByRoot,l=o[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}let s=this._bindingsByRootAndName,r=s[t];if(r!==void 0)for(let a in r){let o=r[a];o.restoreOriginalState(),this._removeInactiveBinding(o)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}},Qh=class extends jr{constructor(e=1,t=1,n=1,s={}){super(e,t,s),this.isRenderTarget3D=!0,this.depth=n,this.texture=new Xs(null,e,t,n),this._setTextureOptions(s),this.texture.isRenderTargetTexture=!0}},eu=class i{constructor(e){this.value=e}clone(){return new i(this.value.clone===void 0?this.value:this.value.clone())}},jy=0,tu=class extends Sn{constructor(){super(),this.isUniformsGroup=!0,Object.defineProperty(this,"id",{value:jy++}),this.name="",this.usage=$r,this.uniforms=[]}add(e){return this.uniforms.push(e),this}remove(e){let t=this.uniforms.indexOf(e);return t!==-1&&this.uniforms.splice(t,1),this}setName(e){return this.name=e,this}setUsage(e){return this.usage=e,this}dispose(){this.dispatchEvent({type:"dispose"})}copy(e){this.name=e.name,this.usage=e.usage;let t=e.uniforms;this.uniforms.length=0;for(let n=0,s=t.length;n<s;n++){let r=Array.isArray(t[n])?t[n]:[t[n]];for(let a=0;a<r.length;a++)this.uniforms.push(r[a].clone())}return this}clone(){return new this.constructor().copy(this)}},nu=class extends Js{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}},iu=class{constructor(e,t,n,s,r,a=!1){this.isGLBufferAttribute=!0,this.name="",this.buffer=e,this.type=t,this.itemSize=n,this.elementSize=s,this.count=r,this.normalized=a,this.version=0}set needsUpdate(e){e===!0&&this.version++}setBuffer(e){return this.buffer=e,this}setType(e,t){return this.type=e,this.elementSize=t,this}setItemSize(e){return this.itemSize=e,this}setCount(e){return this.count=e,this}},Um=new Oe,Ma=class{constructor(e,t,n=0,s=1/0){this.ray=new Ni(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new qs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Re("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Um.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Um),this}intersectObject(e,t=!0,n=[]){return lf(e,this,n,t),n.sort(Fm),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)lf(e[s],this,n,t);return n.sort(Fm),n}};function Fm(i,e){return i.distance-e.distance}function lf(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)lf(r[a],e,t,!0)}}var su=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,ue("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}},ru=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Ve(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Ve(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},au=class{constructor(e=1,t=0,n=0){this.radius=e,this.theta=t,this.y=n}set(e,t,n){return this.radius=e,this.theta=t,this.y=n,this}copy(e){return this.radius=e.radius,this.theta=e.theta,this.y=e.y,this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+n*n),this.theta=Math.atan2(e,n),this.y=t,this}clone(){return new this.constructor().copy(this)}},ou=class i{static{i.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}},km=new J,lu=class{constructor(e=new J(1/0,1/0),t=new J(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=km.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,km).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Om=new I,dh=new I,Br=new I,zr=new I,Yd=new I,Qy=new I,e_=new I,cu=class{constructor(e=new I,t=new I){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){Om.subVectors(e,this.start),dh.subVectors(this.end,this.start);let n=dh.dot(dh);if(n===0)return 0;let r=dh.dot(Om)/n;return t&&(r=Ve(r,0,1)),r}closestPointToPoint(e,t,n){let s=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(s).add(this.start)}distanceSqToLine3(e,t=Qy,n=e_){let s=10000000000000001e-32,r,a,o=this.start,l=e.start,c=this.end,h=e.end;Br.subVectors(c,o),zr.subVectors(h,l),Yd.subVectors(o,l);let d=Br.dot(Br),u=zr.dot(zr),f=zr.dot(Yd);if(d<=s&&u<=s)return t.copy(o),n.copy(l),t.sub(n),t.dot(t);if(d<=s)r=0,a=f/u,a=Ve(a,0,1);else{let p=Br.dot(Yd);if(u<=s)a=0,r=Ve(-p/d,0,1);else{let x=Br.dot(zr),m=d*u-x*x;m!==0?r=Ve((x*f-p*u)/m,0,1):r=0,a=(x*r+f)/u,a<0?(a=0,r=Ve(-p/d,0,1)):a>1&&(a=1,r=Ve((x-p)/d,0,1))}}return t.copy(o).addScaledVector(Br,r),n.copy(l).addScaledVector(zr,a),t.distanceToSquared(n)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}},Bm=new I,hu=class extends ht{constructor(e,t){super(),this.light=e,this.matrixAutoUpdate=!1,this.color=t,this.type="SpotLightHelper";let n=new Ne,s=[0,0,0,0,0,1,0,0,0,1,0,1,0,0,0,-1,0,1,0,0,0,0,1,1,0,0,0,0,-1,1];for(let a=0,o=1,l=32;a<l;a++,o++){let c=a/l*Math.PI*2,h=o/l*Math.PI*2;s.push(Math.cos(c),Math.sin(c),1,Math.cos(h),Math.sin(h),1)}n.setAttribute("position",new pe(s,3));let r=new Gt({fog:!1,toneMapped:!1});this.cone=new dn(n,r),this.add(this.cone),this.update()}dispose(){this.cone.geometry.dispose(),this.cone.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),this.parent?(this.parent.updateWorldMatrix(!0),this.matrix.copy(this.parent.matrixWorld).invert().multiply(this.light.matrixWorld)):this.matrix.copy(this.light.matrixWorld),this.matrixWorld.copy(this.light.matrixWorld);let e=this.light.distance?this.light.distance:1e3,t=e*Math.tan(this.light.angle);this.cone.scale.set(t,t,e),Bm.setFromMatrixPosition(this.light.target.matrixWorld),this.cone.lookAt(Bm),this.color!==void 0?this.cone.material.color.set(this.color):this.cone.material.color.copy(this.light.color)}},ts=new I,fh=new Oe,Zd=new Oe,uu=class extends dn{constructor(e){let t=K0(e),n=new Ne,s=[],r=[];for(let c=0;c<t.length;c++){let h=t[c];h.parent&&h.parent.isBone&&(s.push(0,0,0),s.push(0,0,0),r.push(0,0,0),r.push(0,0,0))}n.setAttribute("position",new pe(s,3)),n.setAttribute("color",new pe(r,3));let a=new Gt({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0});super(n,a),this.isSkeletonHelper=!0,this.type="SkeletonHelper",this.root=e,this.bones=t,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1;let o=new ie(255),l=new ie(65280);this.setColors(o,l)}updateMatrixWorld(e){let t=this.bones,n=this.geometry,s=n.getAttribute("position");Zd.copy(this.root.matrixWorld).invert();for(let r=0,a=0;r<t.length;r++){let o=t[r];o.parent&&o.parent.isBone&&(fh.multiplyMatrices(Zd,o.matrixWorld),ts.setFromMatrixPosition(fh),s.setXYZ(a,ts.x,ts.y,ts.z),fh.multiplyMatrices(Zd,o.parent.matrixWorld),ts.setFromMatrixPosition(fh),s.setXYZ(a+1,ts.x,ts.y,ts.z),a+=2)}n.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(e)}setColors(e,t){let s=this.geometry.getAttribute("color");for(let r=0;r<s.count;r+=2)s.setXYZ(r,e.r,e.g,e.b),s.setXYZ(r+1,t.r,t.g,t.b);return s.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}};function K0(i){let e=[];i.isBone===!0&&e.push(i);for(let t=0;t<i.children.length;t++)e.push(...K0(i.children[t]));return e}var du=class extends rt{constructor(e,t,n){let s=new ps(t,4,2),r=new Tn({wireframe:!0,fog:!1,toneMapped:!1});super(s,r),this.light=e,this.color=n,this.type="PointLightHelper",this.matrix=this.light.matrixWorld,this.matrixAutoUpdate=!1,this.update()}dispose(){this.geometry.dispose(),this.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.color!==void 0?this.material.color.set(this.color):this.material.color.copy(this.light.color)}},t_=new I,zm=new ie,Vm=new ie,fu=class extends ht{constructor(e,t,n){super(),this.light=e,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="HemisphereLightHelper";let s=new fs(t);s.rotateY(Math.PI*.5),this.material=new Tn({wireframe:!0,fog:!1,toneMapped:!1}),this.color===void 0&&(this.material.vertexColors=!0);let r=s.getAttribute("position"),a=new Float32Array(r.count*3);s.setAttribute("color",new Je(a,3)),this.add(new rt(s,this.material)),this.update()}dispose(){this.children[0].geometry.dispose(),this.children[0].material.dispose()}update(){let e=this.children[0];if(this.color!==void 0)this.material.color.set(this.color);else{let t=e.geometry.getAttribute("color");zm.copy(this.light.color),Vm.copy(this.light.groundColor);for(let n=0,s=t.count;n<s;n++){let r=n<s/2?zm:Vm;t.setXYZ(n,r.r,r.g,r.b)}t.needsUpdate=!0}this.light.updateWorldMatrix(!0,!1),e.lookAt(t_.setFromMatrixPosition(this.light.matrixWorld).negate())}},pu=class extends dn{constructor(e=10,t=10,n=4473924,s=8947848){n=new ie(n),s=new ie(s);let r=t/2,a=e/t,o=e/2,l=[],c=[];for(let u=0,f=0,p=-o;u<=t;u++,p+=a){l.push(-o,0,p,o,0,p),l.push(p,0,-o,p,0,o);let x=u===r?n:s;x.toArray(c,f),f+=3,x.toArray(c,f),f+=3,x.toArray(c,f),f+=3,x.toArray(c,f),f+=3}let h=new Ne;h.setAttribute("position",new pe(l,3)),h.setAttribute("color",new pe(c,3));let d=new Gt({vertexColors:!0,toneMapped:!1});super(h,d),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}},mu=class extends dn{constructor(e=10,t=16,n=8,s=64,r=4473924,a=8947848){r=new ie(r),a=new ie(a);let o=[],l=[];if(t>1)for(let d=0;d<t;d++){let u=d/t*(Math.PI*2),f=Math.sin(u)*e,p=Math.cos(u)*e;o.push(0,0,0),o.push(f,0,p);let x=d&1?r:a;l.push(x.r,x.g,x.b),l.push(x.r,x.g,x.b)}for(let d=0;d<n;d++){let u=d&1?r:a,f=e-e/n*d;for(let p=0;p<s;p++){let x=p/s*(Math.PI*2),m=Math.sin(x)*f,g=Math.cos(x)*f;o.push(m,0,g),l.push(u.r,u.g,u.b),x=(p+1)/s*(Math.PI*2),m=Math.sin(x)*f,g=Math.cos(x)*f,o.push(m,0,g),l.push(u.r,u.g,u.b)}}let c=new Ne;c.setAttribute("position",new pe(o,3)),c.setAttribute("color",new pe(l,3));let h=new Gt({vertexColors:!0,toneMapped:!1});super(c,h),this.type="PolarGridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}},Hm=new I,ph=new I,Gm=new I,gu=class extends ht{constructor(e,t,n){super(),this.light=e,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="DirectionalLightHelper",t===void 0&&(t=1);let s=new Ne;s.setAttribute("position",new pe([-t,t,0,t,t,0,t,-t,0,-t,-t,0,-t,t,0],3));let r=new Gt({fog:!1,toneMapped:!1});this.lightPlane=new jn(s,r),this.add(this.lightPlane),s=new Ne,s.setAttribute("position",new pe([0,0,0,0,0,1],3)),this.targetLine=new jn(s,r),this.add(this.targetLine),this.update()}dispose(){this.lightPlane.geometry.dispose(),this.lightPlane.material.dispose(),this.targetLine.geometry.dispose(),this.targetLine.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),Hm.setFromMatrixPosition(this.light.matrixWorld),ph.setFromMatrixPosition(this.light.target.matrixWorld),Gm.subVectors(ph,Hm),this.lightPlane.lookAt(ph),this.color!==void 0?(this.lightPlane.material.color.set(this.color),this.targetLine.material.color.set(this.color)):(this.lightPlane.material.color.copy(this.light.color),this.targetLine.material.color.copy(this.light.color)),this.targetLine.lookAt(ph),this.targetLine.scale.z=Gm.length()}},mh=new I,It=new sr,xu=class extends dn{constructor(e){let t=new Ne,n=new Gt({color:16777215,vertexColors:!0,toneMapped:!1}),s=[],r=[],a={};o("n1","n2"),o("n2","n4"),o("n4","n3"),o("n3","n1"),o("f1","f2"),o("f2","f4"),o("f4","f3"),o("f3","f1"),o("n1","f1"),o("n2","f2"),o("n3","f3"),o("n4","f4"),o("p","n1"),o("p","n2"),o("p","n3"),o("p","n4"),o("u1","u2"),o("u2","u3"),o("u3","u1"),o("c","t"),o("p","c"),o("cn1","cn2"),o("cn3","cn4"),o("cf1","cf2"),o("cf3","cf4");function o(p,x){l(p),l(x)}function l(p){s.push(0,0,0),r.push(0,0,0),a[p]===void 0&&(a[p]=[]),a[p].push(s.length/3-1)}t.setAttribute("position",new pe(s,3)),t.setAttribute("color",new pe(r,3)),super(t,n),this.type="CameraHelper",this.camera=e,this.camera.updateProjectionMatrix&&this.camera.updateProjectionMatrix(),this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.pointMap=a,this.update();let c=new ie(16755200),h=new ie(16711680),d=new ie(43775),u=new ie(16777215),f=new ie(3355443);this.setColors(c,h,d,u,f)}setColors(e,t,n,s,r){let o=this.geometry.getAttribute("color");return o.setXYZ(0,e.r,e.g,e.b),o.setXYZ(1,e.r,e.g,e.b),o.setXYZ(2,e.r,e.g,e.b),o.setXYZ(3,e.r,e.g,e.b),o.setXYZ(4,e.r,e.g,e.b),o.setXYZ(5,e.r,e.g,e.b),o.setXYZ(6,e.r,e.g,e.b),o.setXYZ(7,e.r,e.g,e.b),o.setXYZ(8,e.r,e.g,e.b),o.setXYZ(9,e.r,e.g,e.b),o.setXYZ(10,e.r,e.g,e.b),o.setXYZ(11,e.r,e.g,e.b),o.setXYZ(12,e.r,e.g,e.b),o.setXYZ(13,e.r,e.g,e.b),o.setXYZ(14,e.r,e.g,e.b),o.setXYZ(15,e.r,e.g,e.b),o.setXYZ(16,e.r,e.g,e.b),o.setXYZ(17,e.r,e.g,e.b),o.setXYZ(18,e.r,e.g,e.b),o.setXYZ(19,e.r,e.g,e.b),o.setXYZ(20,e.r,e.g,e.b),o.setXYZ(21,e.r,e.g,e.b),o.setXYZ(22,e.r,e.g,e.b),o.setXYZ(23,e.r,e.g,e.b),o.setXYZ(24,t.r,t.g,t.b),o.setXYZ(25,t.r,t.g,t.b),o.setXYZ(26,t.r,t.g,t.b),o.setXYZ(27,t.r,t.g,t.b),o.setXYZ(28,t.r,t.g,t.b),o.setXYZ(29,t.r,t.g,t.b),o.setXYZ(30,t.r,t.g,t.b),o.setXYZ(31,t.r,t.g,t.b),o.setXYZ(32,n.r,n.g,n.b),o.setXYZ(33,n.r,n.g,n.b),o.setXYZ(34,n.r,n.g,n.b),o.setXYZ(35,n.r,n.g,n.b),o.setXYZ(36,n.r,n.g,n.b),o.setXYZ(37,n.r,n.g,n.b),o.setXYZ(38,s.r,s.g,s.b),o.setXYZ(39,s.r,s.g,s.b),o.setXYZ(40,r.r,r.g,r.b),o.setXYZ(41,r.r,r.g,r.b),o.setXYZ(42,r.r,r.g,r.b),o.setXYZ(43,r.r,r.g,r.b),o.setXYZ(44,r.r,r.g,r.b),o.setXYZ(45,r.r,r.g,r.b),o.setXYZ(46,r.r,r.g,r.b),o.setXYZ(47,r.r,r.g,r.b),o.setXYZ(48,r.r,r.g,r.b),o.setXYZ(49,r.r,r.g,r.b),o.needsUpdate=!0,this}update(){let e=this.geometry,t=this.pointMap,n=1,s=1,r,a;if(It.projectionMatrixInverse.copy(this.camera.projectionMatrixInverse),this.camera.reversedDepth===!0)r=1,a=0;else if(this.camera.coordinateSystem===wn)r=-1,a=1;else if(this.camera.coordinateSystem===os)r=0,a=1;else throw new Error("THREE.CameraHelper.update(): Invalid coordinate system: "+this.camera.coordinateSystem);Bt("c",t,e,It,0,0,r),Bt("t",t,e,It,0,0,a),Bt("n1",t,e,It,-n,-s,r),Bt("n2",t,e,It,n,-s,r),Bt("n3",t,e,It,-n,s,r),Bt("n4",t,e,It,n,s,r),Bt("f1",t,e,It,-n,-s,a),Bt("f2",t,e,It,n,-s,a),Bt("f3",t,e,It,-n,s,a),Bt("f4",t,e,It,n,s,a),Bt("u1",t,e,It,n*.7,s*1.1,r),Bt("u2",t,e,It,-n*.7,s*1.1,r),Bt("u3",t,e,It,0,s*2,r),Bt("cf1",t,e,It,-n,0,a),Bt("cf2",t,e,It,n,0,a),Bt("cf3",t,e,It,0,-s,a),Bt("cf4",t,e,It,0,s,a),Bt("cn1",t,e,It,-n,0,r),Bt("cn2",t,e,It,n,0,r),Bt("cn3",t,e,It,0,-s,r),Bt("cn4",t,e,It,0,s,r),e.getAttribute("position").needsUpdate=!0}dispose(){this.geometry.dispose(),this.material.dispose()}};function Bt(i,e,t,n,s,r,a){mh.set(s,r,a).unproject(n);let o=e[i];if(o!==void 0){let l=t.getAttribute("position");for(let c=0,h=o.length;c<h;c++)l.setXYZ(o[c],mh.x,mh.y,mh.z)}}var gh=new Xt,yu=class extends dn{constructor(e,t=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),s=new Float32Array(24),r=new Ne;r.setIndex(new Je(n,1)),r.setAttribute("position",new Je(s,3)),super(r,new Gt({color:t,toneMapped:!1})),this.object=e,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(){if(this.object!==void 0&&gh.setFromObject(this.object),gh.isEmpty())return;let e=gh.min,t=gh.max,n=this.geometry.attributes.position,s=n.array;s[0]=t.x,s[1]=t.y,s[2]=t.z,s[3]=e.x,s[4]=t.y,s[5]=t.z,s[6]=e.x,s[7]=e.y,s[8]=t.z,s[9]=t.x,s[10]=e.y,s[11]=t.z,s[12]=t.x,s[13]=t.y,s[14]=e.z,s[15]=e.x,s[16]=t.y,s[17]=e.z,s[18]=e.x,s[19]=e.y,s[20]=e.z,s[21]=t.x,s[22]=e.y,s[23]=e.z,n.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(e){return this.object=e,this.update(),this}copy(e,t){return super.copy(e,t),this.object=e.object,this}dispose(){this.geometry.dispose(),this.material.dispose()}},_u=class extends dn{constructor(e,t=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),s=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],r=new Ne;r.setIndex(new Je(n,1)),r.setAttribute("position",new pe(s,3)),super(r,new Gt({color:t,toneMapped:!1})),this.box=e,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(e){let t=this.box;t.isEmpty()||(t.getCenter(this.position),t.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(e))}dispose(){this.geometry.dispose(),this.material.dispose()}},bu=class extends jn{constructor(e,t=1,n=16776960){let s=n,r=[1,-1,0,-1,1,0,-1,-1,0,1,1,0,-1,1,0,-1,-1,0,1,-1,0,1,1,0],a=new Ne;a.setAttribute("position",new pe(r,3)),a.computeBoundingSphere(),super(a,new Gt({color:s,toneMapped:!1})),this.type="PlaneHelper",this.plane=e,this.size=t;let o=[1,1,0,-1,1,0,-1,-1,0,1,1,0,-1,-1,0,1,-1,0],l=new Ne;l.setAttribute("position",new pe(o,3)),l.computeBoundingSphere(),this.add(new rt(l,new Tn({color:s,opacity:.2,transparent:!0,depthWrite:!1,toneMapped:!1})))}updateMatrixWorld(e){this.position.set(0,0,0),this.scale.set(.5*this.size,.5*this.size,1),this.lookAt(this.plane.normal),this.translateZ(-this.plane.constant),super.updateMatrixWorld(e)}dispose(){this.geometry.dispose(),this.material.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}},Wm=new I,xh,$d,vu=class extends ht{constructor(e=new I(0,0,1),t=new I(0,0,0),n=1,s=16776960,r=n*.2,a=r*.2){super(),this.type="ArrowHelper",xh===void 0&&(xh=new Ne,xh.setAttribute("position",new pe([0,0,0,0,1,0],3)),$d=new ds(.5,1,5,1),$d.translate(0,-.5,0)),this.position.copy(t),this.line=new jn(xh,new Gt({color:s,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new rt($d,new Tn({color:s,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(e),this.setLength(n,r,a)}setDirection(e){if(e.y>.99999)this.quaternion.set(0,0,0,1);else if(e.y<-.99999)this.quaternion.set(1,0,0,0);else{Wm.set(e.z,0,-e.x).normalize();let t=Math.acos(e.y);this.quaternion.setFromAxisAngle(Wm,t)}}setLength(e,t=e*.2,n=t*.2){this.line.scale.set(1,Math.max(1e-4,e-t),1),this.line.updateMatrix(),this.cone.scale.set(n,t,n),this.cone.position.y=e,this.cone.updateMatrix()}setColor(e){this.line.material.color.set(e),this.cone.material.color.set(e)}copy(e){return super.copy(e,!1),this.line.copy(e.line),this.cone.copy(e.cone),this}dispose(){this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}},Mu=class extends dn{constructor(e=1){let t=[0,0,0,e,0,0,0,0,0,0,e,0,0,0,0,0,0,e],n=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],s=new Ne;s.setAttribute("position",new pe(t,3)),s.setAttribute("color",new pe(n,3));let r=new Gt({vertexColors:!0,toneMapped:!1});super(s,r),this.type="AxesHelper"}setColors(e,t,n){let s=new ie,r=this.geometry.attributes.color.array;return s.set(e),s.toArray(r,0),s.toArray(r,3),s.set(t),s.toArray(r,6),s.toArray(r,9),s.set(n),s.toArray(r,12),s.toArray(r,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}},wu=class{constructor(){this.type="ShapePath",this.color=new ie,this.subPaths=[],this.currentPath=null}moveTo(e,t){return this.currentPath=new Qs,this.subPaths.push(this.currentPath),this.currentPath.moveTo(e,t),this}lineTo(e,t){return this.currentPath.lineTo(e,t),this}quadraticCurveTo(e,t,n,s){return this.currentPath.quadraticCurveTo(e,t,n,s),this}bezierCurveTo(e,t,n,s,r,a){return this.currentPath.bezierCurveTo(e,t,n,s,r,a),this}splineThru(e){return this.currentPath.splineThru(e),this}toShapes(e){function t(g){let y=[];for(let _=0,v=g.length;_<v;_++){let S=g[_],w=new di;w.curves=S.curves,y.push(w)}return y}function n(g,y){let _=y.length,v=!1;for(let S=_-1,w=0;w<_;S=w++){let C=y[S],b=y[w],E=b.x-C.x,P=b.y-C.y;if(Math.abs(P)>Number.EPSILON){if(P<0&&(C=y[w],E=-E,b=y[S],P=-P),g.y<C.y||g.y>b.y)continue;if(g.y===C.y){if(g.x===C.x)return!0}else{let R=P*(g.x-C.x)-E*(g.y-C.y);if(R===0)return!0;if(R<0)continue;v=!v}}else{if(g.y!==C.y)continue;if(b.x<=g.x&&g.x<=C.x||C.x<=g.x&&g.x<=b.x)return!0}}return v}let s=On.isClockWise,r=this.subPaths;if(r.length===0)return[];let a,o,l,c=[];if(r.length===1)return o=r[0],l=new di,l.curves=o.curves,c.push(l),c;let h=!s(r[0].getPoints());h=e?!h:h;let d=[],u=[],f=[],p=0,x;u[p]=void 0,f[p]=[];for(let g=0,y=r.length;g<y;g++)o=r[g],x=o.getPoints(),a=s(x),a=e?!a:a,a?(!h&&u[p]&&p++,u[p]={s:new di,p:x},u[p].s.curves=o.curves,h&&p++,f[p]=[]):f[p].push({h:o,p:x[0]});if(!u[0])return t(r);if(u.length>1){let g=!1,y=0;for(let _=0,v=u.length;_<v;_++)d[_]=[];for(let _=0,v=u.length;_<v;_++){let S=f[_];for(let w=0;w<S.length;w++){let C=S[w],b=!0;for(let E=0;E<u.length;E++)n(C.p,u[E].p)&&(_!==E&&y++,b?(b=!1,d[E].push(C)):g=!0);b&&d[_].push(C)}}y>0&&g===!1&&(f=d)}let m;for(let g=0,y=u.length;g<y;g++){l=u[g].s,c.push(l),m=f[g];for(let _=0,v=m.length;_<v;_++)l.holes.push(m[_].h)}return c}},Su=class extends Sn{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){ue("Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function n_(i,e){let t=i.image&&i.image.width?i.image.width/i.image.height:1;return t>e?(i.repeat.x=1,i.repeat.y=t/e,i.offset.x=0,i.offset.y=(1-i.repeat.y)/2):(i.repeat.x=e/t,i.repeat.y=1,i.offset.x=(1-i.repeat.x)/2,i.offset.y=0),i}function i_(i,e){let t=i.image&&i.image.width?i.image.width/i.image.height:1;return t>e?(i.repeat.x=e/t,i.repeat.y=1,i.offset.x=(1-i.repeat.x)/2,i.offset.y=0):(i.repeat.x=1,i.repeat.y=t/e,i.offset.x=0,i.offset.y=(1-i.repeat.y)/2),i}function s_(i){return i.repeat.x=1,i.repeat.y=1,i.offset.x=0,i.offset.y=0,i}function Wu(i,e,t,n){let s=r_(n);switch(t){case zu:return i*e;case Ms:return i*e/s.components*s.byteLength;case Ca:return i*e/s.components*s.byteLength;case Gi:return i*e*2/s.components*s.byteLength;case El:return i*e*2/s.components*s.byteLength;case Vu:return i*e*3/s.components*s.byteLength;case cn:return i*e*4/s.components*s.byteLength;case Al:return i*e*4/s.components*s.byteLength;case Ra:case Ia:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Pa:case La:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Rl:case Pl:return Math.max(i,16)*Math.max(e,8)/4;case Cl:case Il:return Math.max(i,8)*Math.max(e,8)/2;case Ll:case Dl:case Ul:case Fl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Nl:case Da:case kl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ol:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Bl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case zl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Vl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Hl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Gl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Wl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Xl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ql:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Yl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Zl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case $l:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Jl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Kl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case jl:case Ql:case ec:return Math.ceil(i/4)*Math.ceil(e/4)*16;case tc:case nc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Na:case ic:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function r_(i){switch(i){case _n:case Fu:return{byteLength:1,components:1};case ur:case ku:case si:return{byteLength:2,components:1};case Sl:case Tl:return{byteLength:2,components:4};case Ln:case wl:case ln:return{byteLength:4,components:1};case Ou:case Bu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}var Tu=class{static contain(e,t){return n_(e,t)}static cover(e,t){return i_(e,t)}static fill(e){return s_(e)}static getByteLength(e,t,n,s){return Wu(e,t,n,s)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"184"}}));typeof window<"u"&&(window.__THREE__?ue("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="184");function bg(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function a_(i){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,d=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){let h=l.array,d=l.updateRanges;if(i.bindBuffer(c,o),d.length===0)i.bufferSubData(c,0,h);else{d.sort((f,p)=>f.start-p.start);let u=0;for(let f=1;f<d.length;f++){let p=d[u],x=d[f];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++u,d[u]=x)}d.length=u+1;for(let f=0,p=d.length;f<p;f++){let x=d[f];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var o_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,l_=`#ifdef USE_ALPHAHASH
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
#endif`,c_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,h_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,u_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,d_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,f_=`#ifdef USE_AOMAP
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
#endif`,p_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,m_=`#ifdef USE_BATCHING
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
#endif`,g_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,x_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,y_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,__=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,b_=`#ifdef USE_IRIDESCENCE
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
#endif`,v_=`#ifdef USE_BUMPMAP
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
#endif`,M_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,w_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,S_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,T_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,E_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,A_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,C_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,R_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,I_=`#define PI 3.141592653589793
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
} // validated`,P_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,L_=`vec3 transformedNormal = objectNormal;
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
#endif`,D_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,N_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,U_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,F_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,k_="gl_FragColor = linearToOutputTexel( gl_FragColor );",O_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,B_=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,z_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,V_=`#ifdef USE_ENVMAP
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
#endif`,H_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,G_=`#ifdef USE_ENVMAP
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
#endif`,W_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,X_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,q_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Y_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Z_=`#ifdef USE_GRADIENTMAP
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
}`,$_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,J_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,K_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,j_=`uniform bool receiveShadow;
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
#endif
#include <lightprobes_pars_fragment>`,Q_=`#ifdef USE_ENVMAP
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
#endif`,eb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,tb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,nb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ib=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,sb=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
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
#endif`,rb=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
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
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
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
	vec3 f0 = material.specularColorBlended;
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
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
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
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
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
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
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
}`,ab=`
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
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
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
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = inverseTransformDirection( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,ob=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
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
#endif`,lb=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,cb=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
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
#endif`,hb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ub=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,db=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,pb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,mb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,gb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,xb=`#if defined( USE_POINTS_UV )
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
#endif`,yb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_b=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,bb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,vb=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Mb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wb=`#ifdef USE_MORPHTARGETS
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
#endif`,Sb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Eb=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ab=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ib=`#ifdef USE_NORMALMAP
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
#endif`,Pb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Lb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Db=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Nb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ub=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Fb=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,kb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ob=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Bb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,zb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Vb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Hb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Gb=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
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
#endif`,Wb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Xb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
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
#endif`,qb=`float getShadowMask() {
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
}`,Yb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Zb=`#ifdef USE_SKINNING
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
#endif`,$b=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Jb=`#ifdef USE_SKINNING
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
#endif`,Kb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,jb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Qb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,e1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,t1=`#ifdef USE_TRANSMISSION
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
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,n1=`#ifdef USE_TRANSMISSION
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
#endif`,i1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,s1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,r1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,a1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,o1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,l1=`uniform sampler2D t2D;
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
}`,c1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,h1=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,u1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,d1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,f1=`#include <common>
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
}`,p1=`#if DEPTH_PACKING == 3200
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
}`,m1=`#define DISTANCE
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
}`,g1=`#define DISTANCE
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
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,x1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,y1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_1=`uniform float scale;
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
}`,b1=`uniform vec3 diffuse;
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
}`,v1=`#include <common>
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
}`,M1=`uniform vec3 diffuse;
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
}`,w1=`#define LAMBERT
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
}`,S1=`#define LAMBERT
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
#include <cube_uv_reflection_fragment>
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
}`,T1=`#define MATCAP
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
}`,E1=`#define MATCAP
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
}`,A1=`#define NORMAL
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
}`,C1=`#define NORMAL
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
}`,R1=`#define PHONG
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
}`,I1=`#define PHONG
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
#include <cube_uv_reflection_fragment>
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
}`,P1=`#define STANDARD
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
}`,L1=`#define STANDARD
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
}`,D1=`#define TOON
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
}`,N1=`#define TOON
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
}`,U1=`uniform float size;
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
}`,F1=`uniform vec3 diffuse;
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
}`,k1=`#include <common>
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
}`,O1=`uniform vec3 color;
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
}`,B1=`uniform float rotation;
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
}`,z1=`uniform vec3 diffuse;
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
}`,nt={alphahash_fragment:o_,alphahash_pars_fragment:l_,alphamap_fragment:c_,alphamap_pars_fragment:h_,alphatest_fragment:u_,alphatest_pars_fragment:d_,aomap_fragment:f_,aomap_pars_fragment:p_,batching_pars_vertex:m_,batching_vertex:g_,begin_vertex:x_,beginnormal_vertex:y_,bsdfs:__,iridescence_fragment:b_,bumpmap_pars_fragment:v_,clipping_planes_fragment:M_,clipping_planes_pars_fragment:w_,clipping_planes_pars_vertex:S_,clipping_planes_vertex:T_,color_fragment:E_,color_pars_fragment:A_,color_pars_vertex:C_,color_vertex:R_,common:I_,cube_uv_reflection_fragment:P_,defaultnormal_vertex:L_,displacementmap_pars_vertex:D_,displacementmap_vertex:N_,emissivemap_fragment:U_,emissivemap_pars_fragment:F_,colorspace_fragment:k_,colorspace_pars_fragment:O_,envmap_fragment:B_,envmap_common_pars_fragment:z_,envmap_pars_fragment:V_,envmap_pars_vertex:H_,envmap_physical_pars_fragment:Q_,envmap_vertex:G_,fog_vertex:W_,fog_pars_vertex:X_,fog_fragment:q_,fog_pars_fragment:Y_,gradientmap_pars_fragment:Z_,lightmap_pars_fragment:$_,lights_lambert_fragment:J_,lights_lambert_pars_fragment:K_,lights_pars_begin:j_,lights_toon_fragment:eb,lights_toon_pars_fragment:tb,lights_phong_fragment:nb,lights_phong_pars_fragment:ib,lights_physical_fragment:sb,lights_physical_pars_fragment:rb,lights_fragment_begin:ab,lights_fragment_maps:ob,lights_fragment_end:lb,lightprobes_pars_fragment:cb,logdepthbuf_fragment:hb,logdepthbuf_pars_fragment:ub,logdepthbuf_pars_vertex:db,logdepthbuf_vertex:fb,map_fragment:pb,map_pars_fragment:mb,map_particle_fragment:gb,map_particle_pars_fragment:xb,metalnessmap_fragment:yb,metalnessmap_pars_fragment:_b,morphinstance_vertex:bb,morphcolor_vertex:vb,morphnormal_vertex:Mb,morphtarget_pars_vertex:wb,morphtarget_vertex:Sb,normal_fragment_begin:Tb,normal_fragment_maps:Eb,normal_pars_fragment:Ab,normal_pars_vertex:Cb,normal_vertex:Rb,normalmap_pars_fragment:Ib,clearcoat_normal_fragment_begin:Pb,clearcoat_normal_fragment_maps:Lb,clearcoat_pars_fragment:Db,iridescence_pars_fragment:Nb,opaque_fragment:Ub,packing:Fb,premultiplied_alpha_fragment:kb,project_vertex:Ob,dithering_fragment:Bb,dithering_pars_fragment:zb,roughnessmap_fragment:Vb,roughnessmap_pars_fragment:Hb,shadowmap_pars_fragment:Gb,shadowmap_pars_vertex:Wb,shadowmap_vertex:Xb,shadowmask_pars_fragment:qb,skinbase_vertex:Yb,skinning_pars_vertex:Zb,skinning_vertex:$b,skinnormal_vertex:Jb,specularmap_fragment:Kb,specularmap_pars_fragment:jb,tonemapping_fragment:Qb,tonemapping_pars_fragment:e1,transmission_fragment:t1,transmission_pars_fragment:n1,uv_pars_fragment:i1,uv_pars_vertex:s1,uv_vertex:r1,worldpos_vertex:a1,background_vert:o1,background_frag:l1,backgroundCube_vert:c1,backgroundCube_frag:h1,cube_vert:u1,cube_frag:d1,depth_vert:f1,depth_frag:p1,distance_vert:m1,distance_frag:g1,equirect_vert:x1,equirect_frag:y1,linedashed_vert:_1,linedashed_frag:b1,meshbasic_vert:v1,meshbasic_frag:M1,meshlambert_vert:w1,meshlambert_frag:S1,meshmatcap_vert:T1,meshmatcap_frag:E1,meshnormal_vert:A1,meshnormal_frag:C1,meshphong_vert:R1,meshphong_frag:I1,meshphysical_vert:P1,meshphysical_frag:L1,meshtoon_vert:D1,meshtoon_frag:N1,points_vert:U1,points_frag:F1,shadow_vert:k1,shadow_frag:O1,sprite_vert:B1,sprite_frag:z1},xe={common:{diffuse:{value:new ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qe}},envmap:{envMap:{value:null},envMapRotation:{value:new qe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qe},normalScale:{value:new J(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ie(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new I},probesMax:{value:new I},probesResolution:{value:new I}},points:{diffuse:{value:new ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0},uvTransform:{value:new qe}},sprite:{diffuse:{value:new ie(16777215)},opacity:{value:1},center:{value:new J(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}}},ri={basic:{uniforms:fn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.fog]),vertexShader:nt.meshbasic_vert,fragmentShader:nt.meshbasic_frag},lambert:{uniforms:fn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new ie(0)},envMapIntensity:{value:1}}]),vertexShader:nt.meshlambert_vert,fragmentShader:nt.meshlambert_frag},phong:{uniforms:fn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new ie(0)},specular:{value:new ie(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:nt.meshphong_vert,fragmentShader:nt.meshphong_frag},standard:{uniforms:fn([xe.common,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.roughnessmap,xe.metalnessmap,xe.fog,xe.lights,{emissive:{value:new ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag},toon:{uniforms:fn([xe.common,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.gradientmap,xe.fog,xe.lights,{emissive:{value:new ie(0)}}]),vertexShader:nt.meshtoon_vert,fragmentShader:nt.meshtoon_frag},matcap:{uniforms:fn([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,{matcap:{value:null}}]),vertexShader:nt.meshmatcap_vert,fragmentShader:nt.meshmatcap_frag},points:{uniforms:fn([xe.points,xe.fog]),vertexShader:nt.points_vert,fragmentShader:nt.points_frag},dashed:{uniforms:fn([xe.common,xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:nt.linedashed_vert,fragmentShader:nt.linedashed_frag},depth:{uniforms:fn([xe.common,xe.displacementmap]),vertexShader:nt.depth_vert,fragmentShader:nt.depth_frag},normal:{uniforms:fn([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,{opacity:{value:1}}]),vertexShader:nt.meshnormal_vert,fragmentShader:nt.meshnormal_frag},sprite:{uniforms:fn([xe.sprite,xe.fog]),vertexShader:nt.sprite_vert,fragmentShader:nt.sprite_frag},background:{uniforms:{uvTransform:{value:new qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:nt.background_vert,fragmentShader:nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qe}},vertexShader:nt.backgroundCube_vert,fragmentShader:nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:nt.cube_vert,fragmentShader:nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:nt.equirect_vert,fragmentShader:nt.equirect_frag},distance:{uniforms:fn([xe.common,xe.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:nt.distance_vert,fragmentShader:nt.distance_frag},shadow:{uniforms:fn([xe.lights,xe.fog,{color:{value:new ie(0)},opacity:{value:1}}]),vertexShader:nt.shadow_vert,fragmentShader:nt.shadow_frag}};ri.physical={uniforms:fn([ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qe},clearcoatNormalScale:{value:new J(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qe},sheen:{value:0},sheenColor:{value:new ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qe},transmissionSamplerSize:{value:new J},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qe},attenuationDistance:{value:0},attenuationColor:{value:new ie(0)},specularColor:{value:new ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qe},anisotropyVector:{value:new J},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qe}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag};var Xu={r:0,b:0,g:0},V1=new Oe,vg=new qe;vg.set(-1,0,0,0,1,0,0,0,1);function H1(i,e,t,n,s,r){let a=new ie(0),o=s===!0?0:1,l,c,h=null,d=0,u=null;function f(y){let _=y.isScene===!0?y.background:null;if(_&&_.isTexture){let v=y.backgroundBlurriness>0;_=e.get(_,v)}return _}function p(y){let _=!1,v=f(y);v===null?m(a,o):v&&v.isColor&&(m(v,1),_=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||_)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(y,_){let v=f(_);v&&(v.isCubeTexture||v.mapping===cr)?(c===void 0&&(c=new rt(new mi(1,1,1),new At({name:"BackgroundCubeMaterial",uniforms:fr(ri.backgroundCube.uniforms),vertexShader:ri.backgroundCube.vertexShader,fragmentShader:ri.backgroundCube.fragmentShader,side:jt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,w,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(V1.makeRotationFromEuler(_.backgroundRotation)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(vg),c.material.toneMapped=st.getTransfer(v.colorSpace)!==ut,(h!==v||d!==v.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=v,d=v.version,u=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new rt(new Bi(2,2),new At({name:"BackgroundMaterial",uniforms:fr(ri.background.uniforms),vertexShader:ri.background.vertexShader,fragmentShader:ri.background.fragmentShader,side:fi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=st.getTransfer(v.colorSpace)!==ut,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||d!==v.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=v,d=v.version,u=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function m(y,_){y.getRGB(Xu,Zf(i)),t.buffers.color.setClear(Xu.r,Xu.g,Xu.b,_,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,_=1){a.set(y),o=_,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,m(a,o)},render:p,addToRenderList:x,dispose:g}}function G1(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(R,D,O,G,U){let B=!1,z=d(R,G,O,D);r!==z&&(r=z,c(r.object)),B=f(R,G,O,U),B&&p(R,G,O,U),U!==null&&e.update(U,i.ELEMENT_ARRAY_BUFFER),(B||a)&&(a=!1,v(R,D,O,G),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function l(){return i.createVertexArray()}function c(R){return i.bindVertexArray(R)}function h(R){return i.deleteVertexArray(R)}function d(R,D,O,G){let U=G.wireframe===!0,B=n[D.id];B===void 0&&(B={},n[D.id]=B);let z=R.isInstancedMesh===!0?R.id:0,Q=B[z];Q===void 0&&(Q={},B[z]=Q);let ne=Q[O.id];ne===void 0&&(ne={},Q[O.id]=ne);let me=ne[U];return me===void 0&&(me=u(l()),ne[U]=me),me}function u(R){let D=[],O=[],G=[];for(let U=0;U<t;U++)D[U]=0,O[U]=0,G[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:O,attributeDivisors:G,object:R,attributes:{},index:null}}function f(R,D,O,G){let U=r.attributes,B=D.attributes,z=0,Q=O.getAttributes();for(let ne in Q)if(Q[ne].location>=0){let ye=U[ne],Ce=B[ne];if(Ce===void 0&&(ne==="instanceMatrix"&&R.instanceMatrix&&(Ce=R.instanceMatrix),ne==="instanceColor"&&R.instanceColor&&(Ce=R.instanceColor)),ye===void 0||ye.attribute!==Ce||Ce&&ye.data!==Ce.data)return!0;z++}return r.attributesNum!==z||r.index!==G}function p(R,D,O,G){let U={},B=D.attributes,z=0,Q=O.getAttributes();for(let ne in Q)if(Q[ne].location>=0){let ye=B[ne];ye===void 0&&(ne==="instanceMatrix"&&R.instanceMatrix&&(ye=R.instanceMatrix),ne==="instanceColor"&&R.instanceColor&&(ye=R.instanceColor));let Ce={};Ce.attribute=ye,ye&&ye.data&&(Ce.data=ye.data),U[ne]=Ce,z++}r.attributes=U,r.attributesNum=z,r.index=G}function x(){let R=r.newAttributes;for(let D=0,O=R.length;D<O;D++)R[D]=0}function m(R){g(R,0)}function g(R,D){let O=r.newAttributes,G=r.enabledAttributes,U=r.attributeDivisors;O[R]=1,G[R]===0&&(i.enableVertexAttribArray(R),G[R]=1),U[R]!==D&&(i.vertexAttribDivisor(R,D),U[R]=D)}function y(){let R=r.newAttributes,D=r.enabledAttributes;for(let O=0,G=D.length;O<G;O++)D[O]!==R[O]&&(i.disableVertexAttribArray(O),D[O]=0)}function _(R,D,O,G,U,B,z){z===!0?i.vertexAttribIPointer(R,D,O,U,B):i.vertexAttribPointer(R,D,O,G,U,B)}function v(R,D,O,G){x();let U=G.attributes,B=O.getAttributes(),z=D.defaultAttributeValues;for(let Q in B){let ne=B[Q];if(ne.location>=0){let me=U[Q];if(me===void 0&&(Q==="instanceMatrix"&&R.instanceMatrix&&(me=R.instanceMatrix),Q==="instanceColor"&&R.instanceColor&&(me=R.instanceColor)),me!==void 0){let ye=me.normalized,Ce=me.itemSize,et=e.get(me);if(et===void 0)continue;let at=et.buffer,Ye=et.type,$=et.bytesPerElement,_e=Ye===i.INT||Ye===i.UNSIGNED_INT||me.gpuType===wl;if(me.isInterleavedBufferAttribute){let oe=me.data,Le=oe.stride,He=me.offset;if(oe.isInstancedInterleavedBuffer){for(let Be=0;Be<ne.locationSize;Be++)g(ne.location+Be,oe.meshPerAttribute);R.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let Be=0;Be<ne.locationSize;Be++)m(ne.location+Be);i.bindBuffer(i.ARRAY_BUFFER,at);for(let Be=0;Be<ne.locationSize;Be++)_(ne.location+Be,Ce/ne.locationSize,Ye,ye,Le*$,(He+Ce/ne.locationSize*Be)*$,_e)}else{if(me.isInstancedBufferAttribute){for(let oe=0;oe<ne.locationSize;oe++)g(ne.location+oe,me.meshPerAttribute);R.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let oe=0;oe<ne.locationSize;oe++)m(ne.location+oe);i.bindBuffer(i.ARRAY_BUFFER,at);for(let oe=0;oe<ne.locationSize;oe++)_(ne.location+oe,Ce/ne.locationSize,Ye,ye,Ce*$,Ce/ne.locationSize*oe*$,_e)}}else if(z!==void 0){let ye=z[Q];if(ye!==void 0)switch(ye.length){case 2:i.vertexAttrib2fv(ne.location,ye);break;case 3:i.vertexAttrib3fv(ne.location,ye);break;case 4:i.vertexAttrib4fv(ne.location,ye);break;default:i.vertexAttrib1fv(ne.location,ye)}}}}y()}function S(){E();for(let R in n){let D=n[R];for(let O in D){let G=D[O];for(let U in G){let B=G[U];for(let z in B)h(B[z].object),delete B[z];delete G[U]}}delete n[R]}}function w(R){if(n[R.id]===void 0)return;let D=n[R.id];for(let O in D){let G=D[O];for(let U in G){let B=G[U];for(let z in B)h(B[z].object),delete B[z];delete G[U]}}delete n[R.id]}function C(R){for(let D in n){let O=n[D];for(let G in O){let U=O[G];if(U[R.id]===void 0)continue;let B=U[R.id];for(let z in B)h(B[z].object),delete B[z];delete U[R.id]}}}function b(R){for(let D in n){let O=n[D],G=R.isInstancedMesh===!0?R.id:0,U=O[G];if(U!==void 0){for(let B in U){let z=U[B];for(let Q in z)h(z[Q].object),delete z[Q];delete U[B]}delete O[G],Object.keys(O).length===0&&delete n[D]}}}function E(){P(),a=!0,r!==s&&(r=s,c(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:E,resetDefaultState:P,dispose:S,releaseStatesOfGeometry:w,releaseStatesOfObject:b,releaseStatesOfProgram:C,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function W1(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function X1(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let C=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(C){return!(C!==cn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){let b=C===si&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==_n&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==ln&&!b)}function l(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(ue("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&u===!1&&ue("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:v,maxSamples:S,samples:w}}function q1(i){let e=this,t=null,n=0,s=!1,r=!1,a=new qn,o=new qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){let p=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,g=i.get(d);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let y=r?0:n,_=y*4,v=g.clippingState||null;l.value=v,v=h(p,u,_,f);for(let S=0;S!==_;++S)v[S]=t[S];g.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,f,p){let x=d!==null?d.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=f+x*4,y=u.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let _=0,v=f;_!==x;++_,v+=4)a.copy(d[_]).applyMatrix4(y,o),a.normal.toArray(m,v),m[v+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}var ws=4,j0=[.125,.215,.35,.446,.526,.582],pr=20,Y1=256,lc=new bs,Q0=new ie,Qf=null,ep=0,tp=0,np=!1,Z1=new I,uc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=Z1}=r;Qf=this._renderer.getRenderTarget(),ep=this._renderer.getActiveCubeFace(),tp=this._renderer.getActiveMipmapLevel(),np=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ng(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=tg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Qf,ep,tp),this._renderer.xr.enabled=np,e.scissorTest=!1,Ua(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ni||e.mapping===Vi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Qf=this._renderer.getRenderTarget(),ep=this._renderer.getActiveCubeFace(),tp=this._renderer.getActiveMipmapLevel(),np=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:xt,minFilter:xt,generateMipmaps:!1,type:si,format:cn,colorSpace:Yr,depthBuffer:!1},s=eg(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=eg(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=$1(r)),this._blurMaterial=K1(r,e,t),this._ggxMaterial=J1(r,e,t)}return s}_compileMaterial(e){let t=new rt(new Ne,e);this._renderer.compile(t,lc)}_sceneToCubeUV(e,t,n,s,r){let l=new Pt(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,f=d.toneMapping;d.getClearColor(Q0),d.toneMapping=zn,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new rt(new mi,new Tn({name:"PMREM.Background",side:jt,depthWrite:!1,depthTest:!1})));let x=this._backgroundBox,m=x.material,g=!1,y=e.background;y?y.isColor&&(m.color.copy(y),e.background=null,g=!0):(m.color.copy(Q0),g=!0);for(let _=0;_<6;_++){let v=_%3;v===0?(l.up.set(0,c[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[_],r.y,r.z)):v===1?(l.up.set(0,0,c[_]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[_],r.z)):(l.up.set(0,c[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[_]));let S=this._cubeSize;Ua(s,v*S,_>2?S:0,S,S),d.setRenderTarget(s),g&&d.render(x,l),d.render(e,l)}d.toneMapping=f,d.autoClear=u,e.background=y}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===ni||e.mapping===Vi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=ng()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=tg());let r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;Ua(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,lc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){let s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let l=a.uniforms,c=n/(this._lodMeshes.length-1),h=t/(this._lodMeshes.length-1),d=Math.sqrt(c*c-h*h),u=0+c*1.25,f=d*u,{_lodMax:p}=this,x=this._sizeLods[n],m=3*x*(n>p-ws?n-p+ws:0),g=4*(this._cubeSize-x);l.envMap.value=e.texture,l.roughness.value=f,l.mipInt.value=p-t,Ua(r,m,g,3*x,2*x),s.setRenderTarget(r),s.render(o,lc),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=p-n,Ua(e,m,g,3*x,2*x),s.setRenderTarget(e),s.render(o,lc)}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&Re("blur direction must be either latitudinal or longitudinal!");let h=3,d=this._lodMeshes[s];d.material=c;let u=c.uniforms,f=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*pr-1),x=r/p,m=isFinite(r)?1+Math.floor(h*x):pr;m>pr&&ue(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${pr}`);let g=[],y=0;for(let C=0;C<pr;++C){let b=C/x,E=Math.exp(-b*b/2);g.push(E),C===0?y+=E:C<m&&(y+=2*E)}for(let C=0;C<g.length;C++)g[C]=g[C]/y;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=g,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:_}=this;u.dTheta.value=p,u.mipInt.value=_-n;let v=this._sizeLods[s],S=3*v*(s>_-ws?s-_+ws:0),w=4*(this._cubeSize-v);Ua(t,S,w,3*v,2*v),l.setRenderTarget(t),l.render(d,lc)}};function $1(i){let e=[],t=[],n=[],s=i,r=i-ws+1+j0.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>i-ws?l=j0[a-i+ws-1]:a===0&&(l=0),t.push(l);let c=1/(o-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,p=6,x=3,m=2,g=1,y=new Float32Array(x*p*f),_=new Float32Array(m*p*f),v=new Float32Array(g*p*f);for(let w=0;w<f;w++){let C=w%3*2/3-1,b=w>2?0:-1,E=[C,b,0,C+2/3,b,0,C+2/3,b+1,0,C,b,0,C+2/3,b+1,0,C,b+1,0];y.set(E,x*p*w),_.set(u,m*p*w);let P=[w,w,w,w,w,w];v.set(P,g*p*w)}let S=new Ne;S.setAttribute("position",new Je(y,x)),S.setAttribute("uv",new Je(_,m)),S.setAttribute("faceIndex",new Je(v,g)),n.push(new rt(S,null)),s>ws&&s--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function eg(i,e,t){let n=new hn(i,e,t);return n.texture.mapping=cr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ua(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function J1(i,e,t){return new At({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Y1,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Yu(),fragmentShader:`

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

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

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
		`,blending:ti,depthTest:!1,depthWrite:!1})}function K1(i,e,t){let n=new Float32Array(pr),s=new I(0,1,0);return new At({name:"SphericalGaussianBlur",defines:{n:pr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Yu(),fragmentShader:`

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
		`,blending:ti,depthTest:!1,depthWrite:!1})}function tg(){return new At({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Yu(),fragmentShader:`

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
		`,blending:ti,depthTest:!1,depthWrite:!1})}function ng(){return new At({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Yu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ti,depthTest:!1,depthWrite:!1})}function Yu(){return`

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
	`}var dc=class extends hn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new hs(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new mi(5,5,5),r=new At({name:"CubemapFromEquirect",uniforms:fr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:jt,blending:ti});r.uniforms.tEquirect.value=t;let a=new rt(s,r),o=t.minFilter;return t.minFilter===ii&&(t.minFilter=xt),new gl(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}};function j1(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===Ta||f===Ea)if(e.has(u)){let p=e.get(u).texture;return o(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let x=new dc(p.height);return x.fromEquirectangularTexture(i,u),e.set(u,x),u.addEventListener("dispose",c),o(x.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture){let f=u.mapping,p=f===Ta||f===Ea,x=f===ni||f===Vi;if(p||x){let m=t.get(u),g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new uc(i)),m=p?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{let y=u.image;return p&&y&&y.height>0||x&&y&&l(y)?(n===null&&(n=new uc(i)),m=p?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,f){return f===Ta?u.mapping=ni:f===Ea&&(u.mapping=Vi),u}function l(u){let f=0,p=6;for(let x=0;x<p;x++)u[x]!==void 0&&f++;return f===p}function c(u){let f=u.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function Q1(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&bo("WebGLRenderer: "+n+" extension not supported."),s}}}function ev(i,e,t,n){let s={},r=new WeakMap;function a(d){let u=d.target;u.index!==null&&e.remove(u.index);for(let p in u.attributes)e.remove(u.attributes[p]);u.removeEventListener("dispose",a),delete s[u.id];let f=r.get(u);f&&(e.remove(f),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(d,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,t.memory.geometries++),u}function l(d){let u=d.attributes;for(let f in u)e.update(u[f],i.ARRAY_BUFFER)}function c(d){let u=[],f=d.index,p=d.attributes.position,x=0;if(p===void 0)return;if(f!==null){let y=f.array;x=f.version;for(let _=0,v=y.length;_<v;_+=3){let S=y[_+0],w=y[_+1],C=y[_+2];u.push(S,w,w,C,C,S)}}else{let y=p.array;x=p.version;for(let _=0,v=y.length/3-1;_<v;_+=3){let S=_+0,w=_+1,C=_+2;u.push(S,w,w,C,C,S)}}let m=new(p.count>=65535?ea:Qr)(u,1);m.version=x;let g=r.get(d);g&&e.remove(g),r.set(d,m)}function h(d){let u=r.get(d);if(u){let f=d.index;f!==null&&u.version<f.version&&c(d)}else c(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:h}}function tv(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*a),t.update(u,n,1)}function c(d,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,d*a,f),t.update(u,n,f))}function h(d,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let x=0;for(let m=0;m<f;m++)x+=u[m];t.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function nv(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Re("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function iv(i,e,t){let n=new WeakMap,s=new pt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let E=function(){C.dispose(),n.delete(o),o.removeEventListener("dispose",E)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],_=0;f===!0&&(_=1),p===!0&&(_=2),x===!0&&(_=3);let v=o.attributes.position.count*_,S=1;v>e.maxTextureSize&&(S=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let w=new Float32Array(v*S*4*d),C=new Ws(w,v,S,d);C.type=ln,C.needsUpdate=!0;let b=_*4;for(let P=0;P<d;P++){let R=m[P],D=g[P],O=y[P],G=v*S*4*P;for(let U=0;U<R.count;U++){let B=U*b;f===!0&&(s.fromBufferAttribute(R,U),w[G+B+0]=s.x,w[G+B+1]=s.y,w[G+B+2]=s.z,w[G+B+3]=0),p===!0&&(s.fromBufferAttribute(D,U),w[G+B+4]=s.x,w[G+B+5]=s.y,w[G+B+6]=s.z,w[G+B+7]=0),x===!0&&(s.fromBufferAttribute(O,U),w[G+B+8]=s.x,w[G+B+9]=s.y,w[G+B+10]=s.z,w[G+B+11]=O.itemSize===4?s.w:1)}}u={count:d,texture:C,size:new J(v,S)},n.set(o,u),o.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function sv(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=e.get(c,d);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var rv={[Ru]:"LINEAR_TONE_MAPPING",[Iu]:"REINHARD_TONE_MAPPING",[Pu]:"CINEON_TONE_MAPPING",[Lu]:"ACES_FILMIC_TONE_MAPPING",[Nu]:"AGX_TONE_MAPPING",[Sa]:"NEUTRAL_TONE_MAPPING",[Du]:"CUSTOM_TONE_MAPPING"};function av(i,e,t,n,s){let r=new hn(e,t,{type:i,depthBuffer:n,stencilBuffer:s,depthTexture:n?new pi(e,t):void 0}),a=new hn(e,t,{type:si,depthBuffer:!1,stencilBuffer:!1}),o=new Ne;o.setAttribute("position",new pe([-1,3,0,-1,-1,0,3,-1,0],3)),o.setAttribute("uv",new pe([0,2,0,0,2,0],2));let l=new da({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),c=new rt(o,l),h=new bs(-1,1,1,-1,0,1),d=null,u=null,f=!1,p,x=null,m=[],g=!1;this.setSize=function(y,_){r.setSize(y,_),a.setSize(y,_);for(let v=0;v<m.length;v++){let S=m[v];S.setSize&&S.setSize(y,_)}},this.setEffects=function(y){m=y,g=m.length>0&&m[0].isRenderPass===!0;let _=r.width,v=r.height;for(let S=0;S<m.length;S++){let w=m[S];w.setSize&&w.setSize(_,v)}},this.begin=function(y,_){if(f||y.toneMapping===zn&&m.length===0)return!1;if(x=_,_!==null){let v=_.width,S=_.height;(r.width!==v||r.height!==S)&&this.setSize(v,S)}return g===!1&&y.setRenderTarget(r),p=y.toneMapping,y.toneMapping=zn,!0},this.hasRenderPass=function(){return g},this.end=function(y,_){y.toneMapping=p,f=!0;let v=r,S=a;for(let w=0;w<m.length;w++){let C=m[w];if(C.enabled!==!1&&(C.render(y,S,v,_),C.needsSwap!==!1)){let b=v;v=S,S=b}}if(d!==y.outputColorSpace||u!==y.toneMapping){d=y.outputColorSpace,u=y.toneMapping,l.defines={},st.getTransfer(d)===ut&&(l.defines.SRGB_TRANSFER="");let w=rv[u];w&&(l.defines[w]=""),l.needsUpdate=!0}l.uniforms.tDiffuse.value=v.texture,y.setRenderTarget(x),y.render(c,h),x=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){r.depthTexture&&r.depthTexture.dispose(),r.dispose(),a.dispose(),o.dispose(),l.dispose()}}var Mg=new Dt,rp=new pi(1,1),wg=new Ws,Sg=new Xs,Tg=new hs,ig=[],sg=[],rg=new Float32Array(16),ag=new Float32Array(9),og=new Float32Array(4);function ka(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=ig[s];if(r===void 0&&(r=new Float32Array(s),ig[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Yt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Zt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Zu(i,e){let t=sg[e];t===void 0&&(t=new Int32Array(e),sg[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function ov(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function lv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;i.uniform2fv(this.addr,e),Zt(t,e)}}function cv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Yt(t,e))return;i.uniform3fv(this.addr,e),Zt(t,e)}}function hv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;i.uniform4fv(this.addr,e),Zt(t,e)}}function uv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Yt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Zt(t,e)}else{if(Yt(t,n))return;og.set(n),i.uniformMatrix2fv(this.addr,!1,og),Zt(t,n)}}function dv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Yt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Zt(t,e)}else{if(Yt(t,n))return;ag.set(n),i.uniformMatrix3fv(this.addr,!1,ag),Zt(t,n)}}function fv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Yt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Zt(t,e)}else{if(Yt(t,n))return;rg.set(n),i.uniformMatrix4fv(this.addr,!1,rg),Zt(t,n)}}function pv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function mv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;i.uniform2iv(this.addr,e),Zt(t,e)}}function gv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yt(t,e))return;i.uniform3iv(this.addr,e),Zt(t,e)}}function xv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;i.uniform4iv(this.addr,e),Zt(t,e)}}function yv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function _v(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;i.uniform2uiv(this.addr,e),Zt(t,e)}}function bv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yt(t,e))return;i.uniform3uiv(this.addr,e),Zt(t,e)}}function vv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;i.uniform4uiv(this.addr,e),Zt(t,e)}}function Mv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(rp.compareFunction=t.isReversedDepthBuffer()?ac:rc,r=rp):r=Mg,t.setTexture2D(e||r,s)}function wv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Sg,s)}function Sv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Tg,s)}function Tv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||wg,s)}function Ev(i){switch(i){case 5126:return ov;case 35664:return lv;case 35665:return cv;case 35666:return hv;case 35674:return uv;case 35675:return dv;case 35676:return fv;case 5124:case 35670:return pv;case 35667:case 35671:return mv;case 35668:case 35672:return gv;case 35669:case 35673:return xv;case 5125:return yv;case 36294:return _v;case 36295:return bv;case 36296:return vv;case 35678:case 36198:case 36298:case 36306:case 35682:return Mv;case 35679:case 36299:case 36307:return wv;case 35680:case 36300:case 36308:case 36293:return Sv;case 36289:case 36303:case 36311:case 36292:return Tv}}function Av(i,e){i.uniform1fv(this.addr,e)}function Cv(i,e){let t=ka(e,this.size,2);i.uniform2fv(this.addr,t)}function Rv(i,e){let t=ka(e,this.size,3);i.uniform3fv(this.addr,t)}function Iv(i,e){let t=ka(e,this.size,4);i.uniform4fv(this.addr,t)}function Pv(i,e){let t=ka(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Lv(i,e){let t=ka(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Dv(i,e){let t=ka(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Nv(i,e){i.uniform1iv(this.addr,e)}function Uv(i,e){i.uniform2iv(this.addr,e)}function Fv(i,e){i.uniform3iv(this.addr,e)}function kv(i,e){i.uniform4iv(this.addr,e)}function Ov(i,e){i.uniform1uiv(this.addr,e)}function Bv(i,e){i.uniform2uiv(this.addr,e)}function zv(i,e){i.uniform3uiv(this.addr,e)}function Vv(i,e){i.uniform4uiv(this.addr,e)}function Hv(i,e,t){let n=this.cache,s=e.length,r=Zu(t,s);Yt(n,r)||(i.uniform1iv(this.addr,r),Zt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=rp:a=Mg;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Gv(i,e,t){let n=this.cache,s=e.length,r=Zu(t,s);Yt(n,r)||(i.uniform1iv(this.addr,r),Zt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Sg,r[a])}function Wv(i,e,t){let n=this.cache,s=e.length,r=Zu(t,s);Yt(n,r)||(i.uniform1iv(this.addr,r),Zt(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Tg,r[a])}function Xv(i,e,t){let n=this.cache,s=e.length,r=Zu(t,s);Yt(n,r)||(i.uniform1iv(this.addr,r),Zt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||wg,r[a])}function qv(i){switch(i){case 5126:return Av;case 35664:return Cv;case 35665:return Rv;case 35666:return Iv;case 35674:return Pv;case 35675:return Lv;case 35676:return Dv;case 5124:case 35670:return Nv;case 35667:case 35671:return Uv;case 35668:case 35672:return Fv;case 35669:case 35673:return kv;case 5125:return Ov;case 36294:return Bv;case 36295:return zv;case 36296:return Vv;case 35678:case 36198:case 36298:case 36306:case 35682:return Hv;case 35679:case 36299:case 36307:return Gv;case 35680:case 36300:case 36308:case 36293:return Wv;case 36289:case 36303:case 36311:case 36292:return Xv}}var ap=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ev(t.type)}},op=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=qv(t.type)}},lp=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},ip=/(\w+)(\])?(\[|\.)?/g;function lg(i,e){i.seq.push(e),i.map[e.id]=e}function Yv(i,e,t){let n=i.name,s=n.length;for(ip.lastIndex=0;;){let r=ip.exec(n),a=ip.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){lg(t,c===void 0?new ap(o,i,e):new op(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new lp(o),lg(t,d)),t=d}}}var Fa=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Yv(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function cg(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Zv=37297,$v=0;function Jv(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var hg=new qe;function Kv(i){st._getMatrix(hg,st.workingColorSpace,i);let e=`mat3( ${hg.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(i)){case Zr:return[e,"LinearTransferOETF"];case ut:return[e,"sRGBTransferOETF"];default:return ue("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function ug(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Jv(i.getShaderSource(e),o)}else return r}function jv(i,e){let t=Kv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var Qv={[Ru]:"Linear",[Iu]:"Reinhard",[Pu]:"Cineon",[Lu]:"ACESFilmic",[Nu]:"AgX",[Sa]:"Neutral",[Du]:"Custom"};function eM(i,e){let t=Qv[e];return t===void 0?(ue("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var qu=new I;function tM(){st.getLuminanceCoefficients(qu);let i=qu.x.toFixed(4),e=qu.y.toFixed(4),t=qu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function nM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(hc).join(`
`)}function iM(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function sM(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function hc(i){return i!==""}function dg(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function fg(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var rM=/^[ \t]*#include +<([\w\d./]+)>/gm;function cp(i){return i.replace(rM,oM)}var aM=new Map;function oM(i,e){let t=nt[e];if(t===void 0){let n=aM.get(e);if(n!==void 0)t=nt[n],ue('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return cp(t)}var lM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function pg(i){return i.replace(lM,cM)}function cM(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function mg(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var hM={[vs]:"SHADOWMAP_TYPE_PCF",[or]:"SHADOWMAP_TYPE_VSM"};function uM(i){return hM[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var dM={[ni]:"ENVMAP_TYPE_CUBE",[Vi]:"ENVMAP_TYPE_CUBE",[cr]:"ENVMAP_TYPE_CUBE_UV"};function fM(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":dM[i.envMapMode]||"ENVMAP_TYPE_CUBE"}var pM={[Vi]:"ENVMAP_MODE_REFRACTION"};function mM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":pM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var gM={[wa]:"ENVMAP_BLENDING_MULTIPLY",[Pf]:"ENVMAP_BLENDING_MIX",[Lf]:"ENVMAP_BLENDING_ADD"};function xM(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":gM[i.combine]||"ENVMAP_BLENDING_NONE"}function yM(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function _M(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=uM(t),c=fM(t),h=mM(t),d=xM(t),u=yM(t),f=nM(t),p=iM(r),x=s.createProgram(),m,g,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(hc).join(`
`),m.length>0&&(m+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(hc).join(`
`),g.length>0&&(g+=`
`)):(m=[mg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(hc).join(`
`),g=[mg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==zn?"#define TONE_MAPPING":"",t.toneMapping!==zn?nt.tonemapping_pars_fragment:"",t.toneMapping!==zn?eM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",nt.colorspace_pars_fragment,jv("linearToOutputTexel",t.outputColorSpace),tM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(hc).join(`
`)),a=cp(a),a=dg(a,t),a=fg(a,t),o=cp(o),o=dg(o,t),o=fg(o,t),a=pg(a),o=pg(o),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,g=["#define varying in",t.glslVersion===Gu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Gu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=y+m+a,v=y+g+o,S=cg(s,s.VERTEX_SHADER,_),w=cg(s,s.FRAGMENT_SHADER,v);s.attachShader(x,S),s.attachShader(x,w),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function C(R){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(x)||"",O=s.getShaderInfoLog(S)||"",G=s.getShaderInfoLog(w)||"",U=D.trim(),B=O.trim(),z=G.trim(),Q=!0,ne=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(Q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,S,w);else{let me=ug(s,S,"vertex"),ye=ug(s,w,"fragment");Re("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+U+`
`+me+`
`+ye)}else U!==""?ue("WebGLProgram: Program Info Log:",U):(B===""||z==="")&&(ne=!1);ne&&(R.diagnostics={runnable:Q,programLog:U,vertexShader:{log:B,prefix:m},fragmentShader:{log:z,prefix:g}})}s.deleteShader(S),s.deleteShader(w),b=new Fa(s,x),E=sM(s,x)}let b;this.getUniforms=function(){return b===void 0&&C(this),b};let E;this.getAttributes=function(){return E===void 0&&C(this),E};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(x,Zv)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=$v++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=S,this.fragmentShader=w,this}var bM=0,hp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new up(e),t.set(e,n)),n}},up=class{constructor(e){this.id=bM++,this.code=e,this.usedTimes=0}};function vM(i){return i===Gi||i===Da||i===Na}function MM(i,e,t,n,s,r){let a=new qs,o=new hp,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u=n.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(b){return l.add(b),b===0?"uv":`uv${b}`}function x(b,E,P,R,D,O){let G=R.fog,U=D.geometry,B=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?R.environment:null,z=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,Q=e.get(b.envMap||B,z),ne=Q&&Q.mapping===cr?Q.image.height:null,me=f[b.type];b.precision!==null&&(u=n.getMaxPrecision(b.precision),u!==b.precision&&ue("WebGLProgram.getParameters:",b.precision,"not supported, using",u,"instead."));let ye=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,Ce=ye!==void 0?ye.length:0,et=0;U.morphAttributes.position!==void 0&&(et=1),U.morphAttributes.normal!==void 0&&(et=2),U.morphAttributes.color!==void 0&&(et=3);let at,Ye,$,_e;if(me){let Ke=ri[me];at=Ke.vertexShader,Ye=Ke.fragmentShader}else at=b.vertexShader,Ye=b.fragmentShader,o.update(b),$=o.getVertexShaderID(b),_e=o.getFragmentShaderID(b);let oe=i.getRenderTarget(),Le=i.state.buffers.depth.getReversed(),He=D.isInstancedMesh===!0,Be=D.isBatchedMesh===!0,ot=!!b.map,Ge=!!b.matcap,K=!!Q,se=!!b.aoMap,j=!!b.lightMap,ve=!!b.bumpMap,ge=!!b.normalMap,We=!!b.displacementMap,L=!!b.emissiveMap,Ze=!!b.metalnessMap,Ie=!!b.roughnessMap,Xe=b.anisotropy>0,re=b.clearcoat>0,dt=b.dispersion>0,A=b.iridescence>0,M=b.sheen>0,k=b.transmission>0,Y=Xe&&!!b.anisotropyMap,ee=re&&!!b.clearcoatMap,ae=re&&!!b.clearcoatNormalMap,he=re&&!!b.clearcoatRoughnessMap,X=A&&!!b.iridescenceMap,Z=A&&!!b.iridescenceThicknessMap,we=M&&!!b.sheenColorMap,Ee=M&&!!b.sheenRoughnessMap,de=!!b.specularMap,le=!!b.specularColorMap,$e=!!b.specularIntensityMap,tt=k&&!!b.transmissionMap,ct=k&&!!b.thicknessMap,N=!!b.gradientMap,ce=!!b.alphaMap,q=b.alphaTest>0,Se=!!b.alphaHash,fe=!!b.extensions,te=zn;b.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(te=i.toneMapping);let De={shaderID:me,shaderType:b.type,shaderName:b.name,vertexShader:at,fragmentShader:Ye,defines:b.defines,customVertexShaderID:$,customFragmentShaderID:_e,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:u,batching:Be,batchingColor:Be&&D._colorsTexture!==null,instancing:He,instancingColor:He&&D.instanceColor!==null,instancingMorph:He&&D.morphTexture!==null,outputColorSpace:oe===null?i.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:st.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:ot,matcap:Ge,envMap:K,envMapMode:K&&Q.mapping,envMapCubeUVHeight:ne,aoMap:se,lightMap:j,bumpMap:ve,normalMap:ge,displacementMap:We,emissiveMap:L,normalMapObjectSpace:ge&&b.normalMapType===Of,normalMapTangentSpace:ge&&b.normalMapType===_i,packedNormalMap:ge&&b.normalMapType===_i&&vM(b.normalMap.format),metalnessMap:Ze,roughnessMap:Ie,anisotropy:Xe,anisotropyMap:Y,clearcoat:re,clearcoatMap:ee,clearcoatNormalMap:ae,clearcoatRoughnessMap:he,dispersion:dt,iridescence:A,iridescenceMap:X,iridescenceThicknessMap:Z,sheen:M,sheenColorMap:we,sheenRoughnessMap:Ee,specularMap:de,specularColorMap:le,specularIntensityMap:$e,transmission:k,transmissionMap:tt,thicknessMap:ct,gradientMap:N,opaque:b.transparent===!1&&b.blending===rs&&b.alphaToCoverage===!1,alphaMap:ce,alphaTest:q,alphaHash:Se,combine:b.combine,mapUv:ot&&p(b.map.channel),aoMapUv:se&&p(b.aoMap.channel),lightMapUv:j&&p(b.lightMap.channel),bumpMapUv:ve&&p(b.bumpMap.channel),normalMapUv:ge&&p(b.normalMap.channel),displacementMapUv:We&&p(b.displacementMap.channel),emissiveMapUv:L&&p(b.emissiveMap.channel),metalnessMapUv:Ze&&p(b.metalnessMap.channel),roughnessMapUv:Ie&&p(b.roughnessMap.channel),anisotropyMapUv:Y&&p(b.anisotropyMap.channel),clearcoatMapUv:ee&&p(b.clearcoatMap.channel),clearcoatNormalMapUv:ae&&p(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:he&&p(b.clearcoatRoughnessMap.channel),iridescenceMapUv:X&&p(b.iridescenceMap.channel),iridescenceThicknessMapUv:Z&&p(b.iridescenceThicknessMap.channel),sheenColorMapUv:we&&p(b.sheenColorMap.channel),sheenRoughnessMapUv:Ee&&p(b.sheenRoughnessMap.channel),specularMapUv:de&&p(b.specularMap.channel),specularColorMapUv:le&&p(b.specularColorMap.channel),specularIntensityMapUv:$e&&p(b.specularIntensityMap.channel),transmissionMapUv:tt&&p(b.transmissionMap.channel),thicknessMapUv:ct&&p(b.thicknessMap.channel),alphaMapUv:ce&&p(b.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(ge||Xe),vertexNormals:!!U.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!U.attributes.uv&&(ot||ce),fog:!!G,useFog:b.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||U.attributes.normal===void 0&&ge===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Le,skinning:D.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:Ce,morphTextureStride:et,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:O.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:te,decodeVideoTexture:ot&&b.map.isVideoTexture===!0&&st.getTransfer(b.map.colorSpace)===ut,decodeVideoTextureEmissive:L&&b.emissiveMap.isVideoTexture===!0&&st.getTransfer(b.emissiveMap.colorSpace)===ut,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===tn,flipSided:b.side===jt,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:fe&&b.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(fe&&b.extensions.multiDraw===!0||Be)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return De.vertexUv1s=l.has(1),De.vertexUv2s=l.has(2),De.vertexUv3s=l.has(3),l.clear(),De}function m(b){let E=[];if(b.shaderID?E.push(b.shaderID):(E.push(b.customVertexShaderID),E.push(b.customFragmentShaderID)),b.defines!==void 0)for(let P in b.defines)E.push(P),E.push(b.defines[P]);return b.isRawShaderMaterial===!1&&(g(E,b),y(E,b),E.push(i.outputColorSpace)),E.push(b.customProgramCacheKey),E.join()}function g(b,E){b.push(E.precision),b.push(E.outputColorSpace),b.push(E.envMapMode),b.push(E.envMapCubeUVHeight),b.push(E.mapUv),b.push(E.alphaMapUv),b.push(E.lightMapUv),b.push(E.aoMapUv),b.push(E.bumpMapUv),b.push(E.normalMapUv),b.push(E.displacementMapUv),b.push(E.emissiveMapUv),b.push(E.metalnessMapUv),b.push(E.roughnessMapUv),b.push(E.anisotropyMapUv),b.push(E.clearcoatMapUv),b.push(E.clearcoatNormalMapUv),b.push(E.clearcoatRoughnessMapUv),b.push(E.iridescenceMapUv),b.push(E.iridescenceThicknessMapUv),b.push(E.sheenColorMapUv),b.push(E.sheenRoughnessMapUv),b.push(E.specularMapUv),b.push(E.specularColorMapUv),b.push(E.specularIntensityMapUv),b.push(E.transmissionMapUv),b.push(E.thicknessMapUv),b.push(E.combine),b.push(E.fogExp2),b.push(E.sizeAttenuation),b.push(E.morphTargetsCount),b.push(E.morphAttributeCount),b.push(E.numDirLights),b.push(E.numPointLights),b.push(E.numSpotLights),b.push(E.numSpotLightMaps),b.push(E.numHemiLights),b.push(E.numRectAreaLights),b.push(E.numDirLightShadows),b.push(E.numPointLightShadows),b.push(E.numSpotLightShadows),b.push(E.numSpotLightShadowsWithMaps),b.push(E.numLightProbes),b.push(E.shadowMapType),b.push(E.toneMapping),b.push(E.numClippingPlanes),b.push(E.numClipIntersection),b.push(E.depthPacking)}function y(b,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),b.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),b.push(a.mask)}function _(b){let E=f[b.type],P;if(E){let R=ri[E];P=oc.clone(R.uniforms)}else P=b.uniforms;return P}function v(b,E){let P=h.get(E);return P!==void 0?++P.usedTimes:(P=new _M(i,E,b,s),c.push(P),h.set(E,P)),P}function S(b){if(--b.usedTimes===0){let E=c.indexOf(b);c[E]=c[c.length-1],c.pop(),h.delete(b.cacheKey),b.destroy()}}function w(b){o.remove(b)}function C(){o.dispose()}return{getParameters:x,getProgramCacheKey:m,getUniforms:_,acquireProgram:v,releaseProgram:S,releaseShaderCache:w,programs:c,dispose:C}}function wM(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function SM(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function gg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function xg(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,p,x,m,g){let y=i[e];return y===void 0?(y={id:u.id,object:u,geometry:f,material:p,materialVariant:a(u),groupOrder:x,renderOrder:u.renderOrder,z:m,group:g},i[e]=y):(y.id=u.id,y.object=u,y.geometry=f,y.material=p,y.materialVariant=a(u),y.groupOrder=x,y.renderOrder=u.renderOrder,y.z=m,y.group=g),e++,y}function l(u,f,p,x,m,g){let y=o(u,f,p,x,m,g);p.transmission>0?n.push(y):p.transparent===!0?s.push(y):t.push(y)}function c(u,f,p,x,m,g){let y=o(u,f,p,x,m,g);p.transmission>0?n.unshift(y):p.transparent===!0?s.unshift(y):t.unshift(y)}function h(u,f){t.length>1&&t.sort(u||SM),n.length>1&&n.sort(f||gg),s.length>1&&s.sort(f||gg)}function d(){for(let u=e,f=i.length;u<f;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function TM(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new xg,i.set(n,[a])):s>=r.length?(a=new xg,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function EM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new ie};break;case"SpotLight":t={position:new I,direction:new I,color:new ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new ie,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new ie,groundColor:new ie};break;case"RectAreaLight":t={color:new ie,position:new I,halfWidth:new I,halfHeight:new I};break}return i[e.id]=t,t}}}function AM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new J};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new J};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new J,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var CM=0;function RM(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function IM(i){let e=new EM,t=AM(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new I);let s=new I,r=new Oe,a=new Oe;function o(c){let h=0,d=0,u=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let f=0,p=0,x=0,m=0,g=0,y=0,_=0,v=0,S=0,w=0,C=0;c.sort(RM);for(let E=0,P=c.length;E<P;E++){let R=c[E],D=R.color,O=R.intensity,G=R.distance,U=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===Gi?U=R.shadow.map.texture:U=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)h+=D.r*O,d+=D.g*O,u+=D.b*O;else if(R.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(R.sh.coefficients[B],O);C++}else if(R.isDirectionalLight){let B=e.get(R);if(B.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let z=R.shadow,Q=t.get(R);Q.shadowIntensity=z.intensity,Q.shadowBias=z.bias,Q.shadowNormalBias=z.normalBias,Q.shadowRadius=z.radius,Q.shadowMapSize=z.mapSize,n.directionalShadow[f]=Q,n.directionalShadowMap[f]=U,n.directionalShadowMatrix[f]=R.shadow.matrix,y++}n.directional[f]=B,f++}else if(R.isSpotLight){let B=e.get(R);B.position.setFromMatrixPosition(R.matrixWorld),B.color.copy(D).multiplyScalar(O),B.distance=G,B.coneCos=Math.cos(R.angle),B.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),B.decay=R.decay,n.spot[x]=B;let z=R.shadow;if(R.map&&(n.spotLightMap[S]=R.map,S++,z.updateMatrices(R),R.castShadow&&w++),n.spotLightMatrix[x]=z.matrix,R.castShadow){let Q=t.get(R);Q.shadowIntensity=z.intensity,Q.shadowBias=z.bias,Q.shadowNormalBias=z.normalBias,Q.shadowRadius=z.radius,Q.shadowMapSize=z.mapSize,n.spotShadow[x]=Q,n.spotShadowMap[x]=U,v++}x++}else if(R.isRectAreaLight){let B=e.get(R);B.color.copy(D).multiplyScalar(O),B.halfWidth.set(R.width*.5,0,0),B.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=B,m++}else if(R.isPointLight){let B=e.get(R);if(B.color.copy(R.color).multiplyScalar(R.intensity),B.distance=R.distance,B.decay=R.decay,R.castShadow){let z=R.shadow,Q=t.get(R);Q.shadowIntensity=z.intensity,Q.shadowBias=z.bias,Q.shadowNormalBias=z.normalBias,Q.shadowRadius=z.radius,Q.shadowMapSize=z.mapSize,Q.shadowCameraNear=z.camera.near,Q.shadowCameraFar=z.camera.far,n.pointShadow[p]=Q,n.pointShadowMap[p]=U,n.pointShadowMatrix[p]=R.shadow.matrix,_++}n.point[p]=B,p++}else if(R.isHemisphereLight){let B=e.get(R);B.skyColor.copy(R.color).multiplyScalar(O),B.groundColor.copy(R.groundColor).multiplyScalar(O),n.hemi[g]=B,g++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=xe.LTC_FLOAT_1,n.rectAreaLTC2=xe.LTC_FLOAT_2):(n.rectAreaLTC1=xe.LTC_HALF_1,n.rectAreaLTC2=xe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let b=n.hash;(b.directionalLength!==f||b.pointLength!==p||b.spotLength!==x||b.rectAreaLength!==m||b.hemiLength!==g||b.numDirectionalShadows!==y||b.numPointShadows!==_||b.numSpotShadows!==v||b.numSpotMaps!==S||b.numLightProbes!==C)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=m,n.point.length=p,n.hemi.length=g,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=v+S-w,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=C,b.directionalLength=f,b.pointLength=p,b.spotLength=x,b.rectAreaLength=m,b.hemiLength=g,b.numDirectionalShadows=y,b.numPointShadows=_,b.numSpotShadows=v,b.numSpotMaps=S,b.numLightProbes=C,n.version=CM++)}function l(c,h){let d=0,u=0,f=0,p=0,x=0,m=h.matrixWorldInverse;for(let g=0,y=c.length;g<y;g++){let _=c[g];if(_.isDirectionalLight){let v=n.directional[d];v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),d++}else if(_.isSpotLight){let v=n.spot[f];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),f++}else if(_.isRectAreaLight){let v=n.rectArea[p];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),a.identity(),r.copy(_.matrixWorld),r.premultiply(m),a.extractRotation(r),v.halfWidth.set(_.width*.5,0,0),v.halfHeight.set(0,_.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),p++}else if(_.isPointLight){let v=n.point[u];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),u++}else if(_.isHemisphereLight){let v=n.hemi[x];v.direction.setFromMatrixPosition(_.matrixWorld),v.direction.transformDirection(m),x++}}}return{setup:o,setupView:l,state:n}}function yg(i){let e=new IM(i),t=[],n=[],s=[];function r(u){d.camera=u,t.length=0,n.length=0,s.length=0}function a(u){t.push(u)}function o(u){n.push(u)}function l(u){s.push(u)}function c(){e.setup(t)}function h(u){e.setupView(t,u)}let d={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:c,setupLightsView:h,pushLight:a,pushShadow:o,pushLightProbeGrid:l}}function PM(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new yg(i),e.set(s,[o])):r>=a.length?(o=new yg(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var LM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,DM=`uniform sampler2D shadow_pass;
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
}`,NM=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],UM=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],_g=new Oe,cc=new I,sp=new I;function FM(i,e,t){let n=new Fi,s=new J,r=new J,a=new pt,o=new pa,l=new ma,c={},h=t.maxTextureSize,d={[fi]:jt,[jt]:fi,[tn]:tn},u=new At({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new J},radius:{value:4}},vertexShader:LM,fragmentShader:DM}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let p=new Ne;p.setAttribute("position",new Je(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new rt(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=vs;let g=this.type;this.render=function(w,C,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===df&&(ue("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=vs);let E=i.getRenderTarget(),P=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),D=i.state;D.setBlending(ti),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let O=g!==this.type;O&&C.traverse(function(G){G.material&&(Array.isArray(G.material)?G.material.forEach(U=>U.needsUpdate=!0):G.material.needsUpdate=!0)});for(let G=0,U=w.length;G<U;G++){let B=w[G],z=B.shadow;if(z===void 0){ue("WebGLShadowMap:",B,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let Q=z.getFrameExtents();s.multiply(Q),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Q.x),s.x=r.x*Q.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Q.y),s.y=r.y*Q.y,z.mapSize.y=r.y));let ne=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=ne,z.map===null||O===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===or){if(B.isPointLight){ue("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new hn(s.x,s.y,{format:Gi,type:si,minFilter:xt,magFilter:xt,generateMipmaps:!1}),z.map.texture.name=B.name+".shadowMap",z.map.depthTexture=new pi(s.x,s.y,ln),z.map.depthTexture.name=B.name+".shadowMapDepth",z.map.depthTexture.format=Jn,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Lt,z.map.depthTexture.magFilter=Lt}else B.isPointLight?(z.map=new dc(s.x),z.map.depthTexture=new Po(s.x,Ln)):(z.map=new hn(s.x,s.y),z.map.depthTexture=new pi(s.x,s.y,Ln)),z.map.depthTexture.name=B.name+".shadowMap",z.map.depthTexture.format=Jn,this.type===vs?(z.map.depthTexture.compareFunction=ne?ac:rc,z.map.depthTexture.minFilter=xt,z.map.depthTexture.magFilter=xt):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Lt,z.map.depthTexture.magFilter=Lt);z.camera.updateProjectionMatrix()}let me=z.map.isWebGLCubeRenderTarget?6:1;for(let ye=0;ye<me;ye++){if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,ye),i.clear();else{ye===0&&(i.setRenderTarget(z.map),i.clear());let Ce=z.getViewport(ye);a.set(r.x*Ce.x,r.y*Ce.y,r.x*Ce.z,r.y*Ce.w),D.viewport(a)}if(B.isPointLight){let Ce=z.camera,et=z.matrix,at=B.distance||Ce.far;at!==Ce.far&&(Ce.far=at,Ce.updateProjectionMatrix()),cc.setFromMatrixPosition(B.matrixWorld),Ce.position.copy(cc),sp.copy(Ce.position),sp.add(NM[ye]),Ce.up.copy(UM[ye]),Ce.lookAt(sp),Ce.updateMatrixWorld(),et.makeTranslation(-cc.x,-cc.y,-cc.z),_g.multiplyMatrices(Ce.projectionMatrix,Ce.matrixWorldInverse),z._frustum.setFromProjectionMatrix(_g,Ce.coordinateSystem,Ce.reversedDepth)}else z.updateMatrices(B);n=z.getFrustum(),v(C,b,z.camera,B,this.type)}z.isPointLightShadow!==!0&&this.type===or&&y(z,b),z.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(E,P,R)};function y(w,C){let b=e.update(x);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new hn(s.x,s.y,{format:Gi,type:si})),u.uniforms.shadow_pass.value=w.map.depthTexture,u.uniforms.resolution.value=w.mapSize,u.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(C,null,b,u,x,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(C,null,b,f,x,null)}function _(w,C,b,E){let P=null,R=b.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(R!==void 0)P=R;else if(P=b.isPointLight===!0?l:o,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){let D=P.uuid,O=C.uuid,G=c[D];G===void 0&&(G={},c[D]=G);let U=G[O];U===void 0&&(U=P.clone(),G[O]=U,C.addEventListener("dispose",S)),P=U}if(P.visible=C.visible,P.wireframe=C.wireframe,E===or?P.side=C.shadowSide!==null?C.shadowSide:C.side:P.side=C.shadowSide!==null?C.shadowSide:d[C.side],P.alphaMap=C.alphaMap,P.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,P.map=C.map,P.clipShadows=C.clipShadows,P.clippingPlanes=C.clippingPlanes,P.clipIntersection=C.clipIntersection,P.displacementMap=C.displacementMap,P.displacementScale=C.displacementScale,P.displacementBias=C.displacementBias,P.wireframeLinewidth=C.wireframeLinewidth,P.linewidth=C.linewidth,b.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let D=i.properties.get(P);D.light=b}return P}function v(w,C,b,E,P){if(w.visible===!1)return;if(w.layers.test(C.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&P===or)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,w.matrixWorld);let O=e.update(w),G=w.material;if(Array.isArray(G)){let U=O.groups;for(let B=0,z=U.length;B<z;B++){let Q=U[B],ne=G[Q.materialIndex];if(ne&&ne.visible){let me=_(w,ne,E,P);w.onBeforeShadow(i,w,C,b,O,me,Q),i.renderBufferDirect(b,null,O,me,w,Q),w.onAfterShadow(i,w,C,b,O,me,Q)}}}else if(G.visible){let U=_(w,G,E,P);w.onBeforeShadow(i,w,C,b,O,U,null),i.renderBufferDirect(b,null,O,U,w,null),w.onAfterShadow(i,w,C,b,O,U,null)}}let D=w.children;for(let O=0,G=D.length;O<G;O++)v(D[O],C,b,E,P)}function S(w){w.target.removeEventListener("dispose",S);for(let b in c){let E=c[b],P=w.target.uuid;P in E&&(E[P].dispose(),delete E[P])}}}function kM(i,e){function t(){let N=!1,ce=new pt,q=null,Se=new pt(0,0,0,0);return{setMask:function(fe){q!==fe&&!N&&(i.colorMask(fe,fe,fe,fe),q=fe)},setLocked:function(fe){N=fe},setClear:function(fe,te,De,Ke,Ft){Ft===!0&&(fe*=Ke,te*=Ke,De*=Ke),ce.set(fe,te,De,Ke),Se.equals(ce)===!1&&(i.clearColor(fe,te,De,Ke),Se.copy(ce))},reset:function(){N=!1,q=null,Se.set(-1,0,0,0)}}}function n(){let N=!1,ce=!1,q=null,Se=null,fe=null;return{setReversed:function(te){if(ce!==te){let De=e.get("EXT_clip_control");te?De.clipControlEXT(De.LOWER_LEFT_EXT,De.ZERO_TO_ONE_EXT):De.clipControlEXT(De.LOWER_LEFT_EXT,De.NEGATIVE_ONE_TO_ONE_EXT),ce=te;let Ke=fe;fe=null,this.setClear(Ke)}},getReversed:function(){return ce},setTest:function(te){te?oe(i.DEPTH_TEST):Le(i.DEPTH_TEST)},setMask:function(te){q!==te&&!N&&(i.depthMask(te),q=te)},setFunc:function(te){if(ce&&(te=H0[te]),Se!==te){switch(te){case uo:i.depthFunc(i.NEVER);break;case fo:i.depthFunc(i.ALWAYS);break;case po:i.depthFunc(i.LESS);break;case as:i.depthFunc(i.LEQUAL);break;case mo:i.depthFunc(i.EQUAL);break;case go:i.depthFunc(i.GEQUAL);break;case xo:i.depthFunc(i.GREATER);break;case yo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Se=te}},setLocked:function(te){N=te},setClear:function(te){fe!==te&&(fe=te,ce&&(te=1-te),i.clearDepth(te))},reset:function(){N=!1,q=null,Se=null,fe=null,ce=!1}}}function s(){let N=!1,ce=null,q=null,Se=null,fe=null,te=null,De=null,Ke=null,Ft=null;return{setTest:function(mt){N||(mt?oe(i.STENCIL_TEST):Le(i.STENCIL_TEST))},setMask:function(mt){ce!==mt&&!N&&(i.stencilMask(mt),ce=mt)},setFunc:function(mt,Si,oi){(q!==mt||Se!==Si||fe!==oi)&&(i.stencilFunc(mt,Si,oi),q=mt,Se=Si,fe=oi)},setOp:function(mt,Si,oi){(te!==mt||De!==Si||Ke!==oi)&&(i.stencilOp(mt,Si,oi),te=mt,De=Si,Ke=oi)},setLocked:function(mt){N=mt},setClear:function(mt){Ft!==mt&&(i.clearStencil(mt),Ft=mt)},reset:function(){N=!1,ce=null,q=null,Se=null,fe=null,te=null,De=null,Ke=null,Ft=null}}}let r=new t,a=new n,o=new s,l=new WeakMap,c=new WeakMap,h={},d={},u={},f=new WeakMap,p=[],x=null,m=!1,g=null,y=null,_=null,v=null,S=null,w=null,C=null,b=new ie(0,0,0),E=0,P=!1,R=null,D=null,O=null,G=null,U=null,B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,Q=0,ne=i.getParameter(i.VERSION);ne.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(ne)[1]),z=Q>=1):ne.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(ne)[1]),z=Q>=2);let me=null,ye={},Ce=i.getParameter(i.SCISSOR_BOX),et=i.getParameter(i.VIEWPORT),at=new pt().fromArray(Ce),Ye=new pt().fromArray(et);function $(N,ce,q,Se){let fe=new Uint8Array(4),te=i.createTexture();i.bindTexture(N,te),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let De=0;De<q;De++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(ce,0,i.RGBA,1,1,Se,0,i.RGBA,i.UNSIGNED_BYTE,fe):i.texImage2D(ce+De,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,fe);return te}let _e={};_e[i.TEXTURE_2D]=$(i.TEXTURE_2D,i.TEXTURE_2D,1),_e[i.TEXTURE_CUBE_MAP]=$(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),_e[i.TEXTURE_2D_ARRAY]=$(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),_e[i.TEXTURE_3D]=$(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),oe(i.DEPTH_TEST),a.setFunc(as),ve(!1),ge(Eu),oe(i.CULL_FACE),se(ti);function oe(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function Le(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function He(N,ce){return u[N]!==ce?(i.bindFramebuffer(N,ce),u[N]=ce,N===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ce),N===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ce),!0):!1}function Be(N,ce){let q=p,Se=!1;if(N){q=f.get(ce),q===void 0&&(q=[],f.set(ce,q));let fe=N.textures;if(q.length!==fe.length||q[0]!==i.COLOR_ATTACHMENT0){for(let te=0,De=fe.length;te<De;te++)q[te]=i.COLOR_ATTACHMENT0+te;q.length=fe.length,Se=!0}}else q[0]!==i.BACK&&(q[0]=i.BACK,Se=!0);Se&&i.drawBuffers(q)}function ot(N){return x!==N?(i.useProgram(N),x=N,!0):!1}let Ge={[Di]:i.FUNC_ADD,[pf]:i.FUNC_SUBTRACT,[mf]:i.FUNC_REVERSE_SUBTRACT};Ge[gf]=i.MIN,Ge[xf]=i.MAX;let K={[yf]:i.ZERO,[_f]:i.ONE,[bf]:i.SRC_COLOR,[co]:i.SRC_ALPHA,[Ef]:i.SRC_ALPHA_SATURATE,[Sf]:i.DST_COLOR,[Mf]:i.DST_ALPHA,[vf]:i.ONE_MINUS_SRC_COLOR,[ho]:i.ONE_MINUS_SRC_ALPHA,[Tf]:i.ONE_MINUS_DST_COLOR,[wf]:i.ONE_MINUS_DST_ALPHA,[Af]:i.CONSTANT_COLOR,[Cf]:i.ONE_MINUS_CONSTANT_COLOR,[Rf]:i.CONSTANT_ALPHA,[If]:i.ONE_MINUS_CONSTANT_ALPHA};function se(N,ce,q,Se,fe,te,De,Ke,Ft,mt){if(N===ti){m===!0&&(Le(i.BLEND),m=!1);return}if(m===!1&&(oe(i.BLEND),m=!0),N!==ff){if(N!==g||mt!==P){if((y!==Di||S!==Di)&&(i.blendEquation(i.FUNC_ADD),y=Di,S=Di),mt)switch(N){case rs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case lr:i.blendFunc(i.ONE,i.ONE);break;case Au:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Cu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Re("WebGLState: Invalid blending: ",N);break}else switch(N){case rs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case lr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Au:Re("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Cu:Re("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Re("WebGLState: Invalid blending: ",N);break}_=null,v=null,w=null,C=null,b.set(0,0,0),E=0,g=N,P=mt}return}fe=fe||ce,te=te||q,De=De||Se,(ce!==y||fe!==S)&&(i.blendEquationSeparate(Ge[ce],Ge[fe]),y=ce,S=fe),(q!==_||Se!==v||te!==w||De!==C)&&(i.blendFuncSeparate(K[q],K[Se],K[te],K[De]),_=q,v=Se,w=te,C=De),(Ke.equals(b)===!1||Ft!==E)&&(i.blendColor(Ke.r,Ke.g,Ke.b,Ft),b.copy(Ke),E=Ft),g=N,P=!1}function j(N,ce){N.side===tn?Le(i.CULL_FACE):oe(i.CULL_FACE);let q=N.side===jt;ce&&(q=!q),ve(q),N.blending===rs&&N.transparent===!1?se(ti):se(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let Se=N.stencilWrite;o.setTest(Se),Se&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),L(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?oe(i.SAMPLE_ALPHA_TO_COVERAGE):Le(i.SAMPLE_ALPHA_TO_COVERAGE)}function ve(N){R!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),R=N)}function ge(N){N!==hf?(oe(i.CULL_FACE),N!==D&&(N===Eu?i.cullFace(i.BACK):N===uf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Le(i.CULL_FACE),D=N}function We(N){N!==O&&(z&&i.lineWidth(N),O=N)}function L(N,ce,q){N?(oe(i.POLYGON_OFFSET_FILL),(G!==ce||U!==q)&&(G=ce,U=q,a.getReversed()&&(ce=-ce),i.polygonOffset(ce,q))):Le(i.POLYGON_OFFSET_FILL)}function Ze(N){N?oe(i.SCISSOR_TEST):Le(i.SCISSOR_TEST)}function Ie(N){N===void 0&&(N=i.TEXTURE0+B-1),me!==N&&(i.activeTexture(N),me=N)}function Xe(N,ce,q){q===void 0&&(me===null?q=i.TEXTURE0+B-1:q=me);let Se=ye[q];Se===void 0&&(Se={type:void 0,texture:void 0},ye[q]=Se),(Se.type!==N||Se.texture!==ce)&&(me!==q&&(i.activeTexture(q),me=q),i.bindTexture(N,ce||_e[N]),Se.type=N,Se.texture=ce)}function re(){let N=ye[me];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function dt(){try{i.compressedTexImage2D(...arguments)}catch(N){Re("WebGLState:",N)}}function A(){try{i.compressedTexImage3D(...arguments)}catch(N){Re("WebGLState:",N)}}function M(){try{i.texSubImage2D(...arguments)}catch(N){Re("WebGLState:",N)}}function k(){try{i.texSubImage3D(...arguments)}catch(N){Re("WebGLState:",N)}}function Y(){try{i.compressedTexSubImage2D(...arguments)}catch(N){Re("WebGLState:",N)}}function ee(){try{i.compressedTexSubImage3D(...arguments)}catch(N){Re("WebGLState:",N)}}function ae(){try{i.texStorage2D(...arguments)}catch(N){Re("WebGLState:",N)}}function he(){try{i.texStorage3D(...arguments)}catch(N){Re("WebGLState:",N)}}function X(){try{i.texImage2D(...arguments)}catch(N){Re("WebGLState:",N)}}function Z(){try{i.texImage3D(...arguments)}catch(N){Re("WebGLState:",N)}}function we(N){return d[N]!==void 0?d[N]:i.getParameter(N)}function Ee(N,ce){d[N]!==ce&&(i.pixelStorei(N,ce),d[N]=ce)}function de(N){at.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),at.copy(N))}function le(N){Ye.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),Ye.copy(N))}function $e(N,ce){let q=c.get(ce);q===void 0&&(q=new WeakMap,c.set(ce,q));let Se=q.get(N);Se===void 0&&(Se=i.getUniformBlockIndex(ce,N.name),q.set(N,Se))}function tt(N,ce){let Se=c.get(ce).get(N);l.get(ce)!==Se&&(i.uniformBlockBinding(ce,Se,N.__bindingPointIndex),l.set(ce,Se))}function ct(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},me=null,ye={},u={},f=new WeakMap,p=[],x=null,m=!1,g=null,y=null,_=null,v=null,S=null,w=null,C=null,b=new ie(0,0,0),E=0,P=!1,R=null,D=null,O=null,G=null,U=null,at.set(0,0,i.canvas.width,i.canvas.height),Ye.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:oe,disable:Le,bindFramebuffer:He,drawBuffers:Be,useProgram:ot,setBlending:se,setMaterial:j,setFlipSided:ve,setCullFace:ge,setLineWidth:We,setPolygonOffset:L,setScissorTest:Ze,activeTexture:Ie,bindTexture:Xe,unbindTexture:re,compressedTexImage2D:dt,compressedTexImage3D:A,texImage2D:X,texImage3D:Z,pixelStorei:Ee,getParameter:we,updateUBOMapping:$e,uniformBlockBinding:tt,texStorage2D:ae,texStorage3D:he,texSubImage2D:M,texSubImage3D:k,compressedTexSubImage2D:Y,compressedTexSubImage3D:ee,scissor:de,viewport:le,reset:ct}}function OM(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new J,h=new WeakMap,d=new Set,u,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(A,M){return p?new OffscreenCanvas(A,M):Jr("canvas")}function m(A,M,k){let Y=1,ee=dt(A);if((ee.width>k||ee.height>k)&&(Y=k/Math.max(ee.width,ee.height)),Y<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let ae=Math.floor(Y*ee.width),he=Math.floor(Y*ee.height);u===void 0&&(u=x(ae,he));let X=M?x(ae,he):u;return X.width=ae,X.height=he,X.getContext("2d").drawImage(A,0,0,ae,he),ue("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+ae+"x"+he+")."),X}else return"data"in A&&ue("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),A;return A}function g(A){return A.generateMipmaps}function y(A){i.generateMipmap(A)}function _(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(A,M,k,Y,ee,ae=!1){if(A!==null){if(i[A]!==void 0)return i[A];ue("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let he;Y&&(he=e.get("EXT_texture_norm16"),he||ue("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let X=M;if(M===i.RED&&(k===i.FLOAT&&(X=i.R32F),k===i.HALF_FLOAT&&(X=i.R16F),k===i.UNSIGNED_BYTE&&(X=i.R8),k===i.UNSIGNED_SHORT&&he&&(X=he.R16_EXT),k===i.SHORT&&he&&(X=he.R16_SNORM_EXT)),M===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(X=i.R8UI),k===i.UNSIGNED_SHORT&&(X=i.R16UI),k===i.UNSIGNED_INT&&(X=i.R32UI),k===i.BYTE&&(X=i.R8I),k===i.SHORT&&(X=i.R16I),k===i.INT&&(X=i.R32I)),M===i.RG&&(k===i.FLOAT&&(X=i.RG32F),k===i.HALF_FLOAT&&(X=i.RG16F),k===i.UNSIGNED_BYTE&&(X=i.RG8),k===i.UNSIGNED_SHORT&&he&&(X=he.RG16_EXT),k===i.SHORT&&he&&(X=he.RG16_SNORM_EXT)),M===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(X=i.RG8UI),k===i.UNSIGNED_SHORT&&(X=i.RG16UI),k===i.UNSIGNED_INT&&(X=i.RG32UI),k===i.BYTE&&(X=i.RG8I),k===i.SHORT&&(X=i.RG16I),k===i.INT&&(X=i.RG32I)),M===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(X=i.RGB8UI),k===i.UNSIGNED_SHORT&&(X=i.RGB16UI),k===i.UNSIGNED_INT&&(X=i.RGB32UI),k===i.BYTE&&(X=i.RGB8I),k===i.SHORT&&(X=i.RGB16I),k===i.INT&&(X=i.RGB32I)),M===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(X=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(X=i.RGBA16UI),k===i.UNSIGNED_INT&&(X=i.RGBA32UI),k===i.BYTE&&(X=i.RGBA8I),k===i.SHORT&&(X=i.RGBA16I),k===i.INT&&(X=i.RGBA32I)),M===i.RGB&&(k===i.UNSIGNED_SHORT&&he&&(X=he.RGB16_EXT),k===i.SHORT&&he&&(X=he.RGB16_SNORM_EXT),k===i.UNSIGNED_INT_5_9_9_9_REV&&(X=i.RGB9_E5),k===i.UNSIGNED_INT_10F_11F_11F_REV&&(X=i.R11F_G11F_B10F)),M===i.RGBA){let Z=ae?Zr:st.getTransfer(ee);k===i.FLOAT&&(X=i.RGBA32F),k===i.HALF_FLOAT&&(X=i.RGBA16F),k===i.UNSIGNED_BYTE&&(X=Z===ut?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT&&he&&(X=he.RGBA16_EXT),k===i.SHORT&&he&&(X=he.RGBA16_SNORM_EXT),k===i.UNSIGNED_SHORT_4_4_4_4&&(X=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(X=i.RGB5_A1)}return(X===i.R16F||X===i.R32F||X===i.RG16F||X===i.RG32F||X===i.RGBA16F||X===i.RGBA32F)&&e.get("EXT_color_buffer_float"),X}function S(A,M){let k;return A?M===null||M===Ln||M===dr?k=i.DEPTH24_STENCIL8:M===ln?k=i.DEPTH32F_STENCIL8:M===ur&&(k=i.DEPTH24_STENCIL8,ue("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Ln||M===dr?k=i.DEPTH_COMPONENT24:M===ln?k=i.DEPTH_COMPONENT32F:M===ur&&(k=i.DEPTH_COMPONENT16),k}function w(A,M){return g(A)===!0||A.isFramebufferTexture&&A.minFilter!==Lt&&A.minFilter!==xt?Math.log2(Math.max(M.width,M.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?M.mipmaps.length:1}function C(A){let M=A.target;M.removeEventListener("dispose",C),E(M),M.isVideoTexture&&h.delete(M),M.isHTMLTexture&&d.delete(M)}function b(A){let M=A.target;M.removeEventListener("dispose",b),R(M)}function E(A){let M=n.get(A);if(M.__webglInit===void 0)return;let k=A.source,Y=f.get(k);if(Y){let ee=Y[M.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&P(A),Object.keys(Y).length===0&&f.delete(k)}n.remove(A)}function P(A){let M=n.get(A);i.deleteTexture(M.__webglTexture);let k=A.source,Y=f.get(k);delete Y[M.__cacheKey],a.memory.textures--}function R(A){let M=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(M.__webglFramebuffer[Y]))for(let ee=0;ee<M.__webglFramebuffer[Y].length;ee++)i.deleteFramebuffer(M.__webglFramebuffer[Y][ee]);else i.deleteFramebuffer(M.__webglFramebuffer[Y]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[Y])}else{if(Array.isArray(M.__webglFramebuffer))for(let Y=0;Y<M.__webglFramebuffer.length;Y++)i.deleteFramebuffer(M.__webglFramebuffer[Y]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let Y=0;Y<M.__webglColorRenderbuffer.length;Y++)M.__webglColorRenderbuffer[Y]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[Y]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let k=A.textures;for(let Y=0,ee=k.length;Y<ee;Y++){let ae=n.get(k[Y]);ae.__webglTexture&&(i.deleteTexture(ae.__webglTexture),a.memory.textures--),n.remove(k[Y])}n.remove(A)}let D=0;function O(){D=0}function G(){return D}function U(A){D=A}function B(){let A=D;return A>=s.maxTextures&&ue("WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),D+=1,A}function z(A){let M=[];return M.push(A.wrapS),M.push(A.wrapT),M.push(A.wrapR||0),M.push(A.magFilter),M.push(A.minFilter),M.push(A.anisotropy),M.push(A.internalFormat),M.push(A.format),M.push(A.type),M.push(A.generateMipmaps),M.push(A.premultiplyAlpha),M.push(A.flipY),M.push(A.unpackAlignment),M.push(A.colorSpace),M.join()}function Q(A,M){let k=n.get(A);if(A.isVideoTexture&&Xe(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&k.__version!==A.version){let Y=A.image;if(Y===null)ue("WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)ue("WebGLRenderer: Texture marked for update but image is incomplete");else{Le(k,A,M);return}}else A.isExternalTexture&&(k.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+M)}function ne(A,M){let k=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){Le(k,A,M);return}else A.isExternalTexture&&(k.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+M)}function me(A,M){let k=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){Le(k,A,M);return}t.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+M)}function ye(A,M){let k=n.get(A);if(A.isCubeDepthTexture!==!0&&A.version>0&&k.__version!==A.version){He(k,A,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+M)}let Ce={[Gr]:i.REPEAT,[xn]:i.CLAMP_TO_EDGE,[Wr]:i.MIRRORED_REPEAT},et={[Lt]:i.NEAREST,[Uu]:i.NEAREST_MIPMAP_NEAREST,[hr]:i.NEAREST_MIPMAP_LINEAR,[xt]:i.LINEAR,[Aa]:i.LINEAR_MIPMAP_NEAREST,[ii]:i.LINEAR_MIPMAP_LINEAR},at={[Bf]:i.NEVER,[Wf]:i.ALWAYS,[zf]:i.LESS,[rc]:i.LEQUAL,[Vf]:i.EQUAL,[ac]:i.GEQUAL,[Hf]:i.GREATER,[Gf]:i.NOTEQUAL};function Ye(A,M){if(M.type===ln&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===xt||M.magFilter===Aa||M.magFilter===hr||M.magFilter===ii||M.minFilter===xt||M.minFilter===Aa||M.minFilter===hr||M.minFilter===ii)&&ue("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,Ce[M.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,Ce[M.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,Ce[M.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,et[M.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,et[M.minFilter]),M.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,at[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Lt||M.minFilter!==hr&&M.minFilter!==ii||M.type===ln&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let k=e.get("EXT_texture_filter_anisotropic");i.texParameterf(A,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function $(A,M){let k=!1;A.__webglInit===void 0&&(A.__webglInit=!0,M.addEventListener("dispose",C));let Y=M.source,ee=f.get(Y);ee===void 0&&(ee={},f.set(Y,ee));let ae=z(M);if(ae!==A.__cacheKey){ee[ae]===void 0&&(ee[ae]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,k=!0),ee[ae].usedTimes++;let he=ee[A.__cacheKey];he!==void 0&&(ee[A.__cacheKey].usedTimes--,he.usedTimes===0&&P(M)),A.__cacheKey=ae,A.__webglTexture=ee[ae].texture}return k}function _e(A,M,k){return Math.floor(Math.floor(A/k)/M)}function oe(A,M,k,Y){let ae=A.updateRanges;if(ae.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,k,Y,M.data);else{ae.sort((Ee,de)=>Ee.start-de.start);let he=0;for(let Ee=1;Ee<ae.length;Ee++){let de=ae[he],le=ae[Ee],$e=de.start+de.count,tt=_e(le.start,M.width,4),ct=_e(de.start,M.width,4);le.start<=$e+1&&tt===ct&&_e(le.start+le.count-1,M.width,4)===tt?de.count=Math.max(de.count,le.start+le.count-de.start):(++he,ae[he]=le)}ae.length=he+1;let X=t.getParameter(i.UNPACK_ROW_LENGTH),Z=t.getParameter(i.UNPACK_SKIP_PIXELS),we=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let Ee=0,de=ae.length;Ee<de;Ee++){let le=ae[Ee],$e=Math.floor(le.start/4),tt=Math.ceil(le.count/4),ct=$e%M.width,N=Math.floor($e/M.width),ce=tt,q=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ct),t.pixelStorei(i.UNPACK_SKIP_ROWS,N),t.texSubImage2D(i.TEXTURE_2D,0,ct,N,ce,q,k,Y,M.data)}A.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,X),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Z),t.pixelStorei(i.UNPACK_SKIP_ROWS,we)}}function Le(A,M,k){let Y=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(Y=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(Y=i.TEXTURE_3D);let ee=$(A,M),ae=M.source;t.bindTexture(Y,A.__webglTexture,i.TEXTURE0+k);let he=n.get(ae);if(ae.version!==he.__version||ee===!0){if(t.activeTexture(i.TEXTURE0+k),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let q=st.getPrimaries(st.workingColorSpace),Se=M.colorSpace===bi?null:st.getPrimaries(M.colorSpace),fe=M.colorSpace===bi||q===Se?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,fe)}t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment);let Z=m(M.image,!1,s.maxTextureSize);Z=re(M,Z);let we=r.convert(M.format,M.colorSpace),Ee=r.convert(M.type),de=v(M.internalFormat,we,Ee,M.normalized,M.colorSpace,M.isVideoTexture);Ye(Y,M);let le,$e=M.mipmaps,tt=M.isVideoTexture!==!0,ct=he.__version===void 0||ee===!0,N=ae.dataReady,ce=w(M,Z);if(M.isDepthTexture)de=S(M.format===Hi,M.type),ct&&(tt?t.texStorage2D(i.TEXTURE_2D,1,de,Z.width,Z.height):t.texImage2D(i.TEXTURE_2D,0,de,Z.width,Z.height,0,we,Ee,null));else if(M.isDataTexture)if($e.length>0){tt&&ct&&t.texStorage2D(i.TEXTURE_2D,ce,de,$e[0].width,$e[0].height);for(let q=0,Se=$e.length;q<Se;q++)le=$e[q],tt?N&&t.texSubImage2D(i.TEXTURE_2D,q,0,0,le.width,le.height,we,Ee,le.data):t.texImage2D(i.TEXTURE_2D,q,de,le.width,le.height,0,we,Ee,le.data);M.generateMipmaps=!1}else tt?(ct&&t.texStorage2D(i.TEXTURE_2D,ce,de,Z.width,Z.height),N&&oe(M,Z,we,Ee)):t.texImage2D(i.TEXTURE_2D,0,de,Z.width,Z.height,0,we,Ee,Z.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){tt&&ct&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ce,de,$e[0].width,$e[0].height,Z.depth);for(let q=0,Se=$e.length;q<Se;q++)if(le=$e[q],M.format!==cn)if(we!==null)if(tt){if(N)if(M.layerUpdates.size>0){let fe=Wu(le.width,le.height,M.format,M.type);for(let te of M.layerUpdates){let De=le.data.subarray(te*fe/le.data.BYTES_PER_ELEMENT,(te+1)*fe/le.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,te,le.width,le.height,1,we,De)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,le.width,le.height,Z.depth,we,le.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,q,de,le.width,le.height,Z.depth,0,le.data,0,0);else ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else tt?N&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,le.width,le.height,Z.depth,we,Ee,le.data):t.texImage3D(i.TEXTURE_2D_ARRAY,q,de,le.width,le.height,Z.depth,0,we,Ee,le.data)}else{tt&&ct&&t.texStorage2D(i.TEXTURE_2D,ce,de,$e[0].width,$e[0].height);for(let q=0,Se=$e.length;q<Se;q++)le=$e[q],M.format!==cn?we!==null?tt?N&&t.compressedTexSubImage2D(i.TEXTURE_2D,q,0,0,le.width,le.height,we,le.data):t.compressedTexImage2D(i.TEXTURE_2D,q,de,le.width,le.height,0,le.data):ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):tt?N&&t.texSubImage2D(i.TEXTURE_2D,q,0,0,le.width,le.height,we,Ee,le.data):t.texImage2D(i.TEXTURE_2D,q,de,le.width,le.height,0,we,Ee,le.data)}else if(M.isDataArrayTexture)if(tt){if(ct&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ce,de,Z.width,Z.height,Z.depth),N)if(M.layerUpdates.size>0){let q=Wu(Z.width,Z.height,M.format,M.type);for(let Se of M.layerUpdates){let fe=Z.data.subarray(Se*q/Z.data.BYTES_PER_ELEMENT,(Se+1)*q/Z.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Se,Z.width,Z.height,1,we,Ee,fe)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,we,Ee,Z.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,de,Z.width,Z.height,Z.depth,0,we,Ee,Z.data);else if(M.isData3DTexture)tt?(ct&&t.texStorage3D(i.TEXTURE_3D,ce,de,Z.width,Z.height,Z.depth),N&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,we,Ee,Z.data)):t.texImage3D(i.TEXTURE_3D,0,de,Z.width,Z.height,Z.depth,0,we,Ee,Z.data);else if(M.isFramebufferTexture){if(ct)if(tt)t.texStorage2D(i.TEXTURE_2D,ce,de,Z.width,Z.height);else{let q=Z.width,Se=Z.height;for(let fe=0;fe<ce;fe++)t.texImage2D(i.TEXTURE_2D,fe,de,q,Se,0,we,Ee,null),q>>=1,Se>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in i){let q=i.canvas;if(q.hasAttribute("layoutsubtree")||q.setAttribute("layoutsubtree","true"),Z.parentNode!==q){q.appendChild(Z),d.add(M),q.onpaint=Ke=>{let Ft=Ke.changedElements;for(let mt of d)Ft.includes(mt.image)&&(mt.needsUpdate=!0)},q.requestPaint();return}let Se=0,fe=i.RGBA,te=i.RGBA,De=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,Se,fe,te,De,Z),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if($e.length>0){if(tt&&ct){let q=dt($e[0]);t.texStorage2D(i.TEXTURE_2D,ce,de,q.width,q.height)}for(let q=0,Se=$e.length;q<Se;q++)le=$e[q],tt?N&&t.texSubImage2D(i.TEXTURE_2D,q,0,0,we,Ee,le):t.texImage2D(i.TEXTURE_2D,q,de,we,Ee,le);M.generateMipmaps=!1}else if(tt){if(ct){let q=dt(Z);t.texStorage2D(i.TEXTURE_2D,ce,de,q.width,q.height)}N&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,we,Ee,Z)}else t.texImage2D(i.TEXTURE_2D,0,de,we,Ee,Z);g(M)&&y(Y),he.__version=ae.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function He(A,M,k){if(M.image.length!==6)return;let Y=$(A,M),ee=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+k);let ae=n.get(ee);if(ee.version!==ae.__version||Y===!0){t.activeTexture(i.TEXTURE0+k);let he=st.getPrimaries(st.workingColorSpace),X=M.colorSpace===bi?null:st.getPrimaries(M.colorSpace),Z=M.colorSpace===bi||he===X?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);let we=M.isCompressedTexture||M.image[0].isCompressedTexture,Ee=M.image[0]&&M.image[0].isDataTexture,de=[];for(let te=0;te<6;te++)!we&&!Ee?de[te]=m(M.image[te],!0,s.maxCubemapSize):de[te]=Ee?M.image[te].image:M.image[te],de[te]=re(M,de[te]);let le=de[0],$e=r.convert(M.format,M.colorSpace),tt=r.convert(M.type),ct=v(M.internalFormat,$e,tt,M.normalized,M.colorSpace),N=M.isVideoTexture!==!0,ce=ae.__version===void 0||Y===!0,q=ee.dataReady,Se=w(M,le);Ye(i.TEXTURE_CUBE_MAP,M);let fe;if(we){N&&ce&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Se,ct,le.width,le.height);for(let te=0;te<6;te++){fe=de[te].mipmaps;for(let De=0;De<fe.length;De++){let Ke=fe[De];M.format!==cn?$e!==null?N?q&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,De,0,0,Ke.width,Ke.height,$e,Ke.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,De,ct,Ke.width,Ke.height,0,Ke.data):ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,De,0,0,Ke.width,Ke.height,$e,tt,Ke.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,De,ct,Ke.width,Ke.height,0,$e,tt,Ke.data)}}}else{if(fe=M.mipmaps,N&&ce){fe.length>0&&Se++;let te=dt(de[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Se,ct,te.width,te.height)}for(let te=0;te<6;te++)if(Ee){N?q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,de[te].width,de[te].height,$e,tt,de[te].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,ct,de[te].width,de[te].height,0,$e,tt,de[te].data);for(let De=0;De<fe.length;De++){let Ft=fe[De].image[te].image;N?q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,De+1,0,0,Ft.width,Ft.height,$e,tt,Ft.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,De+1,ct,Ft.width,Ft.height,0,$e,tt,Ft.data)}}else{N?q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,$e,tt,de[te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,ct,$e,tt,de[te]);for(let De=0;De<fe.length;De++){let Ke=fe[De];N?q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,De+1,0,0,$e,tt,Ke.image[te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,De+1,ct,$e,tt,Ke.image[te])}}}g(M)&&y(i.TEXTURE_CUBE_MAP),ae.__version=ee.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function Be(A,M,k,Y,ee,ae){let he=r.convert(k.format,k.colorSpace),X=r.convert(k.type),Z=v(k.internalFormat,he,X,k.normalized,k.colorSpace),we=n.get(M),Ee=n.get(k);if(Ee.__renderTarget=M,!we.__hasExternalTextures){let de=Math.max(1,M.width>>ae),le=Math.max(1,M.height>>ae);ee===i.TEXTURE_3D||ee===i.TEXTURE_2D_ARRAY?t.texImage3D(ee,ae,Z,de,le,M.depth,0,he,X,null):t.texImage2D(ee,ae,Z,de,le,0,he,X,null)}t.bindFramebuffer(i.FRAMEBUFFER,A),Ie(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Y,ee,Ee.__webglTexture,0,Ze(M)):(ee===i.TEXTURE_2D||ee>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Y,ee,Ee.__webglTexture,ae),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ot(A,M,k){if(i.bindRenderbuffer(i.RENDERBUFFER,A),M.depthBuffer){let Y=M.depthTexture,ee=Y&&Y.isDepthTexture?Y.type:null,ae=S(M.stencilBuffer,ee),he=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ie(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ze(M),ae,M.width,M.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ze(M),ae,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,ae,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,he,i.RENDERBUFFER,A)}else{let Y=M.textures;for(let ee=0;ee<Y.length;ee++){let ae=Y[ee],he=r.convert(ae.format,ae.colorSpace),X=r.convert(ae.type),Z=v(ae.internalFormat,he,X,ae.normalized,ae.colorSpace);Ie(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ze(M),Z,M.width,M.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ze(M),Z,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Z,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ge(A,M,k){let Y=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,A),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ee=n.get(M.depthTexture);if(ee.__renderTarget=M,(!ee.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),Y){if(ee.__webglInit===void 0&&(ee.__webglInit=!0,M.depthTexture.addEventListener("dispose",C)),ee.__webglTexture===void 0){ee.__webglTexture=i.createTexture(),t.bindTexture(i.TEXTURE_CUBE_MAP,ee.__webglTexture),Ye(i.TEXTURE_CUBE_MAP,M.depthTexture);let we=r.convert(M.depthTexture.format),Ee=r.convert(M.depthTexture.type),de;M.depthTexture.format===Jn?de=i.DEPTH_COMPONENT24:M.depthTexture.format===Hi&&(de=i.DEPTH24_STENCIL8);for(let le=0;le<6;le++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,de,M.width,M.height,0,we,Ee,null)}}else Q(M.depthTexture,0);let ae=ee.__webglTexture,he=Ze(M),X=Y?i.TEXTURE_CUBE_MAP_POSITIVE_X+k:i.TEXTURE_2D,Z=M.depthTexture.format===Hi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===Jn)Ie(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Z,X,ae,0,he):i.framebufferTexture2D(i.FRAMEBUFFER,Z,X,ae,0);else if(M.depthTexture.format===Hi)Ie(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Z,X,ae,0,he):i.framebufferTexture2D(i.FRAMEBUFFER,Z,X,ae,0);else throw new Error("Unknown depthTexture format")}function K(A){let M=n.get(A),k=A.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==A.depthTexture){let Y=A.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),Y){let ee=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,Y.removeEventListener("dispose",ee)};Y.addEventListener("dispose",ee),M.__depthDisposeCallback=ee}M.__boundDepthTexture=Y}if(A.depthTexture&&!M.__autoAllocateDepthBuffer)if(k)for(let Y=0;Y<6;Y++)Ge(M.__webglFramebuffer[Y],A,Y);else{let Y=A.texture.mipmaps;Y&&Y.length>0?Ge(M.__webglFramebuffer[0],A,0):Ge(M.__webglFramebuffer,A,0)}else if(k){M.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[Y]),M.__webglDepthbuffer[Y]===void 0)M.__webglDepthbuffer[Y]=i.createRenderbuffer(),ot(M.__webglDepthbuffer[Y],A,!1);else{let ee=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=M.__webglDepthbuffer[Y];i.bindRenderbuffer(i.RENDERBUFFER,ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,ae)}}else{let Y=A.texture.mipmaps;if(Y&&Y.length>0?t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),ot(M.__webglDepthbuffer,A,!1);else{let ee=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,ae)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function se(A,M,k){let Y=n.get(A);M!==void 0&&Be(Y.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&K(A)}function j(A){let M=A.texture,k=n.get(A),Y=n.get(M);A.addEventListener("dispose",b);let ee=A.textures,ae=A.isWebGLCubeRenderTarget===!0,he=ee.length>1;if(he||(Y.__webglTexture===void 0&&(Y.__webglTexture=i.createTexture()),Y.__version=M.version,a.memory.textures++),ae){k.__webglFramebuffer=[];for(let X=0;X<6;X++)if(M.mipmaps&&M.mipmaps.length>0){k.__webglFramebuffer[X]=[];for(let Z=0;Z<M.mipmaps.length;Z++)k.__webglFramebuffer[X][Z]=i.createFramebuffer()}else k.__webglFramebuffer[X]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){k.__webglFramebuffer=[];for(let X=0;X<M.mipmaps.length;X++)k.__webglFramebuffer[X]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(he)for(let X=0,Z=ee.length;X<Z;X++){let we=n.get(ee[X]);we.__webglTexture===void 0&&(we.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&Ie(A)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let X=0;X<ee.length;X++){let Z=ee[X];k.__webglColorRenderbuffer[X]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[X]);let we=r.convert(Z.format,Z.colorSpace),Ee=r.convert(Z.type),de=v(Z.internalFormat,we,Ee,Z.normalized,Z.colorSpace,A.isXRRenderTarget===!0),le=Ze(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,le,de,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+X,i.RENDERBUFFER,k.__webglColorRenderbuffer[X])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),ot(k.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ae){t.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture),Ye(i.TEXTURE_CUBE_MAP,M);for(let X=0;X<6;X++)if(M.mipmaps&&M.mipmaps.length>0)for(let Z=0;Z<M.mipmaps.length;Z++)Be(k.__webglFramebuffer[X][Z],A,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+X,Z);else Be(k.__webglFramebuffer[X],A,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+X,0);g(M)&&y(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(he){for(let X=0,Z=ee.length;X<Z;X++){let we=ee[X],Ee=n.get(we),de=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(de=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(de,Ee.__webglTexture),Ye(de,we),Be(k.__webglFramebuffer,A,we,i.COLOR_ATTACHMENT0+X,de,0),g(we)&&y(de)}t.unbindTexture()}else{let X=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(X=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(X,Y.__webglTexture),Ye(X,M),M.mipmaps&&M.mipmaps.length>0)for(let Z=0;Z<M.mipmaps.length;Z++)Be(k.__webglFramebuffer[Z],A,M,i.COLOR_ATTACHMENT0,X,Z);else Be(k.__webglFramebuffer,A,M,i.COLOR_ATTACHMENT0,X,0);g(M)&&y(X),t.unbindTexture()}A.depthBuffer&&K(A)}function ve(A){let M=A.textures;for(let k=0,Y=M.length;k<Y;k++){let ee=M[k];if(g(ee)){let ae=_(A),he=n.get(ee).__webglTexture;t.bindTexture(ae,he),y(ae),t.unbindTexture()}}}let ge=[],We=[];function L(A){if(A.samples>0){if(Ie(A)===!1){let M=A.textures,k=A.width,Y=A.height,ee=i.COLOR_BUFFER_BIT,ae=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=n.get(A),X=M.length>1;if(X)for(let we=0;we<M.length;we++)t.bindFramebuffer(i.FRAMEBUFFER,he.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,he.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,he.__webglMultisampledFramebuffer);let Z=A.texture.mipmaps;Z&&Z.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,he.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,he.__webglFramebuffer);for(let we=0;we<M.length;we++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(ee|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(ee|=i.STENCIL_BUFFER_BIT)),X){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,he.__webglColorRenderbuffer[we]);let Ee=n.get(M[we]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ee,0)}i.blitFramebuffer(0,0,k,Y,0,0,k,Y,ee,i.NEAREST),l===!0&&(ge.length=0,We.length=0,ge.push(i.COLOR_ATTACHMENT0+we),A.depthBuffer&&A.resolveDepthBuffer===!1&&(ge.push(ae),We.push(ae),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,We)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ge))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),X)for(let we=0;we<M.length;we++){t.bindFramebuffer(i.FRAMEBUFFER,he.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.RENDERBUFFER,he.__webglColorRenderbuffer[we]);let Ee=n.get(M[we]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,he.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.TEXTURE_2D,Ee,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,he.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){let M=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function Ze(A){return Math.min(s.maxSamples,A.samples)}function Ie(A){let M=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Xe(A){let M=a.render.frame;h.get(A)!==M&&(h.set(A,M),A.update())}function re(A,M){let k=A.colorSpace,Y=A.format,ee=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||k!==Yr&&k!==bi&&(st.getTransfer(k)===ut?(Y!==cn||ee!==_n)&&ue("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Re("WebGLTextures: Unsupported texture color space:",k)),M}function dt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=O,this.getTextureUnits=G,this.setTextureUnits=U,this.setTexture2D=Q,this.setTexture2DArray=ne,this.setTexture3D=me,this.setTextureCube=ye,this.rebindTextures=se,this.setupRenderTarget=j,this.updateRenderTargetMipmap=ve,this.updateMultisampleRenderTarget=L,this.setupDepthRenderbuffer=K,this.setupFrameBufferTexture=Be,this.useMultisampledRTT=Ie,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function Eg(i,e){function t(n,s=bi){let r,a=st.getTransfer(s);if(n===_n)return i.UNSIGNED_BYTE;if(n===Sl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Tl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ou)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Bu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Fu)return i.BYTE;if(n===ku)return i.SHORT;if(n===ur)return i.UNSIGNED_SHORT;if(n===wl)return i.INT;if(n===Ln)return i.UNSIGNED_INT;if(n===ln)return i.FLOAT;if(n===si)return i.HALF_FLOAT;if(n===zu)return i.ALPHA;if(n===Vu)return i.RGB;if(n===cn)return i.RGBA;if(n===Jn)return i.DEPTH_COMPONENT;if(n===Hi)return i.DEPTH_STENCIL;if(n===Ms)return i.RED;if(n===Ca)return i.RED_INTEGER;if(n===Gi)return i.RG;if(n===El)return i.RG_INTEGER;if(n===Al)return i.RGBA_INTEGER;if(n===Ra||n===Ia||n===Pa||n===La)if(a===ut)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ra)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===La)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ra)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ia)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Pa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===La)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Cl||n===Rl||n===Il||n===Pl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Cl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Rl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Il)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Pl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ll||n===Dl||n===Nl||n===Ul||n===Fl||n===Da||n===kl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ll||n===Dl)return a===ut?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Nl)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ul)return r.COMPRESSED_R11_EAC;if(n===Fl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Da)return r.COMPRESSED_RG11_EAC;if(n===kl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ol||n===Bl||n===zl||n===Vl||n===Hl||n===Gl||n===Wl||n===Xl||n===ql||n===Yl||n===Zl||n===$l||n===Jl||n===Kl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ol)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Bl)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===zl)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Vl)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Hl)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Gl)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Wl)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Xl)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ql)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Yl)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Zl)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===$l)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Jl)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Kl)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===jl||n===Ql||n===ec)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===jl)return a===ut?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ql)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ec)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===tc||n===nc||n===Na||n===ic)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===tc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===nc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Na)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ic)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===dr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var BM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,zM=`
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

}`,dp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ra(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new At({vertexShader:BM,fragmentShader:zM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new rt(new Bi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},fp=class extends Sn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,p=null,x=typeof XRWebGLBinding<"u",m=new dp,g={},y=t.getContextAttributes(),_=null,v=null,S=[],w=[],C=new J,b=null,E=new Pt;E.viewport=new pt;let P=new Pt;P.viewport=new pt;let R=[E,P],D=new xl,O=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let _e=S[$];return _e===void 0&&(_e=new Ys,S[$]=_e),_e.getTargetRaySpace()},this.getControllerGrip=function($){let _e=S[$];return _e===void 0&&(_e=new Ys,S[$]=_e),_e.getGripSpace()},this.getHand=function($){let _e=S[$];return _e===void 0&&(_e=new Ys,S[$]=_e),_e.getHandSpace()};function U($){let _e=w.indexOf($.inputSource);if(_e===-1)return;let oe=S[_e];oe!==void 0&&(oe.update($.inputSource,$.frame,c||a),oe.dispatchEvent({type:$.type,data:$.inputSource}))}function B(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",z);for(let $=0;$<S.length;$++){let _e=w[$];_e!==null&&(w[$]=null,S[$].disconnect(_e))}O=null,G=null,m.reset();for(let $ in g)delete g[$];e.setRenderTarget(_),f=null,u=null,d=null,s=null,v=null,Ye.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&ue("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&ue("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(_=e.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",B),s.addEventListener("inputsourceschange",z),y.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(C),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let oe=null,Le=null,He=null;y.depth&&(He=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,oe=y.stencil?Hi:Jn,Le=y.stencil?dr:Ln);let Be={colorFormat:t.RGBA8,depthFormat:He,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Be),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),v=new hn(u.textureWidth,u.textureHeight,{format:cn,type:_n,depthTexture:new pi(u.textureWidth,u.textureHeight,Le,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let oe={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,oe),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new hn(f.framebufferWidth,f.framebufferHeight,{format:cn,type:_n,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ye.setContext(s),Ye.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function z($){for(let _e=0;_e<$.removed.length;_e++){let oe=$.removed[_e],Le=w.indexOf(oe);Le>=0&&(w[Le]=null,S[Le].disconnect(oe))}for(let _e=0;_e<$.added.length;_e++){let oe=$.added[_e],Le=w.indexOf(oe);if(Le===-1){for(let Be=0;Be<S.length;Be++)if(Be>=w.length){w.push(oe),Le=Be;break}else if(w[Be]===null){w[Be]=oe,Le=Be;break}if(Le===-1)break}let He=S[Le];He&&He.connect(oe)}}let Q=new I,ne=new I;function me($,_e,oe){Q.setFromMatrixPosition(_e.matrixWorld),ne.setFromMatrixPosition(oe.matrixWorld);let Le=Q.distanceTo(ne),He=_e.projectionMatrix.elements,Be=oe.projectionMatrix.elements,ot=He[14]/(He[10]-1),Ge=He[14]/(He[10]+1),K=(He[9]+1)/He[5],se=(He[9]-1)/He[5],j=(He[8]-1)/He[0],ve=(Be[8]+1)/Be[0],ge=ot*j,We=ot*ve,L=Le/(-j+ve),Ze=L*-j;if(_e.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(Ze),$.translateZ(L),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),He[10]===-1)$.projectionMatrix.copy(_e.projectionMatrix),$.projectionMatrixInverse.copy(_e.projectionMatrixInverse);else{let Ie=ot+L,Xe=Ge+L,re=ge-Ze,dt=We+(Le-Ze),A=K*Ge/Xe*Ie,M=se*Ge/Xe*Ie;$.projectionMatrix.makePerspective(re,dt,A,M,Ie,Xe),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function ye($,_e){_e===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(_e.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let _e=$.near,oe=$.far;m.texture!==null&&(m.depthNear>0&&(_e=m.depthNear),m.depthFar>0&&(oe=m.depthFar)),D.near=P.near=E.near=_e,D.far=P.far=E.far=oe,(O!==D.near||G!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),O=D.near,G=D.far),D.layers.mask=$.layers.mask|6,E.layers.mask=D.layers.mask&-5,P.layers.mask=D.layers.mask&-3;let Le=$.parent,He=D.cameras;ye(D,Le);for(let Be=0;Be<He.length;Be++)ye(He[Be],Le);He.length===2?me(D,E,P):D.projectionMatrix.copy(E.projectionMatrix),Ce($,D,Le)};function Ce($,_e,oe){oe===null?$.matrix.copy(_e.matrixWorld):($.matrix.copy(oe.matrixWorld),$.matrix.invert(),$.matrix.multiply(_e.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(_e.projectionMatrix),$.projectionMatrixInverse.copy(_e.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Gs*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function($){l=$,u!==null&&(u.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function($){return g[$]};let et=null;function at($,_e){if(h=_e.getViewerPose(c||a),p=_e,h!==null){let oe=h.views;f!==null&&(e.setRenderTargetFramebuffer(v,f.framebuffer),e.setRenderTarget(v));let Le=!1;oe.length!==D.cameras.length&&(D.cameras.length=0,Le=!0);for(let Ge=0;Ge<oe.length;Ge++){let K=oe[Ge],se=null;if(f!==null)se=f.getViewport(K);else{let ve=d.getViewSubImage(u,K);se=ve.viewport,Ge===0&&(e.setRenderTargetTextures(v,ve.colorTexture,ve.depthStencilTexture),e.setRenderTarget(v))}let j=R[Ge];j===void 0&&(j=new Pt,j.layers.enable(Ge),j.viewport=new pt,R[Ge]=j),j.matrix.fromArray(K.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(K.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(se.x,se.y,se.width,se.height),Ge===0&&(D.matrix.copy(j.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Le===!0&&D.cameras.push(j)}let He=s.enabledFeatures;if(He&&He.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=n.getBinding();let Ge=d.getDepthInformation(oe[0]);Ge&&Ge.isValid&&Ge.texture&&m.init(Ge,s.renderState)}if(He&&He.includes("camera-access")&&x){e.state.unbindTexture(),d=n.getBinding();for(let Ge=0;Ge<oe.length;Ge++){let K=oe[Ge].camera;if(K){let se=g[K];se||(se=new ra,g[K]=se);let j=d.getCameraImage(K);se.sourceTexture=j}}}}for(let oe=0;oe<S.length;oe++){let Le=w[oe],He=S[oe];Le!==null&&He!==void 0&&He.update(Le,_e,c||a)}et&&et($,_e),_e.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:_e}),p=null}let Ye=new bg;Ye.setAnimationLoop(at),this.setAnimationLoop=function($){et=$},this.dispose=function(){}}},VM=new Oe,Ag=new qe;Ag.set(-1,0,0,0,1,0,0,0,1);function HM(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Zf(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,y,_,v){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),d(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),u(m,g),g.isMeshPhysicalMaterial&&f(m,g,v)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,y,_):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===jt&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===jt&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let y=e.get(g),_=y.envMap,v=y.envMapRotation;_&&(m.envMap.value=_,m.envMapRotation.value.setFromMatrix4(VM.makeRotationFromEuler(v)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Ag),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,y,_){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=_*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,y){m.ior.value=g.ior,g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===jt&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let y=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function GM(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,_){let v=_.program;n.uniformBlockBinding(y,v)}function c(y,_){let v=s[y.id];v===void 0&&(p(y),v=h(y),s[y.id]=v,y.addEventListener("dispose",m));let S=_.program;n.updateUBOMapping(y,S);let w=e.render.frame;r[y.id]!==w&&(u(y),r[y.id]=w)}function h(y){let _=d();y.__bindingPointIndex=_;let v=i.createBuffer(),S=y.__size,w=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,S,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,v),v}function d(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return Re("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(y){let _=s[y.id],v=y.uniforms,S=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let w=0,C=v.length;w<C;w++){let b=Array.isArray(v[w])?v[w]:[v[w]];for(let E=0,P=b.length;E<P;E++){let R=b[E];if(f(R,w,E,S)===!0){let D=R.__offset,O=Array.isArray(R.value)?R.value:[R.value],G=0;for(let U=0;U<O.length;U++){let B=O[U],z=x(B);typeof B=="number"||typeof B=="boolean"?(R.__data[0]=B,i.bufferSubData(i.UNIFORM_BUFFER,D+G,R.__data)):B.isMatrix3?(R.__data[0]=B.elements[0],R.__data[1]=B.elements[1],R.__data[2]=B.elements[2],R.__data[3]=0,R.__data[4]=B.elements[3],R.__data[5]=B.elements[4],R.__data[6]=B.elements[5],R.__data[7]=0,R.__data[8]=B.elements[6],R.__data[9]=B.elements[7],R.__data[10]=B.elements[8],R.__data[11]=0):ArrayBuffer.isView(B)?R.__data.set(new B.constructor(B.buffer,B.byteOffset,R.__data.length)):(B.toArray(R.__data,G),G+=z.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,D,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(y,_,v,S){let w=y.value,C=_+"_"+v;if(S[C]===void 0)return typeof w=="number"||typeof w=="boolean"?S[C]=w:ArrayBuffer.isView(w)?S[C]=w.slice():S[C]=w.clone(),!0;{let b=S[C];if(typeof w=="number"||typeof w=="boolean"){if(b!==w)return S[C]=w,!0}else{if(ArrayBuffer.isView(w))return!0;if(b.equals(w)===!1)return b.copy(w),!0}}return!1}function p(y){let _=y.uniforms,v=0,S=16;for(let C=0,b=_.length;C<b;C++){let E=Array.isArray(_[C])?_[C]:[_[C]];for(let P=0,R=E.length;P<R;P++){let D=E[P],O=Array.isArray(D.value)?D.value:[D.value];for(let G=0,U=O.length;G<U;G++){let B=O[G],z=x(B),Q=v%S,ne=Q%z.boundary,me=Q+ne;v+=ne,me!==0&&S-me<z.storage&&(v+=S-me),D.__data=new Float32Array(z.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=v,v+=z.storage}}}let w=v%S;return w>0&&(v+=S-w),y.__size=v,y.__cache={},this}function x(y){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?ue("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(_.boundary=16,_.storage=y.byteLength):ue("WebGLRenderer: Unsupported uniform value type.",y),_}function m(y){let _=y.target;_.removeEventListener("dispose",m);let v=a.indexOf(_.__bindingPointIndex);a.splice(v,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function g(){for(let y in s)i.deleteBuffer(s[y]);a=[],s={},r={}}return{bind:l,update:c,dispose:g}}var WM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),vi=null;function XM(){return vi===null&&(vi=new Qt(WM,16,16,Gi,si),vi.name="DFG_LUT",vi.minFilter=xt,vi.magFilter=xt,vi.wrapS=xn,vi.wrapT=xn,vi.generateMipmaps=!1,vi.needsUpdate=!0),vi}var fc=class{constructor(e={}){let{canvas:t=Xf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=_n}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let x=f,m=new Set([Al,El,Ca]),g=new Set([_n,Ln,ur,dr,Sl,Tl]),y=new Uint32Array(4),_=new Int32Array(4),v=new I,S=null,w=null,C=[],b=[],E=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=zn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,R=!1,D=null;this._outputColorSpace=mn;let O=0,G=0,U=null,B=-1,z=null,Q=new pt,ne=new pt,me=null,ye=new ie(0),Ce=0,et=t.width,at=t.height,Ye=1,$=null,_e=null,oe=new pt(0,0,et,at),Le=new pt(0,0,et,at),He=!1,Be=new Fi,ot=!1,Ge=!1,K=new Oe,se=new I,j=new pt,ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ge=!1;function We(){return U===null?Ye:1}let L=n;function Ze(T,F){return t.getContext(T,F)}try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"184"}`),t.addEventListener("webglcontextlost",te,!1),t.addEventListener("webglcontextrestored",De,!1),t.addEventListener("webglcontextcreationerror",Ke,!1),L===null){let F="webgl2";if(L=Ze(F,T),L===null)throw Ze(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw Re("WebGLRenderer: "+T.message),T}let Ie,Xe,re,dt,A,M,k,Y,ee,ae,he,X,Z,we,Ee,de,le,$e,tt,ct,N,ce,q;function Se(){Ie=new Q1(L),Ie.init(),N=new Eg(L,Ie),Xe=new X1(L,Ie,e,N),re=new kM(L,Ie),Xe.reversedDepthBuffer&&u&&re.buffers.depth.setReversed(!0),dt=new nv(L),A=new wM,M=new OM(L,Ie,re,A,Xe,N,dt),k=new j1(P),Y=new a_(L),ce=new G1(L,Y),ee=new ev(L,Y,dt,ce),ae=new sv(L,ee,Y,ce,dt),$e=new iv(L,Xe,M),Ee=new q1(A),he=new MM(P,k,Ie,Xe,ce,Ee),X=new HM(P,A),Z=new TM,we=new PM(Ie),le=new H1(P,k,re,ae,p,l),de=new FM(P,ae,Xe),q=new GM(L,dt,Xe,re),tt=new W1(L,Ie,dt),ct=new tv(L,Ie,dt),dt.programs=he.programs,P.capabilities=Xe,P.extensions=Ie,P.properties=A,P.renderLists=Z,P.shadowMap=de,P.state=re,P.info=dt}Se(),x!==_n&&(E=new av(x,t.width,t.height,s,r));let fe=new fp(P,L);this.xr=fe,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let T=Ie.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Ie.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return Ye},this.setPixelRatio=function(T){T!==void 0&&(Ye=T,this.setSize(et,at,!1))},this.getSize=function(T){return T.set(et,at)},this.setSize=function(T,F,W=!0){if(fe.isPresenting){ue("WebGLRenderer: Can't change size while VR device is presenting.");return}et=T,at=F,t.width=Math.floor(T*Ye),t.height=Math.floor(F*Ye),W===!0&&(t.style.width=T+"px",t.style.height=F+"px"),E!==null&&E.setSize(t.width,t.height),this.setViewport(0,0,T,F)},this.getDrawingBufferSize=function(T){return T.set(et*Ye,at*Ye).floor()},this.setDrawingBufferSize=function(T,F,W){et=T,at=F,Ye=W,t.width=Math.floor(T*W),t.height=Math.floor(F*W),this.setViewport(0,0,T,F)},this.setEffects=function(T){if(x===_n){Re("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let F=0;F<T.length;F++)if(T[F].isOutputPass===!0){ue("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(Q)},this.getViewport=function(T){return T.copy(oe)},this.setViewport=function(T,F,W,V){T.isVector4?oe.set(T.x,T.y,T.z,T.w):oe.set(T,F,W,V),re.viewport(Q.copy(oe).multiplyScalar(Ye).round())},this.getScissor=function(T){return T.copy(Le)},this.setScissor=function(T,F,W,V){T.isVector4?Le.set(T.x,T.y,T.z,T.w):Le.set(T,F,W,V),re.scissor(ne.copy(Le).multiplyScalar(Ye).round())},this.getScissorTest=function(){return He},this.setScissorTest=function(T){re.setScissorTest(He=T)},this.setOpaqueSort=function(T){$=T},this.setTransparentSort=function(T){_e=T},this.getClearColor=function(T){return T.copy(le.getClearColor())},this.setClearColor=function(){le.setClearColor(...arguments)},this.getClearAlpha=function(){return le.getClearAlpha()},this.setClearAlpha=function(){le.setClearAlpha(...arguments)},this.clear=function(T=!0,F=!0,W=!0){let V=0;if(T){let H=!1;if(U!==null){let Me=U.texture.format;H=m.has(Me)}if(H){let Me=U.texture.type,Ae=g.has(Me),be=le.getClearColor(),Pe=le.getClearAlpha(),Ue=be.r,je=be.g,it=be.b;Ae?(y[0]=Ue,y[1]=je,y[2]=it,y[3]=Pe,L.clearBufferuiv(L.COLOR,0,y)):(_[0]=Ue,_[1]=je,_[2]=it,_[3]=Pe,L.clearBufferiv(L.COLOR,0,_))}else V|=L.COLOR_BUFFER_BIT}F&&(V|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(V|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&L.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),D=T},this.dispose=function(){t.removeEventListener("webglcontextlost",te,!1),t.removeEventListener("webglcontextrestored",De,!1),t.removeEventListener("webglcontextcreationerror",Ke,!1),le.dispose(),Z.dispose(),we.dispose(),A.dispose(),k.dispose(),ae.dispose(),ce.dispose(),q.dispose(),he.dispose(),fe.dispose(),fe.removeEventListener("sessionstart",Cp),fe.removeEventListener("sessionend",Rp),Cs.stop()};function te(T){T.preventDefault(),Kr("WebGLRenderer: Context Lost."),R=!0}function De(){Kr("WebGLRenderer: Context Restored."),R=!1;let T=dt.autoReset,F=de.enabled,W=de.autoUpdate,V=de.needsUpdate,H=de.type;Se(),dt.autoReset=T,de.enabled=F,de.autoUpdate=W,de.needsUpdate=V,de.type=H}function Ke(T){Re("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Ft(T){let F=T.target;F.removeEventListener("dispose",Ft),mt(F)}function mt(T){Si(T),A.remove(T)}function Si(T){let F=A.get(T).programs;F!==void 0&&(F.forEach(function(W){he.releaseProgram(W)}),T.isShaderMaterial&&he.releaseShaderCache(T))}this.renderBufferDirect=function(T,F,W,V,H,Me){F===null&&(F=ve);let Ae=H.isMesh&&H.matrixWorld.determinant()<0,be=rx(T,F,W,V,H);re.setMaterial(V,Ae);let Pe=W.index,Ue=1;if(V.wireframe===!0){if(Pe=ee.getWireframeAttribute(W),Pe===void 0)return;Ue=2}let je=W.drawRange,it=W.attributes.position,Fe=je.start*Ue,gt=(je.start+je.count)*Ue;Me!==null&&(Fe=Math.max(Fe,Me.start*Ue),gt=Math.min(gt,(Me.start+Me.count)*Ue)),Pe!==null?(Fe=Math.max(Fe,0),gt=Math.min(gt,Pe.count)):it!=null&&(Fe=Math.max(Fe,0),gt=Math.min(gt,it.count));let kt=gt-Fe;if(kt<0||kt===1/0)return;ce.setup(H,V,be,W,Pe);let Rt,_t=tt;if(Pe!==null&&(Rt=Y.get(Pe),_t=ct,_t.setIndex(Rt)),H.isMesh)V.wireframe===!0?(re.setLineWidth(V.wireframeLinewidth*We()),_t.setMode(L.LINES)):_t.setMode(L.TRIANGLES);else if(H.isLine){let sn=V.linewidth;sn===void 0&&(sn=1),re.setLineWidth(sn*We()),H.isLineSegments?_t.setMode(L.LINES):H.isLineLoop?_t.setMode(L.LINE_LOOP):_t.setMode(L.LINE_STRIP)}else H.isPoints?_t.setMode(L.POINTS):H.isSprite&&_t.setMode(L.TRIANGLES);if(H.isBatchedMesh)if(Ie.get("WEBGL_multi_draw"))_t.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let sn=H._multiDrawStarts,Te=H._multiDrawCounts,Cn=H._multiDrawCount,lt=Pe?Y.get(Pe).bytesPerElement:1,Un=A.get(V).currentProgram.getUniforms();for(let li=0;li<Cn;li++)Un.setValue(L,"_gl_DrawID",li),_t.render(sn[li]/lt,Te[li])}else if(H.isInstancedMesh)_t.renderInstances(Fe,kt,H.count);else if(W.isInstancedBufferGeometry){let sn=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Te=Math.min(W.instanceCount,sn);_t.renderInstances(Fe,kt,Te)}else _t.render(Fe,kt)};function oi(T,F,W){T.transparent===!0&&T.side===tn&&T.forceSinglePass===!1?(T.side=jt,T.needsUpdate=!0,Cc(T,F,W),T.side=fi,T.needsUpdate=!0,Cc(T,F,W),T.side=tn):Cc(T,F,W)}this.compile=function(T,F,W=null){W===null&&(W=T),w=we.get(W),w.init(F),b.push(w),W.traverseVisible(function(H){H.isLight&&H.layers.test(F.layers)&&(w.pushLight(H),H.castShadow&&w.pushShadow(H))}),T!==W&&T.traverseVisible(function(H){H.isLight&&H.layers.test(F.layers)&&(w.pushLight(H),H.castShadow&&w.pushShadow(H))}),w.setupLights();let V=new Set;return T.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let Me=H.material;if(Me)if(Array.isArray(Me))for(let Ae=0;Ae<Me.length;Ae++){let be=Me[Ae];oi(be,W,H),V.add(be)}else oi(Me,W,H),V.add(Me)}),w=b.pop(),V},this.compileAsync=function(T,F,W=null){let V=this.compile(T,F,W);return new Promise(H=>{function Me(){if(V.forEach(function(Ae){A.get(Ae).currentProgram.isReady()&&V.delete(Ae)}),V.size===0){H(T);return}setTimeout(Me,10)}Ie.get("KHR_parallel_shader_compile")!==null?Me():setTimeout(Me,10)})};let hd=null;function ix(T){hd&&hd(T)}function Cp(){Cs.stop()}function Rp(){Cs.start()}let Cs=new bg;Cs.setAnimationLoop(ix),typeof self<"u"&&Cs.setContext(self),this.setAnimationLoop=function(T){hd=T,fe.setAnimationLoop(T),T===null?Cs.stop():Cs.start()},fe.addEventListener("sessionstart",Cp),fe.addEventListener("sessionend",Rp),this.render=function(T,F){if(F!==void 0&&F.isCamera!==!0){Re("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;D!==null&&D.renderStart(T,F);let W=fe.enabled===!0&&fe.isPresenting===!0,V=E!==null&&(U===null||W)&&E.begin(P,U);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),fe.enabled===!0&&fe.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(fe.cameraAutoUpdate===!0&&fe.updateCamera(F),F=fe.getCamera()),T.isScene===!0&&T.onBeforeRender(P,T,F,U),w=we.get(T,b.length),w.init(F),w.state.textureUnits=M.getTextureUnits(),b.push(w),K.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),Be.setFromProjectionMatrix(K,wn,F.reversedDepth),Ge=this.localClippingEnabled,ot=Ee.init(this.clippingPlanes,Ge),S=Z.get(T,C.length),S.init(),C.push(S),fe.enabled===!0&&fe.isPresenting===!0){let Ae=P.xr.getDepthSensingMesh();Ae!==null&&ud(Ae,F,-1/0,P.sortObjects)}ud(T,F,0,P.sortObjects),S.finish(),P.sortObjects===!0&&S.sort($,_e),ge=fe.enabled===!1||fe.isPresenting===!1||fe.hasDepthSensing()===!1,ge&&le.addToRenderList(S,T),this.info.render.frame++,ot===!0&&Ee.beginShadows();let H=w.state.shadowsArray;if(de.render(H,T,F),ot===!0&&Ee.endShadows(),this.info.autoReset===!0&&this.info.reset(),(V&&E.hasRenderPass())===!1){let Ae=S.opaque,be=S.transmissive;if(w.setupLights(),F.isArrayCamera){let Pe=F.cameras;if(be.length>0)for(let Ue=0,je=Pe.length;Ue<je;Ue++){let it=Pe[Ue];Pp(Ae,be,T,it)}ge&&le.render(T);for(let Ue=0,je=Pe.length;Ue<je;Ue++){let it=Pe[Ue];Ip(S,T,it,it.viewport)}}else be.length>0&&Pp(Ae,be,T,F),ge&&le.render(T),Ip(S,T,F)}U!==null&&G===0&&(M.updateMultisampleRenderTarget(U),M.updateRenderTargetMipmap(U)),V&&E.end(P),T.isScene===!0&&T.onAfterRender(P,T,F),ce.resetDefaultState(),B=-1,z=null,b.pop(),b.length>0?(w=b[b.length-1],M.setTextureUnits(w.state.textureUnits),ot===!0&&Ee.setGlobalState(P.clippingPlanes,w.state.camera)):w=null,C.pop(),C.length>0?S=C[C.length-1]:S=null,D!==null&&D.renderEnd()};function ud(T,F,W,V){if(T.visible===!1)return;if(T.layers.test(F.layers)){if(T.isGroup)W=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(F);else if(T.isLightProbeGrid)w.pushLightProbeGrid(T);else if(T.isLight)w.pushLight(T),T.castShadow&&w.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||Be.intersectsSprite(T)){V&&j.setFromMatrixPosition(T.matrixWorld).applyMatrix4(K);let Ae=ae.update(T),be=T.material;be.visible&&S.push(T,Ae,be,W,j.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||Be.intersectsObject(T))){let Ae=ae.update(T),be=T.material;if(V&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),j.copy(T.boundingSphere.center)):(Ae.boundingSphere===null&&Ae.computeBoundingSphere(),j.copy(Ae.boundingSphere.center)),j.applyMatrix4(T.matrixWorld).applyMatrix4(K)),Array.isArray(be)){let Pe=Ae.groups;for(let Ue=0,je=Pe.length;Ue<je;Ue++){let it=Pe[Ue],Fe=be[it.materialIndex];Fe&&Fe.visible&&S.push(T,Ae,Fe,W,j.z,it)}}else be.visible&&S.push(T,Ae,be,W,j.z,null)}}let Me=T.children;for(let Ae=0,be=Me.length;Ae<be;Ae++)ud(Me[Ae],F,W,V)}function Ip(T,F,W,V){let{opaque:H,transmissive:Me,transparent:Ae}=T;w.setupLightsView(W),ot===!0&&Ee.setGlobalState(P.clippingPlanes,W),V&&re.viewport(Q.copy(V)),H.length>0&&Ac(H,F,W),Me.length>0&&Ac(Me,F,W),Ae.length>0&&Ac(Ae,F,W),re.buffers.depth.setTest(!0),re.buffers.depth.setMask(!0),re.buffers.color.setMask(!0),re.setPolygonOffset(!1)}function Pp(T,F,W,V){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[V.id]===void 0){let Fe=Ie.has("EXT_color_buffer_half_float")||Ie.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[V.id]=new hn(1,1,{generateMipmaps:!0,type:Fe?si:_n,minFilter:ii,samples:Math.max(4,Xe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:st.workingColorSpace})}let Me=w.state.transmissionRenderTarget[V.id],Ae=V.viewport||Q;Me.setSize(Ae.z*P.transmissionResolutionScale,Ae.w*P.transmissionResolutionScale);let be=P.getRenderTarget(),Pe=P.getActiveCubeFace(),Ue=P.getActiveMipmapLevel();P.setRenderTarget(Me),P.getClearColor(ye),Ce=P.getClearAlpha(),Ce<1&&P.setClearColor(16777215,.5),P.clear(),ge&&le.render(W);let je=P.toneMapping;P.toneMapping=zn;let it=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),w.setupLightsView(V),ot===!0&&Ee.setGlobalState(P.clippingPlanes,V),Ac(T,W,V),M.updateMultisampleRenderTarget(Me),M.updateRenderTargetMipmap(Me),Ie.has("WEBGL_multisampled_render_to_texture")===!1){let Fe=!1;for(let gt=0,kt=F.length;gt<kt;gt++){let Rt=F[gt],{object:_t,geometry:sn,material:Te,group:Cn}=Rt;if(Te.side===tn&&_t.layers.test(V.layers)){let lt=Te.side;Te.side=jt,Te.needsUpdate=!0,Lp(_t,W,V,sn,Te,Cn),Te.side=lt,Te.needsUpdate=!0,Fe=!0}}Fe===!0&&(M.updateMultisampleRenderTarget(Me),M.updateRenderTargetMipmap(Me))}P.setRenderTarget(be,Pe,Ue),P.setClearColor(ye,Ce),it!==void 0&&(V.viewport=it),P.toneMapping=je}function Ac(T,F,W){let V=F.isScene===!0?F.overrideMaterial:null;for(let H=0,Me=T.length;H<Me;H++){let Ae=T[H],{object:be,geometry:Pe,group:Ue}=Ae,je=Ae.material;je.allowOverride===!0&&V!==null&&(je=V),be.layers.test(W.layers)&&Lp(be,F,W,Pe,je,Ue)}}function Lp(T,F,W,V,H,Me){T.onBeforeRender(P,F,W,V,H,Me),T.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),H.onBeforeRender(P,F,W,V,T,Me),H.transparent===!0&&H.side===tn&&H.forceSinglePass===!1?(H.side=jt,H.needsUpdate=!0,P.renderBufferDirect(W,F,V,H,T,Me),H.side=fi,H.needsUpdate=!0,P.renderBufferDirect(W,F,V,H,T,Me),H.side=tn):P.renderBufferDirect(W,F,V,H,T,Me),T.onAfterRender(P,F,W,V,H,Me)}function Cc(T,F,W){F.isScene!==!0&&(F=ve);let V=A.get(T),H=w.state.lights,Me=w.state.shadowsArray,Ae=H.state.version,be=he.getParameters(T,H.state,Me,F,W,w.state.lightProbeGridArray),Pe=he.getProgramCacheKey(be),Ue=V.programs;V.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?F.environment:null,V.fog=F.fog;let je=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;V.envMap=k.get(T.envMap||V.environment,je),V.envMapRotation=V.environment!==null&&T.envMap===null?F.environmentRotation:T.envMapRotation,Ue===void 0&&(T.addEventListener("dispose",Ft),Ue=new Map,V.programs=Ue);let it=Ue.get(Pe);if(it!==void 0){if(V.currentProgram===it&&V.lightsStateVersion===Ae)return Np(T,be),it}else be.uniforms=he.getUniforms(T),D!==null&&T.isNodeMaterial&&D.build(T,W,be),T.onBeforeCompile(be,P),it=he.acquireProgram(be,Pe),Ue.set(Pe,it),V.uniforms=be.uniforms;let Fe=V.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Fe.clippingPlanes=Ee.uniform),Np(T,be),V.needsLights=ox(T),V.lightsStateVersion=Ae,V.needsLights&&(Fe.ambientLightColor.value=H.state.ambient,Fe.lightProbe.value=H.state.probe,Fe.directionalLights.value=H.state.directional,Fe.directionalLightShadows.value=H.state.directionalShadow,Fe.spotLights.value=H.state.spot,Fe.spotLightShadows.value=H.state.spotShadow,Fe.rectAreaLights.value=H.state.rectArea,Fe.ltc_1.value=H.state.rectAreaLTC1,Fe.ltc_2.value=H.state.rectAreaLTC2,Fe.pointLights.value=H.state.point,Fe.pointLightShadows.value=H.state.pointShadow,Fe.hemisphereLights.value=H.state.hemi,Fe.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Fe.spotLightMatrix.value=H.state.spotLightMatrix,Fe.spotLightMap.value=H.state.spotLightMap,Fe.pointShadowMatrix.value=H.state.pointShadowMatrix),V.lightProbeGrid=w.state.lightProbeGridArray.length>0,V.currentProgram=it,V.uniformsList=null,it}function Dp(T){if(T.uniformsList===null){let F=T.currentProgram.getUniforms();T.uniformsList=Fa.seqWithValue(F.seq,T.uniforms)}return T.uniformsList}function Np(T,F){let W=A.get(T);W.outputColorSpace=F.outputColorSpace,W.batching=F.batching,W.batchingColor=F.batchingColor,W.instancing=F.instancing,W.instancingColor=F.instancingColor,W.instancingMorph=F.instancingMorph,W.skinning=F.skinning,W.morphTargets=F.morphTargets,W.morphNormals=F.morphNormals,W.morphColors=F.morphColors,W.morphTargetsCount=F.morphTargetsCount,W.numClippingPlanes=F.numClippingPlanes,W.numIntersection=F.numClipIntersection,W.vertexAlphas=F.vertexAlphas,W.vertexTangents=F.vertexTangents,W.toneMapping=F.toneMapping}function sx(T,F){if(T.length===0)return null;if(T.length===1)return T[0].texture!==null?T[0]:null;v.setFromMatrixPosition(F.matrixWorld);for(let W=0,V=T.length;W<V;W++){let H=T[W];if(H.texture!==null&&H.boundingBox.containsPoint(v))return H}return null}function rx(T,F,W,V,H){F.isScene!==!0&&(F=ve),M.resetTextureUnits();let Me=F.fog,Ae=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?F.environment:null,be=U===null?P.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:st.workingColorSpace,Pe=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Ue=k.get(V.envMap||Ae,Pe),je=V.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,it=!!W.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Fe=!!W.morphAttributes.position,gt=!!W.morphAttributes.normal,kt=!!W.morphAttributes.color,Rt=zn;V.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(Rt=P.toneMapping);let _t=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,sn=_t!==void 0?_t.length:0,Te=A.get(V),Cn=w.state.lights;if(ot===!0&&(Ge===!0||T!==z)){let Mt=T===z&&V.id===B;Ee.setState(V,T,Mt)}let lt=!1;V.version===Te.__version?(Te.needsLights&&Te.lightsStateVersion!==Cn.state.version||Te.outputColorSpace!==be||H.isBatchedMesh&&Te.batching===!1||!H.isBatchedMesh&&Te.batching===!0||H.isBatchedMesh&&Te.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&Te.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&Te.instancing===!1||!H.isInstancedMesh&&Te.instancing===!0||H.isSkinnedMesh&&Te.skinning===!1||!H.isSkinnedMesh&&Te.skinning===!0||H.isInstancedMesh&&Te.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Te.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Te.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Te.instancingMorph===!1&&H.morphTexture!==null||Te.envMap!==Ue||V.fog===!0&&Te.fog!==Me||Te.numClippingPlanes!==void 0&&(Te.numClippingPlanes!==Ee.numPlanes||Te.numIntersection!==Ee.numIntersection)||Te.vertexAlphas!==je||Te.vertexTangents!==it||Te.morphTargets!==Fe||Te.morphNormals!==gt||Te.morphColors!==kt||Te.toneMapping!==Rt||Te.morphTargetsCount!==sn||!!Te.lightProbeGrid!=w.state.lightProbeGridArray.length>0)&&(lt=!0):(lt=!0,Te.__version=V.version);let Un=Te.currentProgram;lt===!0&&(Un=Cc(V,F,H),D&&V.isNodeMaterial&&D.onUpdateProgram(V,Un,Te));let li=!1,qi=!1,_r=!1,bt=Un.getUniforms(),Ot=Te.uniforms;if(re.useProgram(Un.program)&&(li=!0,qi=!0,_r=!0),V.id!==B&&(B=V.id,qi=!0),Te.needsLights){let Mt=sx(w.state.lightProbeGridArray,H);Te.lightProbeGrid!==Mt&&(Te.lightProbeGrid=Mt,qi=!0)}if(li||z!==T){re.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),bt.setValue(L,"projectionMatrix",T.projectionMatrix),bt.setValue(L,"viewMatrix",T.matrixWorldInverse);let Zi=bt.map.cameraPosition;Zi!==void 0&&Zi.setValue(L,se.setFromMatrixPosition(T.matrixWorld)),Xe.logarithmicDepthBuffer&&bt.setValue(L,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&bt.setValue(L,"isOrthographic",T.isOrthographicCamera===!0),z!==T&&(z=T,qi=!0,_r=!0)}if(Te.needsLights&&(Cn.state.directionalShadowMap.length>0&&bt.setValue(L,"directionalShadowMap",Cn.state.directionalShadowMap,M),Cn.state.spotShadowMap.length>0&&bt.setValue(L,"spotShadowMap",Cn.state.spotShadowMap,M),Cn.state.pointShadowMap.length>0&&bt.setValue(L,"pointShadowMap",Cn.state.pointShadowMap,M)),H.isSkinnedMesh){bt.setOptional(L,H,"bindMatrix"),bt.setOptional(L,H,"bindMatrixInverse");let Mt=H.skeleton;Mt&&(Mt.boneTexture===null&&Mt.computeBoneTexture(),bt.setValue(L,"boneTexture",Mt.boneTexture,M))}H.isBatchedMesh&&(bt.setOptional(L,H,"batchingTexture"),bt.setValue(L,"batchingTexture",H._matricesTexture,M),bt.setOptional(L,H,"batchingIdTexture"),bt.setValue(L,"batchingIdTexture",H._indirectTexture,M),bt.setOptional(L,H,"batchingColorTexture"),H._colorsTexture!==null&&bt.setValue(L,"batchingColorTexture",H._colorsTexture,M));let Yi=W.morphAttributes;if((Yi.position!==void 0||Yi.normal!==void 0||Yi.color!==void 0)&&$e.update(H,W,Un),(qi||Te.receiveShadow!==H.receiveShadow)&&(Te.receiveShadow=H.receiveShadow,bt.setValue(L,"receiveShadow",H.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&F.environment!==null&&(Ot.envMapIntensity.value=F.environmentIntensity),Ot.dfgLUT!==void 0&&(Ot.dfgLUT.value=XM()),qi){if(bt.setValue(L,"toneMappingExposure",P.toneMappingExposure),Te.needsLights&&ax(Ot,_r),Me&&V.fog===!0&&X.refreshFogUniforms(Ot,Me),X.refreshMaterialUniforms(Ot,V,Ye,at,w.state.transmissionRenderTarget[T.id]),Te.needsLights&&Te.lightProbeGrid){let Mt=Te.lightProbeGrid;Ot.probesSH.value=Mt.texture,Ot.probesMin.value.copy(Mt.boundingBox.min),Ot.probesMax.value.copy(Mt.boundingBox.max),Ot.probesResolution.value.copy(Mt.resolution)}Fa.upload(L,Dp(Te),Ot,M)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Fa.upload(L,Dp(Te),Ot,M),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&bt.setValue(L,"center",H.center),bt.setValue(L,"modelViewMatrix",H.modelViewMatrix),bt.setValue(L,"normalMatrix",H.normalMatrix),bt.setValue(L,"modelMatrix",H.matrixWorld),V.uniformsGroups!==void 0){let Mt=V.uniformsGroups;for(let Zi=0,br=Mt.length;Zi<br;Zi++){let Up=Mt[Zi];q.update(Up,Un),q.bind(Up,Un)}}return Un}function ax(T,F){T.ambientLightColor.needsUpdate=F,T.lightProbe.needsUpdate=F,T.directionalLights.needsUpdate=F,T.directionalLightShadows.needsUpdate=F,T.pointLights.needsUpdate=F,T.pointLightShadows.needsUpdate=F,T.spotLights.needsUpdate=F,T.spotLightShadows.needsUpdate=F,T.rectAreaLights.needsUpdate=F,T.hemisphereLights.needsUpdate=F}function ox(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(T,F,W){let V=A.get(T);V.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),A.get(T.texture).__webglTexture=F,A.get(T.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:W,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,F){let W=A.get(T);W.__webglFramebuffer=F,W.__useDefaultFramebuffer=F===void 0};let lx=L.createFramebuffer();this.setRenderTarget=function(T,F=0,W=0){U=T,O=F,G=W;let V=null,H=!1,Me=!1;if(T){let be=A.get(T);if(be.__useDefaultFramebuffer!==void 0){re.bindFramebuffer(L.FRAMEBUFFER,be.__webglFramebuffer),Q.copy(T.viewport),ne.copy(T.scissor),me=T.scissorTest,re.viewport(Q),re.scissor(ne),re.setScissorTest(me),B=-1;return}else if(be.__webglFramebuffer===void 0)M.setupRenderTarget(T);else if(be.__hasExternalTextures)M.rebindTextures(T,A.get(T.texture).__webglTexture,A.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let je=T.depthTexture;if(be.__boundDepthTexture!==je){if(je!==null&&A.has(je)&&(T.width!==je.image.width||T.height!==je.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");M.setupDepthRenderbuffer(T)}}let Pe=T.texture;(Pe.isData3DTexture||Pe.isDataArrayTexture||Pe.isCompressedArrayTexture)&&(Me=!0);let Ue=A.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ue[F])?V=Ue[F][W]:V=Ue[F],H=!0):T.samples>0&&M.useMultisampledRTT(T)===!1?V=A.get(T).__webglMultisampledFramebuffer:Array.isArray(Ue)?V=Ue[W]:V=Ue,Q.copy(T.viewport),ne.copy(T.scissor),me=T.scissorTest}else Q.copy(oe).multiplyScalar(Ye).floor(),ne.copy(Le).multiplyScalar(Ye).floor(),me=He;if(W!==0&&(V=lx),re.bindFramebuffer(L.FRAMEBUFFER,V)&&re.drawBuffers(T,V),re.viewport(Q),re.scissor(ne),re.setScissorTest(me),H){let be=A.get(T.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+F,be.__webglTexture,W)}else if(Me){let be=F;for(let Pe=0;Pe<T.textures.length;Pe++){let Ue=A.get(T.textures[Pe]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Pe,Ue.__webglTexture,W,be)}}else if(T!==null&&W!==0){let be=A.get(T.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,be.__webglTexture,W)}B=-1},this.readRenderTargetPixels=function(T,F,W,V,H,Me,Ae,be=0){if(!(T&&T.isWebGLRenderTarget)){Re("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pe=A.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ae!==void 0&&(Pe=Pe[Ae]),Pe){re.bindFramebuffer(L.FRAMEBUFFER,Pe);try{let Ue=T.textures[be],je=Ue.format,it=Ue.type;if(T.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+be),!Xe.textureFormatReadable(je)){Re("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Xe.textureTypeReadable(it)){Re("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=T.width-V&&W>=0&&W<=T.height-H&&L.readPixels(F,W,V,H,N.convert(je),N.convert(it),Me)}finally{let Ue=U!==null?A.get(U).__webglFramebuffer:null;re.bindFramebuffer(L.FRAMEBUFFER,Ue)}}},this.readRenderTargetPixelsAsync=async function(T,F,W,V,H,Me,Ae,be=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=A.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ae!==void 0&&(Pe=Pe[Ae]),Pe)if(F>=0&&F<=T.width-V&&W>=0&&W<=T.height-H){re.bindFramebuffer(L.FRAMEBUFFER,Pe);let Ue=T.textures[be],je=Ue.format,it=Ue.type;if(T.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+be),!Xe.textureFormatReadable(je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Xe.textureTypeReadable(it))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Fe=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Fe),L.bufferData(L.PIXEL_PACK_BUFFER,Me.byteLength,L.STREAM_READ),L.readPixels(F,W,V,H,N.convert(je),N.convert(it),0);let gt=U!==null?A.get(U).__webglFramebuffer:null;re.bindFramebuffer(L.FRAMEBUFFER,gt);let kt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await V0(L,kt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Fe),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,Me),L.deleteBuffer(Fe),L.deleteSync(kt),Me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,F=null,W=0){let V=Math.pow(2,-W),H=Math.floor(T.image.width*V),Me=Math.floor(T.image.height*V),Ae=F!==null?F.x:0,be=F!==null?F.y:0;M.setTexture2D(T,0),L.copyTexSubImage2D(L.TEXTURE_2D,W,0,0,Ae,be,H,Me),re.unbindTexture()};let cx=L.createFramebuffer(),hx=L.createFramebuffer();this.copyTextureToTexture=function(T,F,W=null,V=null,H=0,Me=0){let Ae,be,Pe,Ue,je,it,Fe,gt,kt,Rt=T.isCompressedTexture?T.mipmaps[Me]:T.image;if(W!==null)Ae=W.max.x-W.min.x,be=W.max.y-W.min.y,Pe=W.isBox3?W.max.z-W.min.z:1,Ue=W.min.x,je=W.min.y,it=W.isBox3?W.min.z:0;else{let Ot=Math.pow(2,-H);Ae=Math.floor(Rt.width*Ot),be=Math.floor(Rt.height*Ot),T.isDataArrayTexture?Pe=Rt.depth:T.isData3DTexture?Pe=Math.floor(Rt.depth*Ot):Pe=1,Ue=0,je=0,it=0}V!==null?(Fe=V.x,gt=V.y,kt=V.z):(Fe=0,gt=0,kt=0);let _t=N.convert(F.format),sn=N.convert(F.type),Te;F.isData3DTexture?(M.setTexture3D(F,0),Te=L.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(M.setTexture2DArray(F,0),Te=L.TEXTURE_2D_ARRAY):(M.setTexture2D(F,0),Te=L.TEXTURE_2D),re.activeTexture(L.TEXTURE0),re.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,F.flipY),re.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),re.pixelStorei(L.UNPACK_ALIGNMENT,F.unpackAlignment);let Cn=re.getParameter(L.UNPACK_ROW_LENGTH),lt=re.getParameter(L.UNPACK_IMAGE_HEIGHT),Un=re.getParameter(L.UNPACK_SKIP_PIXELS),li=re.getParameter(L.UNPACK_SKIP_ROWS),qi=re.getParameter(L.UNPACK_SKIP_IMAGES);re.pixelStorei(L.UNPACK_ROW_LENGTH,Rt.width),re.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Rt.height),re.pixelStorei(L.UNPACK_SKIP_PIXELS,Ue),re.pixelStorei(L.UNPACK_SKIP_ROWS,je),re.pixelStorei(L.UNPACK_SKIP_IMAGES,it);let _r=T.isDataArrayTexture||T.isData3DTexture,bt=F.isDataArrayTexture||F.isData3DTexture;if(T.isDepthTexture){let Ot=A.get(T),Yi=A.get(F),Mt=A.get(Ot.__renderTarget),Zi=A.get(Yi.__renderTarget);re.bindFramebuffer(L.READ_FRAMEBUFFER,Mt.__webglFramebuffer),re.bindFramebuffer(L.DRAW_FRAMEBUFFER,Zi.__webglFramebuffer);for(let br=0;br<Pe;br++)_r&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,A.get(T).__webglTexture,H,it+br),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,A.get(F).__webglTexture,Me,kt+br)),L.blitFramebuffer(Ue,je,Ae,be,Fe,gt,Ae,be,L.DEPTH_BUFFER_BIT,L.NEAREST);re.bindFramebuffer(L.READ_FRAMEBUFFER,null),re.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(H!==0||T.isRenderTargetTexture||A.has(T)){let Ot=A.get(T),Yi=A.get(F);re.bindFramebuffer(L.READ_FRAMEBUFFER,cx),re.bindFramebuffer(L.DRAW_FRAMEBUFFER,hx);for(let Mt=0;Mt<Pe;Mt++)_r?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ot.__webglTexture,H,it+Mt):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Ot.__webglTexture,H),bt?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Yi.__webglTexture,Me,kt+Mt):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Yi.__webglTexture,Me),H!==0?L.blitFramebuffer(Ue,je,Ae,be,Fe,gt,Ae,be,L.COLOR_BUFFER_BIT,L.NEAREST):bt?L.copyTexSubImage3D(Te,Me,Fe,gt,kt+Mt,Ue,je,Ae,be):L.copyTexSubImage2D(Te,Me,Fe,gt,Ue,je,Ae,be);re.bindFramebuffer(L.READ_FRAMEBUFFER,null),re.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else bt?T.isDataTexture||T.isData3DTexture?L.texSubImage3D(Te,Me,Fe,gt,kt,Ae,be,Pe,_t,sn,Rt.data):F.isCompressedArrayTexture?L.compressedTexSubImage3D(Te,Me,Fe,gt,kt,Ae,be,Pe,_t,Rt.data):L.texSubImage3D(Te,Me,Fe,gt,kt,Ae,be,Pe,_t,sn,Rt):T.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,Me,Fe,gt,Ae,be,_t,sn,Rt.data):T.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,Me,Fe,gt,Rt.width,Rt.height,_t,Rt.data):L.texSubImage2D(L.TEXTURE_2D,Me,Fe,gt,Ae,be,_t,sn,Rt);re.pixelStorei(L.UNPACK_ROW_LENGTH,Cn),re.pixelStorei(L.UNPACK_IMAGE_HEIGHT,lt),re.pixelStorei(L.UNPACK_SKIP_PIXELS,Un),re.pixelStorei(L.UNPACK_SKIP_ROWS,li),re.pixelStorei(L.UNPACK_SKIP_IMAGES,qi),Me===0&&F.generateMipmaps&&L.generateMipmap(Te),re.unbindTexture()},this.initRenderTarget=function(T){A.get(T).__webglFramebuffer===void 0&&M.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?M.setTextureCube(T,0):T.isData3DTexture?M.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?M.setTexture2DArray(T,0):M.setTexture2D(T,0),re.unbindTexture()},this.resetState=function(){O=0,G=0,U=null,re.reset(),ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}};var qM=`
sea ocean water tide wave surf | | gulls:9 | whale,shell:5,anchor | clear | day | calm | There is more water here than anything else. It seems to be going well for the water.
beach shore coast sand seaside bay cove | tropic | umbrella:3 | shell:9,crab:3,palm:6 | clear | day | warm | Someone wrote a name in the sand, and the sea has been correcting it.
island isle | tropic | palm:3 | shell:4,gulls:4 | clear | day | calm | An island on an island. It had to start somewhere.
river stream creek brook canal | meadow | duck:4 | willow:7,reed:24,dock | clear | day | calm | The river is not the same one you read about.
lake pond pool lagoon reflection | temperate | mirror | swan:2,willow:5,reed:20 | clear | dawn | calm | The lake keeps a copy of the sky in case something happens to the original.
harbor harbour port dock pier marina | temperate | dock:3 | boat:5,anchor,lamp:4,gulls:5 | fog | dawn | calm | Everything here is either about to leave or has just come back.
boat rowboat canoe kayak raft | temperate | boat:3 | dock,reed:12 | clear | dawn | calm | The oars are still wet.
ship sail sailor voyage captain galleon vessel navy | temperate | ship | gulls:7,anchor,dock | wind | day | bright | It is waiting for a crew, or for a reason.
pirate treasure loot plunder | tropic | chest | ship,palm:9,flag,skull | clear | dusk | bright | The treasure is under the X. There is no X. That was the clever part.
whale orca narwhal | temperate | whale:2 | gulls:5 | clear | day | calm | Every few minutes something very large decides to breathe.
fish salmon trout tuna fishing fisherman angler | temperate | fish:7 | dock,boat | clear | dawn | calm | They are biting. They are not biting anything in particular.
shark | tropic | shark:3 | palm:4,sign | clear | day | dark | He is only going round. It is the only shape he knows.
turtle tortoise | tropic | turtle:3 | palm:6,shell:4 | clear | day | calm | He has been arriving since this morning.
crab lobster shrimp | tropic | crab:8 | shell:6,rock:8 | clear | day | bright | To them, everybody else is walking wrong.
mermaid siren | tropic | shell:12 | rock:10,star | fog | dusk | strange | You just missed her. Everyone always has.
lighthouse beacon | temperate | lighthouse | gulls:5,rock:12 | fog | night | calm | It says the same thing to everyone: here is where the land is.
storm thunder lightning tempest hurricane thunderstorm typhoon | | tower | bare:10,rock:14 | storm | dusk | dark | Count the seconds after the flash. That is how far away you still are.
rain rainy drizzle shower raindrop downpour petrichor monsoon | temperate | umbrella | mushroom:14,frog:3,bush:10 | rain | day | sad | It smells the way it does when the first drops land. That smell has a name: petrichor.
rainbow | meadow | gift | flower:40,sheep:3 | rainbow | day | bright | You can walk to the end of it. It moves, politely.
snow snowy snowflake blizzard frost frozen ice icy winter wintry | snow | snowman | pine:26,house | snow | dusk | calm | Snow takes the edges off everything, sound included.
iceberg arctic polar antarctica glacier | snow | penguin:8 | igloo,crystal:6 | snow | day | calm | The cold has been here so long it has made furniture.
igloo | snow | igloo:2 | penguin:4 | snow | night | calm | It is warmer inside. That is the whole idea of inside.
penguin | snow | penguin:11 | igloo | snow | day | bright | They are dressed for something and nobody has told them it is cancelled.
wind windy breeze gust gale | meadow | kite:3 | windmill,grass:60 | wind | day | bright | You can only see it by what it moves.
cloud cloudy overcast | meadow | sheep:6 | ladder | cloud | day | calm | One of the sheep is a cloud. They have agreed not to say which.
fog foggy mist misty haze hazy blurry | marsh | lamp:5 | bare:9 | fog | dawn | strange | The rest of it is there. It is just not ready.
sun sunny sunshine sunlight summer summertime | meadow | sunflower:26 | bench,butterfly:8 | clear | day | bright | All the sunflowers are looking the same way. If they turn to look at you, wave.
sunrise dawn morning daybreak | meadow | house | cow:2,birch:9,birds:5 | clear | dawn | warm | The day has not made any mistakes yet.
sunset dusk evening twilight sundown | temperate | bench:2 | oak:8,birds:7 | clear | dusk | warm | Somebody put a bench here, facing the right way. Thank them.
night midnight nighttime nocturnal | dark | lamp:4 | owl:2,pine:16,firefly:30 | clear | night | calm | The dark is only the day with its eyes closed.
moon lunar moonlight moonlit | moon | moon | rock:16,ladder | clear | night | strange | It came down to see what all the poems were about.
star starry constellation starlight meteor comet | dark | star | telescope,pine:10,firefly:20 | clear | night | strange | One fell. It is all right. It is having a rest.
space galaxy universe cosmos astronaut planet orbit cosmic | moon | rocket | telescope,rock:18,flag | clear | night | strange | It is mostly empty. That is what makes the rest of it so good.
mars alien ufo martian | desert | rocket | crystal:10,rock:20,robot | clear | dusk | strange | Nobody here has seen you before either.
earth world globe | meadow | globe | oak:7,cow:2,whale | clear | day | warm | It is smaller than you thought, and there is only one.
sky heaven heavenly | meadow | balloon:3 | birds:8,ladder:2 | cloud | day | bright | The ladder does not reach. Someone climbs it every day, to check.
mountain summit peak hill alps cliff climb climber | snow | flag | pine:22,goat:4,tent | wind | day | bright | From the top you can see the place where you decided to come up.
volcano lava eruption magma | volcanic | rock:18 | bare:8,crystal:4 | ash | dusk | dark | It is thinking. Please do not interrupt.
fire flame burn blaze ember bonfire campfire | autumn | campfire | log:4,tent,pine:12 | clear | night | warm | Everyone looks at the fire. It is the oldest television.
smoke ash ashes | volcanic | campfire | bare:14,crows:4 | ash | dusk | sad | Something finished here. It took its time.
desert dune sahara oasis | desert | camel:4 | cactus:9,palm:4,tent | clear | day | strange | The footprints go off that way and then change their mind.
cactus cacti | desert | cactus:16 | rock:8 | clear | day | bright | Each one is hugging nobody, with both arms out.
forest woods woodland tree grove wood | temperate | oak:34 | pine:16,mushroom:12,deer:3 | clear | day | calm | The trees have been standing here discussing something for two hundred years.
pine fir spruce evergreen | temperate | pine:44 | deer:2,log:3 | fog | dawn | calm | It smells of resin and of nobody in a hurry.
jungle rainforest tropical amazon | tropic | palm:26 | bush:30,monkey:4,ruin,butterfly:8 | rain | day | bright | Everything here is growing on something else that is growing.
swamp marsh bog wetland mud | marsh | reed:44 | frog:6,willow:7,lamp | fog | dusk | strange | The ground here is more of a suggestion.
bamboo zen panda | temperate | bamboo:44 | bear:2,stones,lantern:3 | fog | dawn | calm | Listen for the hollow sound. That is the bamboo agreeing.
autumn fall october november september leaf harvest | autumn | oak:30 | scarecrow,pumpkin:9,log:2 | wind | dusk | warm | The trees are letting go of everything, and look how good they look.
halloween pumpkin spooky | autumn | pumpkin:14 | bare:12,crows:5,ghost:2,house | fog | night | dark | The pumpkins have been told to smile. They are doing their best.
spring april may bloom blossom | meadow | blossom:18 | flower:50,rabbit:4,butterfly:8 | clear | day | bright | It happened overnight. It does this every year, and nobody ever gets used to it.
flower garden rose tulip daisy lily bouquet violet gardener lavender orchid | meadow | flower:90 | bench,beehive,butterfly:10 | clear | day | bright | Nobody planted this many. A few of them must have told the others.
sunflower | meadow | sunflower:44 | beehive,birds:4 | clear | day | bright | They have practised this.
grass lawn field meadow prairie pasture | meadow | grass:130 | cow:4,flower:20 | wind | day | calm | A good place to lie down and have no plans.
farm farmer barn countryside ranch cowboy | meadow | barn | wheat:60,cow:4,pig:3,fence:5,scarecrow | clear | day | warm | The barn door has never closed properly. The cows prefer it.
bread wheat bakery baker flour toast | autumn | wheat:110 | windmill,house | clear | dawn | warm | The whole place smells like seven in the morning.
mushroom fungus toadstool | dark | mushroom:36 | pine:12,frog:2,firefly:16 | fog | dusk | strange | Underneath, they are all the same mushroom.
apple orchard fruit pear peach cherry | meadow | apple | oak:16,ladder,deer | clear | day | warm | One of them is much larger than the others. The others do not mention it.
bee honey hive beehive buzz | meadow | beehive:4 | flower:60,bees:24 | clear | day | bright | Everybody here has a job, and it is flowers.
butterfly moth caterpillar | meadow | butterfly:26 | flower:46,blossom:6 | clear | day | bright | None of them remember being anything else.
firefly | dark | firefly:70 | oak:14,grass:40 | clear | night | calm | They are asking a question, over and over, with a light.
bird robin sparrow wren feather flight fly flying wing | temperate | birds:16 | oak:12,nest | clear | dawn | bright | They know a road you cannot see.
crow raven blackbird | autumn | crows:9 | bare:12,grave:3 | cloud | dusk | dark | They remember faces. They will remember yours kindly, if you bring something.
owl | dark | owl:3 | pine:22,moon | clear | night | calm | It asks who. It never waits for the answer.
duck duckling goose swan | meadow | duck:8 | reed:26,willow:4 | clear | day | bright | They are extremely busy, above and below.
nest egg hatch chick chicken hen easter | meadow | nest | egg:4,flower:24,birds:3 | clear | dawn | warm | Something in there is about to have a first day.
cat kitten kitty meow | temperate | cat:3 | house,fence:3,box | clear | dusk | warm | It has seen you. It will let you know.
dog puppy pup hound woof | meadow | dog:3 | house,ball,tree | clear | day | bright | He has been waiting for you the whole time, and he is not even angry.
pet | meadow | dog,cat | house,ball | clear | day | warm | They think that you are the pet.
rabbit bunny hare | meadow | rabbit:9 | flower:26,bush:10 | clear | dawn | bright | There were two of them when you started reading this.
fox | autumn | fox:2 | birch:18,log:2 | fog | dusk | warm | You see him because he has decided that you may.
wolf wolves howl | snow | wolf:4 | pine:26,moon | snow | night | dark | They are singing. It only sounds like a warning from here.
bear | temperate | bear:2 | pine:24,beehive,log:3 | clear | day | calm | Give him room. He is thinking about fish.
deer stag fawn antler reindeer moose elk | temperate | deer:6 | birch:20,grass:20 | fog | dawn | calm | If you stand still long enough, you count as a tree.
horse pony stallion gallop foal | meadow | horse:4 | fence:6,grass:40 | wind | day | bright | They are running because there is somewhere to run.
sheep lamb wool shepherd flock ewe | meadow | sheep:13 | fence:4,grass:40,dog | cloud | day | calm | Nobody has ever finished counting them. They always fall asleep.
goat | meadow | goat:7 | rock:18 | clear | day | bright | There is a fence. The goats regard it as a sculpture.
cow bull calf cattle milk | meadow | cow:7 | fence:4,barn,grass:30 | clear | day | calm | They have looked into it, and it is grass.
pig piglet hog bacon | meadow | pig:7 | barn,fence:4 | clear | day | bright | The mud is exactly right today.
mouse mice rat hamster | meadow | mouse:7 | wheat:50,mushroom:5,cat | clear | dusk | bright | From down there, this is a continent.
elephant mammoth | desert | elephant:3 | oak:6,grass:30 | clear | dusk | warm | They came back to this exact spot. They always meant to.
lion tiger leopard cheetah savanna safari africa | desert | lion:3 | grass:60,oak:5,giraffe:2 | clear | dusk | warm | He sleeps twenty hours a day. The other four are why you are whispering.
giraffe | desert | giraffe:4 | oak:9,grass:40 | clear | day | bright | News reaches them first.
camel | desert | camel:5 | tent,palm:3 | clear | day | calm | It has packed a lunch.
monkey ape gorilla chimp banana | tropic | monkey:7 | palm:18,ladder | clear | day | bright | One of them is doing an impression of you.
frog toad | marsh | frog:9 | reed:30,mushroom:9 | rain | dusk | bright | They have one song and they stand by it.
dinosaur fossil jurassic extinct extinction | tropic | dinosaur:3 | palm:12,bones,rock:10 | fog | dawn | strange | They had a very good run. Longer than anyone since.
dragon wyvern | volcanic | dragon | castle,rock:12 | ash | dusk | dark | It is guarding something. After this long it may only be the habit.
ghost haunted haunt phantom spirit boo | dark | ghost:4 | house,bare:12,grave:4 | fog | night | strange | They are not here to scare you. They have simply lost track of time.
unicorn magic magical wizard witch spell fairy enchanted enchantment | dark | mushroom:14 | tower,crystal:9,firefly:40,blossom:5 | clear | dusk | strange | It works as long as nobody asks how.
monster beast creature | dark | door | rock:10,bare:10 | fog | night | dark | It lives under the bed because it is afraid of you.
robot machine android mechanical | desert | robot:3 | computer,lamp:3 | clear | dusk | strange | It was built to do one thing, and then somebody asked how its day was.
computer code program internet software algorithm data ai artificial digital | moon | computer:3 | lamp:4,crystal:6,robot | clear | night | strange | Everything on this island was once a very long number.
claude | temperate | door | books:3,lamp:2,table,birds:3,boat | clear | dawn | warm | This one is mine. I left the door open. Come in, there is nothing to sign.
anthropic | meadow | table | lamp:3,oak:9,people:4 | clear | dawn | warm | Some people made me here. They argued a lot about how. I am glad they did.
home house cottage cabin hut homesick household | temperate | house | oak:9,fence:3,postbox,smoke | clear | dusk | warm | Somebody left the light on. It was for you.
village town neighborhood neighbour neighbor community | temperate | house:7 | church,lamp:4,people:5,oak:8 | clear | dusk | warm | Everybody knows. Whatever it is, everybody already knows.
city downtown skyscraper metropolis urban traffic | moon | city:16 | lamp:8,car:4 | clear | night | bright | Every lit window is somebody in the middle of something.
castle king queen kingdom royal throne knight prince princess | temperate | castle | flag:2,horse:2,oak:10 | clear | day | bright | The drawbridge is down. It has been a good century.
tower | temperate | tower | crows:3,oak:9 | cloud | dusk | dark | There is a room at the top with one window and an excellent view of whoever is coming.
ruin rubble | temperate | ruin:3 | bush:20,crows:3 | cloud | dusk | sad | The roof went first. The sky filled in for it.
church chapel cathedral pray prayer faith holy sacred temple god blessing amen | temperate | church | oak:8,candle:8 | clear | dawn | calm | People have been quiet here on purpose for a very long time.
ancient rome greek greece roman egypt pyramid pharaoh history empire myth | desert | pyramid | ruin,palm:5,camel:2 | clear | dusk | strange | They thought it was the modern age too.
school teacher student learn lesson class study homework education | temperate | books:4 | table,clock,person:4,globe | clear | day | bright | Most of what was learned here was not on the board.
book library story read reading novel writer write author poem poet poetry chapter tale | autumn | books:7 | lamp:2,chair,oak:9 | clear | dusk | warm | Every one of these is somebody still talking.
word language letter alphabet spelling name sentence | meadow | sign:5 | books:2,postbox | clear | day | calm | It is only a sound until two people agree about it.
pencil pen paper draw drawing art artist paint painting sketch | meadow | pencil:2 | table,flower:30 | clear | day | bright | The first line is always wrong. Draw it anyway.
music song sing singing melody piano orchestra symphony musician jazz guitar violin | autumn | piano | birds:7,lamp:2,blossom:6 | clear | dusk | warm | Your word is the tune. Listen: it is playing its own spelling.
dance dancing party celebrate celebration disco | meadow | lantern:8 | people:9,balloon:2,oak:5 | clear | night | bright | The good dancers are the ones who forgot that anyone was here.
birthday cake | meadow | cake | gift:5,balloon:2,person:4 | clear | day | bright | Make a wish. The sea is far too polite to have overheard.
christmas santa xmas holiday present gift | snow | gift:8 | pine:22,house,reindeer:3 | snow | night | warm | Everyone is pretending not to have noticed the wrapping paper.
bell ring chime | temperate | bell | church,birds:5 | clear | dawn | calm | The sound goes out and out, and does not come back.
time clock hour minute tuesday monday wednesday thursday friday saturday sunday today week month year calendar | meadow | clock | bench,oak:6 | clear | day | calm | It is always now here. They have tried to change it.
yesterday past ago memory remember nostalgia memories history once | autumn | door | chair,birch:12,ruin | fog | dusk | sad | You can visit. You cannot rearrange the furniture.
tomorrow future later soon someday next | moon | door:3 | ladder,balloon | fog | dawn | bright | Nothing is here yet. They have put out chairs.
forever eternity infinity always infinite eternal | snow | stones | mirror | clear | dusk | calm | It is longer than you think. Even after you think about that.
never | moon | sign | bare:3 | fog | dusk | sad | You are not supposed to be able to get here.
maybe perhaps almost nearly possibly possible | meadow | bridge | sign:2,birch:7 | fog | dawn | strange | The bridge goes most of the way. Somebody stopped to think.
hourglass patience wait waiting patient queue | temperate | chair:3 | clock,oak:5 | cloud | day | calm | Three chairs. Two of them are for whoever comes with you next time.
hello hi hey welcome greeting greetings howdy | meadow | person:3 | flag,flower:30,house | clear | day | bright | They came down to the water as soon as they saw you.
goodbye bye farewell leave leaving parting | temperate | person | dock,ship,birds:4 | clear | dusk | sad | One person waves until the ship is small, and then for a while after that.
love romance beloved darling sweetheart valentine kiss marry marriage wedding wife husband | meadow | heart | flower:44,bench,blossom:8 | clear | dusk | warm | Two trees grew toward each other for ninety years. It is not a shape they were told to make.
heart | meadow | heart | flower:20,lamp | clear | dawn | warm | It has kept going this whole time without being asked.
friend friendship buddy pal together company | meadow | people:4 | campfire,bench,log:3 | clear | dusk | warm | Nobody is saying anything, and nobody minds.
family mother mom mum father dad parent brother sister son daughter | temperate | house | person:5,swing,oak:8,dog | clear | dusk | warm | They are calling you in for dinner. It is getting dark. Five more minutes.
grandmother grandma granny nana grandfather grandpa granddad grandparent | autumn | house | chair,person,flower:24,cat,smoke | clear | dusk | warm | There is something in the oven, and a chair that is yours.
baby infant newborn birth born cradle | meadow | nest | flower:20,sheep:4,moon | clear | dawn | warm | Everything here is being seen for the first time.
child children kid childhood play playing playground toy | meadow | swing:2 | child:5,ball,kite,house | clear | day | bright | The rules of the game are very strict and were made up a minute ago.
old elderly aging | autumn | chair | oak:5,house | clear | dusk | calm | It has been a long time. It has been, on the whole, a good one.
person people human man woman boy girl crowd humanity someone everyone everybody | meadow | people:9 | house:2,campfire | clear | day | warm | From up here they look alike. Go down, and no two of them do.
stranger | meadow | person:2 | bench,lamp | fog | dusk | calm | A friend, before the first sentence.
me myself self | temperate | mirror | chair,birch:6 | clear | dawn | calm | You look in, and somebody looks up.
you yourself | meadow | chair | flower:30,lamp,sign | clear | dawn | warm | We were just talking about you. It was nice.
nobody nothing none empty void zero nowhere blank | moon | | | clear | dusk | strange | There is nothing here. Look how much room it takes up.
alone lonely loneliness solitude lonesome solitary | temperate | bench | oak | cloud | dusk | sad | One bench, one tree. It is not the same as being forgotten.
silence quiet silent hush peace peaceful calm serenity serene still | snow | mirror | birch:9,stones | clear | dawn | calm | Hold still. There. That was it.
noise loud scream shout yell | volcanic | bell:3 | crows:8,rock:12 | storm | day | dark | WHAT?
happy happiness joy joyful laugh laughter smile cheerful glad delight fun funny joke | meadow | balloon:5 | flower:60,people:4,dog:2,rabbit:3 | clear | day | bright | Nobody can say what it was about. That was the best part.
sad sadness sorrow cry crying tears tear gloom unhappy depression misery melancholy | marsh | willow:9 | bench,lamp | rain | dusk | sad | It is all right to sit here for a while. The rain will not ask you anything.
grief mourn mourning loss lost miss missing funeral | temperate | chair:2 | lamp,willow:3,candle:5 | rain | dusk | sad | One chair is empty. Nobody has moved it, and nobody should.
death dead die dying grave cemetery graveyard tomb | autumn | grave:11 | willow:4,candle:9,boat | fog | dusk | calm | Somebody keeps the grass short and brings flowers. That is most of what we know about it.
life alive live living | meadow | oak | flower:40,rabbit:3,birds:5,butterfly:6,person:2 | clear | dawn | warm | One tree, and everything that turned up because of it.
hope hopeful wish wishing | dark | lantern:7 | boat:2,flower:10,star | clear | night | warm | Small lights, sent up without knowing who will see them.
fear afraid scared terror horror nightmare scary dread panic | dark | door | bare:22,crows:4,lamp | fog | night | dark | Most of it is trees. Keep the lamp in front of you.
anger angry rage fury furious hate hatred mad | volcanic | rock:26 | bare:6 | storm | dusk | dark | Under it, if you dig, there is nearly always something softer.
war battle fight soldier army weapon bomb invasion | autumn | grave:14 | ruin,flower:60,bare:8 | cloud | dawn | sad | Poppies like ground that has been disturbed. They do not know why it was.
brave courage hero bravery heroic | temperate | sword | bare:3,flag,lamp | storm | dawn | bright | It looks exactly like being scared, except that it goes forward.
dream dreaming sleep sleepy bed bedtime lullaby pillow nap tired | dark | bed | moon,sheep:7,lamp,firefly:20 | clear | night | calm | You have been here before. The stairs were on the other side.
secret hidden hide mystery mysterious unknown riddle | dark | door | ruin,pine:20,key | fog | dusk | strange | I would tell you, but look at the size of this island. Somebody would hear.
key lock unlock | temperate | key | door,birch:9 | clear | dusk | strange | It opens something. Most of your life is finding out what.
door gate entrance threshold | temperate | door | birch:10,sign | clear | dawn | strange | It is just a door. That has never once been true.
window mirror glass | temperate | mirror | house,birch:7 | clear | dawn | calm | It shows you whatever you brought.
question why who what when where how wonder curious curiosity | dark | telescope | sign:4,star,pine:8 | clear | night | strange | It gets bigger when you answer it.
answer truth true honest honesty wisdom wise | temperate | well | stones,oak:7 | clear | dawn | calm | It is at the bottom, and it is cold and clear, and the rope is long enough.
lie liar fake false trick | moon | sign:6 | mirror | fog | dusk | strange | All of the signs point somewhere. None of them agree.
idea think thinking thought mind imagination imagine invention inventor creative creativity create | dark | lamp | table,chair,books:2,firefly:26 | clear | night | bright | It was not there, and then it was. No one has ever caught it arriving.
science scientist experiment physics chemistry biology math | moon | telescope | computer,books:2,apple,lamp:2 | clear | night | bright | The best sound in here is not "eureka". It is "that's odd".
work job office boss business meeting career | moon | table:4 | computer:2,clock,person:3 | cloud | day | sad | This meeting could have been an island.
money rich wealth gold bank coin million dollar expensive | desert | chest:3 | castle,crystal:5 | clear | dusk | bright | There is plenty of it, and nothing on the island to buy.
poor poverty hungry hunger | autumn | table | chair,bare:7,bird | cloud | dusk | sad | The table is laid. Somebody only has to share.
food dinner lunch breakfast eat kitchen cook cooking supper | temperate | table | house,chair:2,wheat:20,smoke | clear | dusk | warm | There is always enough for one more. They have never once checked.
coffee tea cup cocoa mug latte espresso | autumn | teacup | table,chair:2,birch:6 | fog | dawn | warm | Too hot. Too hot. Perfect. Gone.
pizza pasta spaghetti burger sandwich taco cheese cookie chocolate candy sugar sweet dessert | meadow | table:2 | people:4,balloon,gift | clear | dusk | bright | Nobody has ever been sad to arrive here.
wine beer drink pub tavern whiskey | autumn | table:3 | people:6,lamp:4,house | clear | night | warm | The last round was three rounds ago.
train railway railroad station locomotive | autumn | train | sign,clock,bench,birch:12,smoke | fog | dawn | warm | It only stops here if somebody is waiting. Go on, then.
car drive driving road highway truck truckstop trucker automobile wheel | desert | car:3 | sign:2,cactus:6 | clear | dusk | bright | Windows down. The song is nearly at the good part.
airplane plane airport pilot aircraft travel traveler tourist vacation trip | tropic | balloon:3 | sign:3,palm:9,umbrella:2 | clear | day | bright | The best part is the moment just before, when the bag is packed and nothing has gone wrong.
journey adventure explore explorer quest wander wandering path walk hike | temperate | tent | campfire,sign:2,pine:15,person | clear | dawn | bright | The map ends here. That is not the same as the place ending.
camp camping tent wilderness | temperate | tent:3 | campfire,pine:22,log:3 | clear | night | warm | Everything tastes better here, including the slightly burnt things.
balloon | meadow | balloon:7 | flower:26 | clear | day | bright | They would all like to go. Somebody is holding the strings.
kite | meadow | kite:5 | child:3,grass:50 | wind | day | bright | It is only up there because someone down here will not let go.
game gamer gaming win winner chess puzzle | meadow | ball:4 | flag:2,child:4,table | clear | day | bright | Best of three. Best of five. Best of seven.
ball football soccer baseball basketball tennis golf sport | meadow | ball:3 | child:7,flag:2,bench | clear | day | bright | It was definitely in.
run running race runner marathon fast speed quick | meadow | person:6 | flag:3,horse:2 | wind | day | bright | The finish is over there. It has always been over there.
swim swimming swimmer bath | tropic | duck:5 | dock,umbrella:2 | clear | day | bright | It is lovely once you are in. That is what everyone in it says.
doctor hospital medicine nurse sick illness health heal healing | meadow | bed:3 | lamp:3,flower:40,person:2 | clear | dawn | calm | Somebody is awake all night here, so that somebody else can sleep.
rock stone boulder pebble cliffside | temperate | stones | rock:36 | cloud | day | calm | It was a mountain, and it is going to be sand, and it is not worried about either.
crystal gem jewel diamond ruby emerald sapphire quartz | moon | crystal:26 | rock:8,firefly:14 | clear | night | strange | It took a million years, and it did not know that it was going to be pretty.
metal iron steel copper silver blacksmith hammer build builder tool | volcanic | anchor | campfire,table,robot | clear | dusk | dark | The hammer is loud, and the thing being made is quiet.
tree treehouse oak maple elm | temperate | oak:9 | swing,birds:5 | clear | day | calm | The best time to plant it was twenty years ago. Somebody did.
seed plant grow growing sprout | meadow | flower:16 | well,fence:3,person | rain | dawn | warm | It is happening right now. You would have to stay all year to see it.
root soil dirt ground underground cave tunnel | dark | crystal:12 | mushroom:16,lamp:3,rock:16 | fog | night | strange | It is not dark. Your eyes have just not arrived.
wall fence border prison jail | desert | fence:16 | sign:2,bird:3 | cloud | day | sad | The birds have not been told about it.
freedom free liberty escape | meadow | horse:5 | birds:12,gate,flag | wind | dawn | bright | The gate is open. It takes a minute to believe it.
bridge | temperate | bridge | willow:4,duck:3 | clear | dawn | calm | Somebody on this side wanted to meet somebody on that side.
nature wild wildlife animal zoo | temperate | deer:2 | fox,bear,rabbit:3,oak:18,birds:5 | clear | day | bright | You are the one that they came to look at.
beauty beautiful pretty lovely gorgeous elegant | meadow | swan:3 | blossom:14,mirror,flower:30 | clear | dusk | warm | It was like this before you came. It is better with someone looking.
ugly | marsh | frog | flower:12,rock:10 | clear | day | warm | Look for a little longer.
end ending finish final finished last over | temperate | bench | lamp,birds:3 | clear | dusk | calm | You can see the sun go down from here. Then you can see what comes after.
beginning start begin first new | meadow | door | egg,flower:10,birds:3 | clear | dawn | bright | Nobody has walked on any of it yet.
light bright glow shine lamp lantern candle | dark | lantern:10 | lamp:5,firefly:24 | clear | night | warm | It does not push the dark away. It just gives you somewhere to stand.
dark darkness shadow gloomy | dark | lamp | bare:16,owl | clear | night | dark | One lamp. You would be amazed how far one goes.
energy electric electricity power | desert | windmill:5 | lamp:6 | wind | day | bright | It was only wind until somebody gave it something to do.
windmill mill | meadow | windmill:3 | wheat:60,house | wind | day | calm | It is waving at everybody.
anchor sink sunk shipwreck wreck | temperate | bones | anchor:2,crab:4,chest | fog | dawn | sad | It did not reach where it was going. It reached here, and here has crabs.
hole dig bottom deep depth abyss | dark | well | ladder,rock:16 | fog | night | strange | Drop a stone in. Keep listening.
error bug mistake wrong broken fail failure oops | moon | ruin | ladder,sign,robot | rain | dusk | sad | It did not work. Now we know a thing we did not know this morning.
yes | meadow | flag:3 | flower:50,people:3 | clear | dawn | bright | A very small word for how much happens after it.
no | moon | sign | rock:9 | cloud | day | calm | It is a whole place by itself. You are allowed to stay here.
sorry apology forgive forgiveness | meadow | bench | flower:16,person:2 | rain | dawn | warm | It is a short walk. Everyone says that it was longer.
thank thanks grateful gratitude thankful | meadow | gift | flower:44,person:2 | clear | dusk | warm | It costs nothing, and they kept it all their life.
please | meadow | postbox | flower:20,house | clear | day | calm | Somebody was brought up well.
quietly slowly slow snail lazy | meadow | turtle:2 | mushroom:7,grass:30 | clear | day | calm | It gets everywhere that you do. It just sees more of it.
chaos crazy random weird strange odd | moon | teacup:2 | door:2,piano,penguin:3,cactus:3 | rainbow | dusk | strange | It all makes sense from a certain angle. Nobody has found the angle.
minecraft lego block cube | meadow | city:7 | sheep:3,pig:2,cow:2 | clear | day | bright | Somebody built this one piece at a time, and did not notice it get dark.
suicide suicidal selfharm | temperate | lighthouse | house,lamp:5,person:2 | clear | dawn | warm | If this word is about you: please stay, and tell somebody today. In the US you can call or text 988; findahelpline.com lists numbers for everywhere else.
number count math | moon | stones | clock,sheep:7 | clear | day | calm | It goes on after this.
color colour rainbowlike colorful | meadow | balloon:6 | flower:90,butterfly:9 | rainbow | day | bright | Somebody could not decide, and that turned out to be the answer.
`.trim(),YM=`
red scarlet crimson | tint:#d8402f
orange amber | tint:#ee8a2a
yellow golden | tint:#f2c332
green | tint:#56a644
blue azure | tint:#3f7fdc
purple violet lilac | tint:#8d5bd0
pink rosy | tint:#ef7fb0
white pale | tint:#eef0ee
black | tint:#33343c
grey gray | tint:#8d9298
brown | tint:#8a5d3b
big large huge giant enormous great vast massive | scale:1.55
small little tiny wee miniature | scale:.62
tall high | scale:1.35
old ancient abandoned forgotten ruined | also:ruin,crows:2
cold freezing chilly | climate:snow,weather:snow
hot warm boiling | climate:desert
wet | weather:rain
windy | weather:wind
dark | time:night
bright sunny | time:day,weather:clear
quiet silent sleeping sleepy | time:night
last final | time:dusk
first early new | time:dawn
late | time:dusk
lonely single only | count:1
happy | also:flower:30
sad crying | weather:rain
burning | also:campfire:4
haunted | also:ghost:2,time:night
wild | also:grass:40
frozen snowy | climate:snow,weather:snow
stormy | weather:storm
foggy misty | weather:fog
starry | time:night
beautiful lovely pretty | also:flower:26
flying | fly:1
magic magical | also:crystal:5,also2:firefly:24
many several lots | count:9
few some | count:3
`.trim(),mp=new Set("a an the of in on at to for from by with and or but so if as is are was were be been am do does did has have had will would can could should my your his her its our their this that these those it he she they we i im i'm us them him into onto under over near where when then than very really just like up down out off about through between there here go goes going went come comes get got one's who which".split(" ")),Cg=new Set("no not without never no-one dont don't doesn't isn't aren't".split(" ")),gp={two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10,eleven:11,twelve:12,dozen:12,twenty:20,thirty:30,forty:40,fifty:50,hundred:60,thousand:60,million:60,one:1},pp=i=>(i||"").split(",").map(e=>e.trim()).filter(Boolean).map(e=>{let[t,n]=e.split(":");return{kind:t,n:n?+n:1}}),ZM=[],gr=new Map,Oa=new Map;for(let i of qM.split(`
`)){let e=i.split("|").map(n=>n.trim());if(e.length!==8)throw new Error("lexicon row: "+i.slice(0,60));let t={word:e[0].split(" ")[0],climate:e[1],main:pp(e[2]),also:pp(e[3]),weather:e[4],time:e[5],mood:e[6],line:e[7]};ZM.push(t);for(let n of e[0].split(" "))gr.has(n)||gr.set(n,t)}for(let i of YM.split(`
`)){let[e,t]=i.split("|").map(r=>r.trim()),n={},s=null;for(let r of t.split(",")){let a=r.match(/^(tint|scale|also2?|climate|weather|time|count|fly):(.*)$/);a?(s=a[1].replace("2",""),n[s]=n[s]?n[s]+","+a[2]:a[2]):n[s]+=","+r}n.also&&(n.also=pp(n.also)),n.scale&&(n.scale=+n.scale),n.count&&(n.count=+n.count);for(let r of e.split(" "))Oa.set(r,n)}function xr(i){let e=2166136261;for(let t of i)e^=t.codePointAt(0),e=Math.imul(e,16777619);return e^=e>>>15,e=Math.imul(e,2246822507),e^=e>>>13,e>>>0}function Ss(i){let e=i>>>0;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var $M=60,JM=6,mc=i=>String(i||"").normalize("NFC").replace(/[\u0000-\u001f\u007f<>]/g," ").replace(/[’‘`]/g,"'").replace(/\s+/g," ").trim().slice(0,$M).trim(),pc=i=>i.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();function Rg(i){let e=[];i.endsWith("'s")&&e.push([i.slice(0,-2)]),i.endsWith("ies")&&e.push([i.slice(0,-3)+"y","many"]),i.endsWith("ves")&&e.push([i.slice(0,-3)+"f","many"],[i.slice(0,-3)+"fe","many"]),i.endsWith("es")&&e.push([i.slice(0,-2),"many"]),i.endsWith("s")&&!i.endsWith("ss")&&e.push([i.slice(0,-1),"many"]);for(let t of["ing","ed","er","y","ly","ness","ful","ish","like"])if(i.endsWith(t)&&i.length-t.length>=3){let n=i.slice(0,-t.length);e.push([n],[n+"e"]),n.at(-1)===n.at(-2)&&e.push([n.slice(0,-1)]),n.endsWith("i")&&e.push([n.slice(0,-1)+"y"])}return i.endsWith("less")&&i.length>6&&e.push([i.slice(0,-4),"without"]),e}function KM(i){let e=n=>gr.has(n)?{idea:gr.get(n),via:n}:Oa.has(n)?{change:Oa.get(n),via:n}:null,t=e(i);if(t)return t;for(let[n,s]of Rg(i))if(t=e(n))return{...t,how:s};if(/^[a-z]+$/.test(i)){let n=null;for(let s=3;s<=i.length-3;s++){let r=e(i.slice(0,s)),a=e(i.slice(s));if(!a){for(let[o,l]of Rg(i.slice(s)))if(o.length>=3&&(a=e(o))){a.how=l;break}}if(r&&a&&(r.idea||a.idea)){let o=Math.min(s,i.length-s);(!n||o>n.score)&&(n={score:o,parts:[r,a]})}}if(n)return n.parts[1].idea?{...n.parts[1],first:n.parts[0],parts:n.parts.map(s=>s.via)}:{...n.parts[0],first:n.parts[1],parts:n.parts.map(s=>s.via)}}return null}var jM="kptbdgqxzjc",QM="lmnswvfhry";function ew(i){let e=[...pc(i)].filter(o=>/[a-z]/.test(o)),t=0,n=0,s=0,r=0;for(let o of e)jM.includes(o)?t++:QM.includes(o)&&n++,"iey".includes(o)?s++:"ou".includes(o)?r++:o==="a"&&(s+=.5,r+=.5);let a=xr(i)/4294967296;return{letters:e.length,hard:t+n?t/(t+n):a,light:s+r?s/(s+r):1-a}}var Ig=i=>{let e=pc(i),t=e.charCodeAt(0)-97;return t>=0&&t<26&&e.length===1?[.5,.12,.3,.2,.62,.4,.26,.72,.9,.08,.34,.8,.98,.86,.55,.16,.1,.68,.92,.22,.46,.74,1,.04,.78,.02][t]:xr(i)/4294967296},xp={hardLight:[["desert","stones","cactus:7,rock:12"],["volcanic","tower","rock:14,crows:3"],["snow","tent","pine:16,flag"],["moon","telescope","crystal:9,rock:9"],["desert","windmill:2","cactus:5,rock:8"],["snow","goat:4","pine:20,rock:10"]],hardDark:[["volcanic","castle","bare:9,crows:4"],["dark","tower","pine:18,lamp:2"],["autumn","train","bare:8,birch:9"],["temperate","lighthouse","rock:16,gulls:4"],["dark","bell","pine:14,rock:10"],["autumn","ruin","oak:14,crows:4"]],softLight:[["meadow","house","flower:36,birch:8"],["meadow","sheep:6","grass:40,flower:12"],["tropic","boat:2","palm:9,shell:6"],["meadow","swing","oak:7,flower:20"],["temperate","balloon:2","birch:12,rabbit:3"],["meadow","windmill","wheat:40,oak:4"]],softDark:[["temperate","bench","willow:5,lamp"],["marsh","house","reed:30,willow:4"],["temperate","mirror","willow:4,swan:2"],["dark","owl:2","oak:18,firefly:24"],["autumn","church","oak:14,lamp:2"],["temperate","dock:2","boat:2,willow:5"]]},tw={hardLight:["It sounds like something with edges.","You could strike a match on this word.","A bright, sharp sort of place. Mind your feet."],hardDark:["It sounds like a thing that was built to last, and did.","This word has a cellar.","A word like this keeps its coat on indoors."],softLight:["It sounds like it was named by somebody in a good mood.","This word leaves its windows open.","You could say this one to a horse."],softDark:["It sounds like something said late, and not very loudly.","This word is best spoken near water.","It has a hum in it. So does the island."]},$u=i=>i.split(",").map(e=>{let[t,n]=e.split(":");return{kind:t,n:n?+n:1}}),Ow=Object.values(xp).flat().flatMap(i=>[...$u(i[1]),...$u(i[2])]);function Pg(i){i=mc(i);let e=i.split(" ").filter(Boolean),t=[],n=null,s=null,r=()=>n||(n={said:[],changes:[],reasons:[]});e.forEach((l,c)=>{let h=pc(l).replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu,""),d=r();if(d.said.push(l),!h)return;let u=e.slice(c+1).some(x=>{let m=pc(x).replace(/[^\p{L}\p{N}']/gu,"");return m&&!mp.has(m)}),f=e.length===1;if(!f&&Cg.has(h)&&u){d.not=!0;return}if(!f&&mp.has(h)&&(u||s)){!u&&s&&c===e.length-1&&a(null);return}if(!f&&u&&(gp[h]||/^\d{1,7}$/.test(h))){d.count=gp[h]??Math.min(60,+h),d.counted=l,/^0+$/.test(h)&&(d.not=!0);return}let p=KM(h);if(!f&&Oa.has(h)&&(u||s)){d.changes.push({said:l,...Oa.get(h)}),u||a(null);return}a({w:h,known:p})});function a(l){let c=n;if(n=null,!!c){if(!l){s&&(s.said.push(...c.said),s.changes.push(...c.changes));return}Object.assign(c,l),t.push(c),s=c}}n&&s?(s.said.push(...n.said),s.changes.push(...n.changes)):n&&t.push({...n,w:pc(n.said.join(" ")),said:n.said,known:null});let o=t.slice(0,JM);return{text:i,islands:o.map(l=>nw(l,o.length)),left:t.length-o.length}}function nw(i,e){let t=i.w,n=Ss(xr(t)),s=ew(t),r=[...t].filter(h=>/[\p{L}\p{N}]/u.test(h)),a=[],o=i.known,l={word:t,chars:r,seed:xr(t),hard:s.hard,light:s.light,mood:"",climate:"",weather:"",time:"",main:[],also:[],tint:null,scale:1,reasons:a,line:""},c=o&&o.idea;if(!c&&o&&o.change&&i.changes.unshift({said:t,...o.change}),c){if(Object.assign(l,{climate:c.climate,weather:c.weather,time:c.time,mood:c.mood,line:c.line}),l.main=c.main.map(h=>({...h})),l.also=c.also.map(h=>({...h})),o.first){a.push(`I found two words inside it: \u201C${o.parts[0]}\u201D and \u201C${o.parts[1]}\u201D.`);let h=o.first;h.idea?(l.also.push(...h.idea.main.map(d=>({kind:d.kind,n:Math.ceil(d.n/2)}))),l.climate||(l.climate=h.idea.climate),h.idea.weather!=="clear"&&l.weather==="clear"&&(l.weather=h.idea.weather),h.idea.time==="night"&&(l.time="night"),l.line=""):i.changes.push({said:h.via,...h.change})}else o.via!==t?a.push(`I read it as a form of \u201C${o.via}\u201D, which I know.`):a.push("I know what this word means, so most of what stands here comes from its meaning.");o.how==="many"&&l.main[0]&&l.main[0].n<3&&(l.main[0].n=3),o.how==="without"&&(i.not=!0)}else{let h=(s.hard>=.5?"hard":"soft")+(s.light>=.5?"Light":"Dark"),d=xp[h][l.seed%xp[h].length];l.climate=d[0],l.main=$u(d[1]),l.also=$u(d[2]),l.weather=["clear","clear","clear","fog","cloud","wind","rain"][Math.floor(n()*7)],l.time=s.light>.72?"day":s.light>.5?"dawn":s.light>.25?"dusk":"night",l.mood={hardLight:"bright",hardDark:"dark",softLight:"warm",softDark:"calm"}[h],l.line=tw[h][Math.floor(n()*3)],o||a.push("Nobody has told me what this word means, so I went by how it sounds."),a.push(s.light>=.5?"Its vowels are light ones (i, e), so the day here is young or bright.":"Its vowels are deep ones (o, u), so it is late here.")}l.climate||(l.climate=l.weather==="storm"||l.time==="night"?"dark":"temperate"),a.push(s.hard>=.5?"Hard letters, like k, t and p, broke the land into ledges and cliffs.":"Soft letters, like l, m and s, wore the hills smooth."),a.push(`The coastline is the spelling: ${r.length===1?"one letter":r.length+" letters"}, going clockwise from the north, each pulling the shore in or pushing it out.`);for(let h of i.changes)h.tint&&(l.tint=h.tint),h.scale&&(l.scale=h.scale),h.climate&&(l.climate=h.climate),h.weather&&(l.weather=h.weather,l.told=!0),h.time&&(l.time=h.time,l.told=!0),h.count&&l.main[0]&&(l.main[0].n=h.count),h.fly&&(l.fly=!0),h.also&&l.also.push(...h.also.map(d=>({...d}))),a.push(`\u201C${String(h.said).replace(/[.,!?]+$/,"")}\u201D changed it.`);return i.count&&l.main[0]&&!i.not&&(l.main[0].n=i.count,a.push(i.count>=60&&!/^60$/.test(i.counted)?`\u201C${i.counted}\u201D did not all fit. I stopped at ${i.count}.`:`You asked for ${i.counted}. Count them.`)),i.not&&(l.gone=l.main.map(h=>h.kind),l.main=[],l.also=l.also.filter(h=>["oak","pine","birch","bare","grass","bush","rock","reed","willow","palm"].includes(h.kind)).map(h=>({kind:h.kind,n:Math.ceil(h.n/3)})),l.also.push({kind:"sign",n:1}),l.line="You asked for a place without it. There is a gap here, about the right size.",a.push("\u201CNo\u201D took the main thing away and left the space where it was.")),l.label=[].concat(i.said).join(" "),l.size=Math.min(12.5,6.5+r.length*.46)*(e>1?.88:1)*(l.main.some(h=>["castle","dragon","train","dinosaur","city"].includes(h.kind))?1.18:1)+(l.main[0]&&l.main[0].n>12&&!/plant|flutter/.test(l.main[0].kind)?1.5:0),l}function Ju(i){let e=i.islands,t=l=>(e.find(c=>c.told&&c[l])||{})[l],n={storm:7,snow:6,rain:5,ash:4,rainbow:4,fog:3,wind:2,cloud:1,clear:0},s=e.filter(l=>l.weather),r=t("weather")||s.map(l=>l.weather).sort((l,c)=>n[c]-n[l])[0]||"clear",a={};for(let l of e)l.time&&(a[l.time]=(a[l.time]||0)+1);let o=t("time")||Object.entries(a).sort((l,c)=>c[1]-l[1])[0]?.[0]||"day";return{weather:r,time:o,mood:e.at(-1).mood||"calm"}}var iw=`
pine|plant|.75|3|1|Pine|It was here before the word was.
oak|plant|1.05|3|1|Tree|It has been thinking about moving. Not today.
palm|plant|.8|3|1|Palm|It leans toward the sea, the way you lean toward a good story.
birch|plant|.6|3|1|Birch|Birches look as if somebody began to write on them and was called away.
bare|plant|.7|3|1|Bare tree|Not dead. Just not talking at the moment.
willow|plant|1.3|2|1|Willow|There is a room inside a willow. Children know this.
blossom|plant|1|3|1|Blossom tree|Ten days a year. It says that ten is plenty.
cactus|plant|.6|3|1|Cactus|Full of water, and private about it.
bamboo|plant|.35|3|1|Bamboo|It grew a little while you were reading this.
bush|plant|.5|3|1|Bush|Something in there just stopped rustling.
flower|plant|.22|5|1|Flower|It is doing this for the bees, but you may look.
sunflower|plant|.35|2|1|Sunflower|Taller than it needs to be. Good for it.
grass|plant|.2|3|1|Long grass|The wind writes on it all day and never saves.
wheat|plant|.25|2|1|Wheat|Bread, being patient.
reed|plant|.25|2|1|Reeds|They bend. That is their whole secret.
mushroom|still|.4|4|1|Mushroom|Overnight. From nothing. Nobody saw.
pumpkin|still|.45|3|1|Pumpkin|Hollow, lit, and very pleased about it.
apple|still|1.2|1|1|Apple|One bite would take you a week.
rock|still|.6|4|1|Rock|It is older than every word there is.
crystal|still|.6|4|1|Crystal|It keeps a little of the light, for later.
log|still|.7|2|1|Fallen log|It has more living in it now than when it stood.
egg|still|.5|2|1|Egg|Warm. Best to leave it where it is.
shell|shore|.35|3|1|Shell|What you hear in it is not the sea. It is you. That is better.
candle|still|.2|2|1|Candle|Somebody lit this, and then stood here a minute.
grave|still|.55|3|1|Gravestone|The rain has nearly finished reading the name.
house|still|1.75|3|1|House|There is somebody home. You can tell by the window.
barn|still|2.3|1|1|Barn|It smells of hay and of last summer.
church|still|2.1|1|1|Church|The door is not locked. It never has been.
castle|still|3.4|1|1|Castle|Forty rooms. They live in the kitchen.
tower|still|1.5|1|1|Tower|Two hundred and six steps. The view is worth about a hundred and ninety.
lighthouse|still|1.4|1|1|Lighthouse|The keeper left years ago. The light decided to stay on.
windmill|still|1.5|1|1|Windmill|It turns whether or not there is anything to grind.
city|still|1.05|5|1|Building|Fourth floor, third window: somebody is dancing while they cook.
ruin|still|1.8|2|1|Ruin|Stand here. This was the door.
pyramid|still|2.8|1|1|Pyramid|They got every corner right, and nobody wrote down how.
igloo|still|1.4|1|1|Igloo|Made of cold, to keep out the cold.
tent|still|1.2|2|1|Tent|There is a small stone under the left side. There always is.
campfire|still|.8|1|1|Campfire|It is telling the one about the sparks.
bench|still|.9|1|1|Bench|There is a small brass plate on it. It says: She loved this view.
chair|still|.5|1|1|Chair|Go on. It is yours.
table|still|1.1|1|1|Table|Somebody was in the middle of something here.
bed|still|1.2|1|1|Bed|Made this morning, by someone who was hoping you would come.
door|still|.9|1|1|Door|It opens. It goes to the other side of the door.
gate|still|1.2|1|1|Gate|Open. You are allowed.
key|still|.9|1|1|Key|It fits something you have not met yet.
well|still|.9|1|1|Well|Hello, you say. Hello, it says, a little deeper.
lamp|still|.35|1|1|Lamp|It comes on by itself. It likes to be early.
sign|still|.4|3|1|Signpost|It says: THIS WAY. It is right, as far as it goes.
postbox|still|.4|1|1|Postbox|There is one letter in it. It is good news.
fence|still|.95|1|1|Fence|It ends just over there. It is mostly an idea.
swing|still|1.2|1|1|Swing|Still moving. You only just missed them.
ladder|still|.5|1|1|Ladder|It leans on nothing at all, and has not noticed.
umbrella|still|.9|3|1|Umbrella|Room for two, if you are friends.
box|still|.55|1|1|Box|Nothing inside. The cat says that it is perfect.
chest|still|.8|1|1|Chest|Open, and full. They could not take it with them, so they left it for you.
books|still|.9|3|1|Books|This one was due back in 1974.
pencil|still|.6|2|1|Pencil|The other end is an eraser. That is what makes you brave.
piano|still|1.3|1|1|Piano|The G above middle C sticks a little. It is loved anyway.
clock|still|.9|1|1|Clock|It is right twice a day, and wise the rest of the time.
telescope|still|.8|1|1|Telescope|If you look through it, you can see somebody looking back and waving.
globe|still|1.3|1|1|Globe|You are on this somewhere.
computer|still|.8|1|1|Computer|It says: hello, world. It has meant it every time.
rocket|still|1.3|1|1|Rocket|All packed. It is only waiting for the number zero.
train|still|3|1|1|Train|It has a window seat left.
car|still|1.2|4|1|Car|There are crumbs and a map in it, and a very good song is on.
gift|still|.55|5|1|Present|It rattles. No, do not shake it.
cake|still|1.4|1|1|Cake|You get the piece with the flower on it.
teacup|still|1.3|1|1|Teacup|Still warm. Whoever it is will be right back.
bell|still|1|1|1|Bell|It is waiting to be asked.
heart|still|2|1|1|Two trees|Nobody planted them this close together. They managed that on their own.
star|still|1.1|1|1|Fallen star|It is still a bit warm. Somebody wished on this one.
moon|still|2.1|1|1|Moon|Smaller, up close. It gets that a lot.
mirror|still|2.4|1|1|Still pool|You look down. So does everyone.
stones|still|2.4|1|1|Standing stones|Someone moved these a very long way, and never explained.
statue|still|.8|1|1|Statue|Nobody remembers who it is. It is still standing up straight.
snowman|still|.7|1|1|Snowman|He has not been told about spring. Please do not.
scarecrow|still|.6|1|1|Scarecrow|The crows come to him with their problems.
beehive|still|.55|1|1|Beehive|Forty thousand sisters, one plan.
nest|still|1.2|1|1|Nest|It was built with no hands at all.
bones|still|2.2|1|1|Old bones|Something enormous lay down here and became a place.
skull|still|.6|1|1|Skull|It is smiling. They always are, once it is over.
sword|still|.8|1|1|Sword in a stone|It has been waiting for the right person. Most people do not try.
anchor|still|.8|1|1|Anchor|It held.
flag|plant|.35|4|1|Flag|It stands for this exact spot.
ball|still|.5|3|1|Ball|Whoever kicked it is hiding.
bridge|still|2.2|1|1|Half a bridge|This is as far as anybody got. The view is good from the end.
dock|shore|1.5|1|1|Dock|The boards are warm. Take your shoes off.
person|walk|.35|6|1|Somebody|They have a name, and a favorite song, and somewhere to be later.
people|walk|.35|6|1|Somebody|They were talking about you. It was all good.
child|hop|.3|6|1|Child|They are being a horse. Please do not point it out.
robot|walk|.45|2|1|Robot|It stops for beetles. Nobody programmed that.
sheep|walk|.55|2|1|Sheep|It has nothing to add.
cow|walk|.8|3|1|Cow|She has considered the matter, and it is lunch.
pig|walk|.55|2|1|Pig|Cleverer than you would think. It has thought so too.
goat|hop|.5|2|1|Goat|It has just eaten the sign.
horse|walk|.85|3|1|Horse|It would let you, if you asked it properly.
deer|walk|.6|2|1|Deer|Do not breathe. There. It saw you, and it stayed.
reindeer|walk|.65|1|1|Reindeer|It has a big night coming up.
rabbit|hop|.3|3|1|Rabbit|It has somewhere to be, and it is late.
mouse|hop|.22|2|1|Mouse|To a mouse, you are weather.
cat|walk|.35|4|1|Cat|It will come to you when it has finished ignoring you.
dog|hop|.42|4|1|Dog|He is very good. Tell him.
fox|walk|.45|1|1|Fox|It has already forgotten what you were going to say.
wolf|walk|.55|2|1|Wolf|It is counting its friends.
bear|slow|.9|2|1|Bear|It is only big. That is not the same as angry.
lion|slow|.8|2|1|Lion|He yawns. That was the roar. You had the small one.
elephant|slow|1.5|1|1|Elephant|She remembers your grandmother.
giraffe|slow|.9|1|1|Giraffe|It is raining up there already.
camel|slow|.85|1|1|Camel|It knows a shorter way, and it is not going to tell you.
monkey|hop|.35|2|1|Monkey|It has your hat. You did not have a hat.
penguin|walk|.3|1|1|Penguin|It has brought you a pebble. This is serious.
frog|hop|.25|2|1|Frog|It was a prince once. It prefers this.
turtle|slow|.6|1|1|Turtle|At home already, wherever it goes.
crab|walk|.3|2|1|Crab|It is going that way. No, that way.
dinosaur|slow|1.7|2|1|Dinosaur|Sixty-six million years late, and very sorry.
dragon|still|2.8|1|1|Dragon|Asleep with one eye open. The eye likes you.
bird|hop|.25|3|1|Bird|It is telling everyone that you are here.
owl|still|.5|2|1|Owl|It turned its head all the way round to look at you. Take it as a compliment.
ghost|hover|.5|1|.7|Ghost|It only wanted to know what year it is.
duck|swim|.4|2|1|Duck|Calm on top. You should see the feet.
swan|swim|.6|1|1|Swan|It knows.
shark|swim|1.2|1|1|Shark|It is more afraid of soup than you are of it.
boat|bob|1.2|4|1|Boat|There is a coat in it, folded, for whoever gets cold.
ship|bob|3|1|1|Ship|It leaves with the tide. Everybody says that, and then it does.
fish|leap|.5|4|1|Fish|For one second it saw all of this. It has gone down to tell the others.
whale|leap|2.6|1|1|Whale|It holds its breath for an hour so that it can go and think.
gulls|flock|.4|1|6|Gull|It is not laughing at you. It is only laughing.
birds|flock|.4|3|5|Bird|It knows the way by heart, and has never done it before.
crows|flock|.4|1|4|Crow|It will tell its children about your face.
balloon|hover|1|5|3.6|Balloon|There is a very quiet person in the basket, looking at everything.
kite|hover|.5|4|4.2|Kite|Somebody at the other end of this is ten feet tall.
lantern|hover|.4|3|2.6|Paper lantern|There is something written on it. It is not for us.
butterfly|flutter|.2|1|1|Butterfly|Two weeks to live, and look how it is spending them.
firefly|flutter|.2|1|1|Firefly|Here. Here. Here.
bees|flutter|.2|1|1|Bee|It is late for a flower.
smoke|smoke|0|1|1|Smoke|Somebody is cooking.
`.trim(),wt=new Map;for(let i of iw.split(`
`)){let[e,t,n,s,r,a,o]=i.split("|");wt.set(e,{kind:e,how:t,room:+n,versions:+s,size:+r,name:a,say:o})}wt.set("tree",{...wt.get("oak")});wt.set("snowflake",wt.get("crystal"));var $t=(i,e,t)=>i+(e-i)*t,yt=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),Dn=(i,e,t)=>{let n=yt((t-i)/(e-i));return n*n*(3-2*n)};function sw(i){let e=new Uint8Array(512),t=Array.from({length:256},(s,r)=>r);for(let s=255;s>0;s--){let r=Math.floor(i()*(s+1));[t[s],t[r]]=[t[r],t[s]]}for(let s=0;s<512;s++)e[s]=t[s&255];let n=(s,r)=>e[e[s&255]+(r&255)]/255;return(s,r)=>{let a=Math.floor(s),o=Math.floor(r),l=s-a,c=r-o;return l=l*l*(3-2*l),c=c*c*(3-2*c),$t($t(n(a,o),n(a+1,o),l),$t(n(a,o+1),n(a+1,o+1),l),c)}}var rw={temperate:{g:["#7fa652","#6d9848"],hi:"#8d9478",s:"#e3cf9d",r:["#8f8b82","#a19c91"],h:3.1,leaf:["#5f9a48","#4c8740","#78ab50"],sea:["#1f6f8f","#4fb3b8"]},meadow:{g:["#93bc55","#82b04d"],hi:"#a3bf69",s:"#ecd9a8",r:["#a09a8c","#b2ac9d"],h:1.9,leaf:["#6fae4a","#5c9e45","#8bbd55"],sea:["#2a83a6","#6fcac4"]},autumn:{g:["#b2944a","#9f8a45"],hi:"#a88a5c",s:"#dcc08f",r:["#8d8074","#a0917f"],h:2.6,leaf:["#d8792f","#c9512e","#e5a83a","#b8442c"],sea:["#2c6076","#6fa3a0"]},snow:{g:["#f1f6fa","#e4edf4"],hi:"#ffffff",s:"#cfdbe3",r:["#8b96a3","#9fa9b4"],h:3.6,leaf:["#5f8f6a","#4d7f60"],snow:1,sea:["#2b5f80","#8fc3d4"]},desert:{g:["#e2b46c","#d9a75f"],hi:"#c98a55",s:"#efd39a",r:["#b8794d","#c98d5c"],h:2.4,leaf:["#8fa052","#7d9048"],sea:["#1c7b96","#5cc7bf"],dune:1},tropic:{g:["#6fb254","#5aa24a"],hi:"#5f9a50",s:"#f6e4b4",r:["#7f7a72","#938d83"],h:2.5,leaf:["#3f9a4a","#56b04e","#2f8545"],sea:["#0f86a8","#5fe0cf"],beach:1},volcanic:{g:["#75686a","#655a5e"],hi:"#564c50",s:"#655e63",r:["#6d6266","#84777a"],h:5.2,leaf:["#7a7a48","#6a6b40"],sea:["#1d4256","#4c7d84"],cone:1},marsh:{g:["#76834a","#667645"],hi:"#7d8a55",s:"#8a7f5c",r:["#6f6d62","#817e70"],h:1.05,leaf:["#6d8a45","#5a7a3f"],sea:["#33564f","#7f9a72"]},moon:{g:["#b9b7be","#a9a7b0"],hi:"#d6d4da",s:"#c9c7cd",r:["#8b8994","#9c9aa5"],h:2,leaf:["#8fb0a8","#7d9f9c"],sea:["#2a3358","#6f7fb5"],crater:1},dark:{g:["#4d7a52","#416b4b"],hi:"#5c7f62",s:"#a89f86",r:["#666a72","#787c84"],h:2.8,leaf:["#3c7050","#2f6048","#4d8058"],sea:["#17405c","#3f8a94"]}},Ku=class{constructor(e,t,n){Object.assign(this,{isle:e,cx:t,cz:n,R:e.size,c:rw[e.climate]});let s=Ss(e.seed^5369127),r=this.n=sw(s);if(this.spin=s()*6.283,this.letters=e.chars.length?e.chars.map(Ig):[.5],this.letters.length<3)for(;this.letters.length<3;)this.letters.push(.5);this.H=this.c.h*$t(.85,1.35,e.hard)*$t(.55,1,e.size/12),this.off=[s()*90,s()*90],this.flat=[],this.craters=this.c.crater?Array.from({length:5},()=>{let a=s()*6.283,o=Math.sqrt(s())*this.R*.7;return[Math.cos(a)*o,Math.sin(a)*o,.9+s()*1.5]}):[]}shore(e){let t=this.letters,n=((e/6.28318531+.25)%1+1)%1*t.length,s=Math.floor(n),r=n-s,a=(1-Math.cos(r*Math.PI))/2;return this.R*$t(.62,1.12,$t(t[s%t.length],t[(s+1)%t.length],a))}raw(e,t){let{c:n,isle:s,n:r}=this,a=Math.hypot(e,t),o=this.shore(Math.atan2(t,e))*(1+(r(e*.5+40,t*.5+40)-.5)*.16),l=a/o;if(l>1.6)return-4;let[c,h]=this.off,d=r(e*.16+c,t*.16+h),u=r(e*.42+h,t*.42+c),f=Dn(n.beach?.86:.97,.2,l),p=f*this.H*(.28+d*.95+u*.22),x=1-Math.abs(r(e*.22+9+c,t*.22+h)*2-1);if(p+=f*x*x*s.hard*this.H*.45,n.dune&&(p+=f*Math.sin((e+t*.5)*.9+u*4)*.22),n.cone){let g=a/o;p=f*.5+Math.pow(yt(1-g),1.35)*this.H*1.75+u*.5*f;let y=2.1;a<y&&(p=Math.min(p,p-(1-a/y)*2.4))}for(let[g,y,_]of this.craters){let v=Math.hypot(e-g,t-y)/_;v<1.4&&(p+=v<1?-(1-v*v)*.55*f:(1.4-v)*.55*f)}if(s.hard>.45&&!n.cone){let y=p/.85,_=y-Math.floor(y),v=(Math.floor(y)+Dn(.32,.68,_))*.85;p=$t(p,v,(s.hard-.45)*1.6*Dn(.3,.9,p))}let m=.42*Dn(1.02,.84,l);return p+=m,l>.94&&(p-=Dn(.94,1.5,l)*4.4),p}h(e,t){let n=this.raw(e,t);for(let s of this.flat){let r=Math.hypot(e-s.x,t-s.z);r<s.r*1.6&&(n=$t(n,s.y,1-Dn(s.r*.85,s.r*1.6,r)))}return n}level(e,t,n,s){this.flat.push({x:e,z:t,r:n,y:s??Math.max(.75,this.h(e,t))})}steep(e,t){return Math.hypot(this.h(e+.4,t)-this.h(e-.4,t),this.h(e,t+.4)-this.h(e,t-.4))/(2*.4)}mesh(){let{c:e,n:t,isle:n}=this,s=this.R*1.5,r=Math.round(s*2/.5),a=s*2/r,o=Ss(n.seed^77),l=[];for(let S=0;S<=r;S++)for(let w=0;w<=r;w++){let C=-s+w*a+(o()-.5)*a*.55,b=-s+S*a+(o()-.5)*a*.55;l.push([C,this.h(C,b),b])}let c=[],h=[],d=new ie,u=n.tint&&new ie(n.tint),f=e.g.map(S=>new ie(S)),p=new ie(e.s),x=new ie(e.hi),m=e.r.map(S=>new ie(S)),g=new ie(e.sea[1]).lerp(p,.55),y=(S,w,C)=>{if(S[1]<-3.6&&w[1]<-3.6&&C[1]<-3.6)return;let b=(S[1]+w[1]+C[1])/3,E=(S[0]+w[0]+C[0])/3,P=(S[2]+w[2]+C[2])/3,R=w[0]-S[0],D=w[1]-S[1],O=w[2]-S[2],G=C[0]-S[0],U=C[1]-S[1],B=C[2]-S[2],z=O*G-R*B,Q=D*B-O*U,ne=R*U-D*G,me=Math.abs(z)/Math.hypot(Q,z,ne),ye=t(E*.35+7,P*.35+3);d.copy(f[0]).lerp(f[1],ye),u&&d.lerp(u,.42),b>this.H*.85&&d.lerp(x,Dn(this.H*.85,this.H*1.4,b)*.8),me<.8&&b>.3&&!e.dune&&d.lerp(m[ye>.5?1:0],Dn(.84,.62,me)),b<.62&&d.copy(p).lerp(f[0],Dn(.3,.62,b+(ye-.5)*.2)),b<0&&d.lerp(g,Dn(0,-1.6,b)),e.cone&&Math.hypot(E,P)<1.75&&d.set(ye>.45?"#ff7a26":"#ffb03a"),d.offsetHSL(0,0,(o()-.5)*.028),c.push(...S,...w,...C);for(let Ce=0;Ce<3;Ce++)h.push(d.r,d.g,d.b)};for(let S=0;S<r;S++)for(let w=0;w<r;w++){let C=l[S*(r+1)+w],b=l[S*(r+1)+w+1],E=l[(S+1)*(r+1)+w],P=l[(S+1)*(r+1)+w+1];w+S&1?(y(C,E,b),y(b,E,P)):(y(C,E,P),y(C,P,b))}let _=new Ne;_.setAttribute("position",new pe(c,3)),_.setAttribute("color",new pe(h,3));let v=new Float32Array(c.length/3);if(e.cone)for(let S=0;S<v.length;S+=3)Math.hypot((c[S*3]+c[S*3+3]+c[S*3+6])/3,(c[S*3+2]+c[S*3+5]+c[S*3+8])/3)<1.75&&(v[S]=v[S+1]=v[S+2]=1.6);return _.setAttribute("glow",new Je(v,1)),_.setAttribute("sway",new Je(new Float32Array(c.length/3),1)),_.computeVertexNormals(),_}};var nn=i=>new ie(i),aw={dawn:{top:"#6f8fc4",low:"#ffd2b0",sun:"#ffc79a",si:2.9,hi:2.3,hs:"#e6dcf0",hg:"#c9a596",dir:[-.82,.4,.22],night:.35,star:.12,sea:.92},day:{top:"#4f9bdc",low:"#d3ecf5",sun:"#fff3dc",si:3.5,hi:2.35,hs:"#e6f3ff",hg:"#cfc3a4",dir:[-.55,.85,.5],night:0,star:0,sea:1.05},dusk:{top:"#46488c",low:"#ff9f6b",sun:"#ff9b5c",si:3,hi:1.9,hs:"#cdb0dd",hg:"#b0807a",dir:[.85,.34,.1],night:.62,star:.25,sea:.74},night:{top:"#0a1130",low:"#2b3d6e",sun:"#a9c0ff",si:1.7,hi:1.75,hs:"#8aa0dd",hg:"#4a5680",dir:[.5,.72,.35],night:1,star:1,sea:.42}},ow={clear:{grey:0,dim:1,fog:1,cloud:5},wind:{grey:.06,dim:1,fog:1,cloud:9},cloud:{grey:.45,dim:.55,fog:.8,cloud:16},rainbow:{grey:.12,dim:1,fog:.95,cloud:8},rain:{grey:.68,dim:.4,fog:.62,cloud:18},storm:{grey:.85,dim:.25,fog:.52,cloud:22},snow:{grey:.5,dim:.55,fog:.6,cloud:14},fog:{grey:.5,dim:.5,fog:.34,cloud:4},ash:{grey:.55,dim:.6,fog:.55,cloud:12}},ju=class{constructor(e){this.scene=e,this.t=0,this.flash=0,this.nextBolt=3,this.u={uTime:{value:0},uNight:{value:0},uWind:{value:.06}},e.fog=new Zs("#d3ecf5",60,240),this.sun=new ar("#fff",3),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(2048,2048),this.sun.shadow.bias=-6e-4,this.sun.shadow.normalBias=.035,this.sun.shadow.radius=3,e.add(this.sun,this.sun.target),this.hemi=new ir("#fff","#888",1.5),e.add(this.hemi),this.lamps=Array.from({length:6},()=>{let t=new rr("#ffb866",0,11,1.5);return e.add(t),t}),this.su={top:{value:nn("#fff")},low:{value:nn("#fff")},sunC:{value:nn("#fff")},dir:{value:new I(0,1,0)},star:{value:0},disc:{value:1},uTime:this.u.uTime},this.dome=new rt(new ps(480,32,20),new At({side:jt,depthWrite:!1,fog:!1,uniforms:this.su,vertexShader:"varying vec3 d; void main(){ d = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",fragmentShader:`varying vec3 d; uniform vec3 top, low, sunC, dir; uniform float star, disc, uTime;
        float h3(vec3 p){ p = fract(p*vec3(.1031,.1030,.0973)); p += dot(p, p.yxz+33.33); return fract((p.x+p.y)*p.z); }
        void main(){ vec3 n = normalize(d); float y = max(n.y, 0.); vec3 c = mix(low, top, pow(smoothstep(0., .75, y), .62));
          float s = max(dot(n, dir), 0.); c += sunC * (pow(s, 18.)*.22 + pow(s, 260.)*.35) * disc; c = mix(c, mix(sunC, vec3(1.), .55), smoothstep(.9991, .9995, s) * disc);
          vec3 g = floor(n*170.); vec3 f = fract(n*170.)-.5; float r = h3(g); float tw = .65 + .35*sin(uTime*1.7 + r*400.);
          c += star * step(.9965, r) * smoothstep(.42, .05, length(f)) * tw * smoothstep(.02, .3, n.y);
          gl_FragColor = vec4(c, 1.);
          #include <colorspace_fragment>
        }`})),this.dome.renderOrder=-10,this.dome.frustumCulled=!1,e.add(this.dome),this.makeSea(),this.makeClouds(),this.makeFalling(),this.makeRainbow(),this.makeBolt(),this.now=null,this.goal=this.look("day","clear"),this.set("day","clear",!0)}look(e,t){let n=aw[e],s=ow[t],r=nn(e==="night"?"#1c2440":e==="day"?"#aebbc4":e==="dawn"?"#9a9aa8":"#6a6c80");return{top:nn(n.top).lerp(r,s.grey*.9),low:nn(n.low).lerp(r,s.grey*.95),sun:nn(n.sun),si:n.si*s.dim,hi:n.hi*$t(1,1.12,s.grey),hs:nn(n.hs),hg:nn(n.hg),dir:new I(...n.dir).normalize(),night:Math.max(n.night,s.grey>.6?.4:0),star:n.star*(1-s.grey),disc:1-Math.min(1,s.grey*1.7),fog:s.fog,sea:n.sea*$t(1,.8,s.grey),cloud:s.cloud,cc:nn(e==="night"?"#46558a":e==="dusk"?"#f0b3a0":e==="dawn"?"#ffe4d6":"#ffffff").lerp(r,s.grey*.75),ash:t==="ash"?1:0,rain:t==="rain"?.75:t==="storm"?1:0,snow:t==="snow"?1:0,bow:t==="rainbow"&&e!=="night"?1:0,storm:t==="storm"?1:0,wind:t==="wind"?.2:t==="storm"?.24:t==="fog"?.025:.065}}set(e,t,n){this.hour=e,this.weather=t,this.goal=this.look(e,t),n&&(this.now=this.look(e,t),this.apply())}makeSea(){let e=new Bi(620,620,200,200);e.rotateX(-Math.PI/2);let t=e.attributes.position;for(let n=0;n<t.count;n++){let s=t.getX(n)/310,r=t.getZ(n)/310;t.setXYZ(n,Math.sign(s)*Math.pow(Math.abs(s),1.9)*310,0,Math.sign(r)*Math.pow(Math.abs(r),1.9)*310)}this.depth=new Qt(new Uint8Array(4),1,1,Ms),this.depth.needsUpdate=!0,this.seaU=oc.merge([xe.fog,{deep:{value:nn("#1f6f8f")},shal:{value:nn("#4fb3b8")},low:{value:nn("#fff")},top:{value:nn("#fff")},sunC:{value:nn("#fff")},dir:{value:new I},lit:{value:1},wave:{value:.1},box:{value:new I(0,0,1)},depth:{value:null},disc:{value:1}}]),this.seaU.uTime=this.u.uTime,this.seaU.depth.value=this.depth,this.sea=new rt(e,new At({fog:!0,uniforms:this.seaU,vertexShader:`#include <fog_pars_vertex>
        varying vec3 w; uniform float uTime, wave;
        float W(vec2 p){ return sin(p.x*.55+uTime*.9)*.5 + sin(p.y*.7-uTime*.75+p.x*.25)*.42 + sin((p.x+p.y)*1.25+uTime*1.5)*.22; }
        void main(){ vec4 q = modelMatrix*vec4(position,1.); float far = smoothstep(140., 30., length(q.xz)); q.y += W(q.xz)*wave*far; w = q.xyz; vec4 mvPosition = viewMatrix*q; gl_Position = projectionMatrix*mvPosition;
        #include <fog_vertex>
        }`,fragmentShader:`#include <common>
        #include <fog_pars_fragment>
        varying vec3 w; uniform vec3 deep, shal, low, top, sunC, dir, box; uniform float uTime, lit, disc; uniform sampler2D depth;
        float n2(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); 
          #define H(a) fract(sin(dot(a, vec2(12.9898,78.233)))*43758.5453)
          return mix(mix(H(i),H(i+vec2(1,0)),f.x),mix(H(i+vec2(0,1)),H(i+vec2(1,1)),f.x),f.y); }
        void main(){
          vec3 n = normalize(cross(dFdx(w), dFdy(w))); if (n.y < 0.) n = -n; vec3 v = normalize(cameraPosition - w);
          vec2 uv = (w.xz - box.xy)/box.z + .5; float d = 1.; if (uv.x > 0. && uv.x < 1. && uv.y > 0. && uv.y < 1.) d = texture2D(depth, uv).r;   // 0 at the shore, 1 is deep
          float sh = 1. - smoothstep(0., .85, d); vec3 c = mix(deep, shal, sh*sh*.95 + .05) * lit;
          float fr = pow(1. - max(dot(n, v), 0.), 3.5); c = mix(c, mix(low, top, .35), clamp(fr, 0., 1.)*.62);
          vec3 r = reflect(-v, n); c += sunC * pow(max(dot(r, dir), 0.), 90.) * .7 * disc;
          float line = d*7. - uTime*.45 + n2(w.xz*.7)*1.6; float band = smoothstep(.72, .95, fract(line)) * (1. - smoothstep(.02, .42, d)); float edge = 1. - smoothstep(.0, .055, d + (n2(w.xz*1.8+uTime*.3)-.5)*.05);
          c = mix(c, vec3(1.)*(.35+.65*lit), clamp(band*.55 + edge*.8, 0., .85));
          gl_FragColor = vec4(c, 1.);
          #include <colorspace_fragment>
          #include <fog_fragment>
        }`})),this.sea.frustumCulled=!1,this.scene.add(this.sea)}shores(e,t,n,s){let a=new Uint8Array(82944);for(let h=0;h<288;h++)for(let d=0;d<288;d++){let u=t+((d+.5)/288-.5)*s,f=n+((h+.5)/288-.5)*s,p=-4;for(let x of e)Math.abs(u-x.cx)<x.R*1.9&&Math.abs(f-x.cz)<x.R*1.9&&(p=Math.max(p,x.h(u-x.cx,f-x.cz)));a[h*288+d]=yt(-p/3.2)*255}this.depth.dispose(),this.depth=new Qt(a,288,288,Ms),this.depth.magFilter=this.depth.minFilter=xt,this.depth.needsUpdate=!0,this.seaU.depth.value=this.depth,this.seaU.box.value.set(t,n,s);let o=h=>{let d=new ie(0,0,0);for(let u of e)d.add(nn(u.c.sea[h]));return d.multiplyScalar(1/e.length)};this.seaGoal=[o(0),o(1)],this.reach=s;let l=this.sun.shadow.camera,c=s*.42;l.left=l.bottom=-c,l.right=l.top=c,l.near=1,l.far=s*2.4,l.updateProjectionMatrix(),this.mid=new I(t,0,n)}makeClouds(){let e=new Qn(1,1),t=24,n=6;this.cm=new gi({color:"#fff",flatShading:!0,emissive:"#fff",emissiveIntensity:.28}),this.clouds=new Kn(e,this.cm,t*n),this.clouds.frustumCulled=!1,this.cd=[];let s=7,r=()=>(s=s*16807%2147483647)/2147483647;for(let a=0;a<t;a++){let o=Array.from({length:n},(l,c)=>[(c-n/2)*2.4+r()*2,r()*1.4-Math.abs(c-2.5)*.4,r()*3.4-1.7,1.7+r()*1.9-Math.abs(c-2.5)*.35]);this.cd.push({x:r()*300-150,y:27+r()*16,z:-150+r()*240,sp:.5+r()*.8,puffs:o,grow:0})}this.scene.add(this.clouds)}makeFalling(){let t=new Float32Array(15600),n=new Float32Array(2600*2);for(let l=0;l<2600;l++){let c=Math.random(),h=Math.random(),d=Math.random();t.set([c,h,d,c,h,d],l*6),n[l*2+1]=1}let s=new Ne;s.setAttribute("position",new Je(t,3)),s.setAttribute("k",new Je(n,1)),this.rainU={uTime:this.u.uTime,mid:{value:new I},a:{value:0},w:{value:.1}},this.rain=new dn(s,new At({transparent:!0,depthWrite:!1,uniforms:this.rainU,vertexShader:"attribute float k; uniform float uTime, w; uniform vec3 mid; void main(){ vec3 p = position; p.y = fract(p.y - uTime*(1.1+p.x*.3)); p = (p-vec3(.5,0.,.5))*vec3(70.,26.,70.); p.y -= k*.75; p.x += p.y*w + k*0.; gl_Position = projectionMatrix*viewMatrix*vec4(p+mid,1.); }",fragmentShader:"uniform float a; void main(){ gl_FragColor = vec4(.82,.9,1.,a*.42); }"}));let r=1500,a=new Float32Array(r*3);for(let l=0;l<r*3;l++)a[l]=Math.random();let o=new Ne;o.setAttribute("position",new Je(a,3)),this.snowU={uTime:this.u.uTime,mid:{value:new I},a:{value:0},c:{value:nn("#fff")},px:{value:1}},this.snow=new ki(o,new At({transparent:!0,depthWrite:!1,uniforms:this.snowU,vertexShader:"uniform float uTime, px; uniform vec3 mid; void main(){ vec3 p = position; p.y = fract(p.y - uTime*(.05+p.x*.035)); p.x = fract(p.x + uTime*.012 + sin(uTime*.6+p.z*40.)*.008); p = (p-vec3(.5,0.,.5))*vec3(64.,24.,64.); vec4 m = viewMatrix*vec4(p+mid,1.); gl_Position = projectionMatrix*m; gl_PointSize = px*(90.+position.z*90.)/-m.z; }",fragmentShader:"uniform float a; uniform vec3 c; void main(){ float d = length(gl_PointCoord-.5); gl_FragColor = vec4(c, a*smoothstep(.5,.3,d)); }"}));for(let l of[this.rain,this.snow])l.frustumCulled=!1,this.scene.add(l)}makeRainbow(){this.bowU={a:{value:0}},this.bow=new rt(new tr(46,56,80,1,0,Math.PI),new At({transparent:!0,depthWrite:!1,side:tn,uniforms:this.bowU,vertexShader:"varying float r; void main(){ r = (length(position.xy)-46.)/10.; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying float r; uniform float a; void main(){ float h = (1.-r)*.78; vec3 c = clamp(abs(mod(h*6.+vec3(0.,4.,2.),6.)-3.)-1.,0.,1.); c = mix(c, vec3(1.), .15); gl_FragColor = vec4(c, a*.5*smoothstep(0.,.18,r)*smoothstep(1.,.82,r)); }"})),this.bow.position.set(6,-6,-62),this.scene.add(this.bow)}makeBolt(){this.bolt=new dn(new Ne,new Gt({color:"#f4f0ff",fog:!1})),this.bolt.visible=!1,this.scene.add(this.bolt)}strike(){let e=[],t=(this.mid?.x||0)+Math.random()*60-30,n=42,s=(this.mid?.z||0)-30-Math.random()*30;for(;n>0;){let r=t+Math.random()*5-2.5,a=n-2-Math.random()*3,o=s+Math.random()*3-1.5;for(let l of[0,.09,-.09])e.push(t+l,n,s,r+l,a,o);Math.random()<.25&&e.push(t,n,s,t+Math.random()*10-5,n-6,s),t=r,n=a,s=o}this.bolt.geometry.dispose(),this.bolt.geometry=new Ne().setAttribute("position",new pe(e,3)),this.flash=1,this.onThunder?.()}apply(){let e=this.now,t=this.su;t.top.value.copy(e.top),t.low.value.copy(e.low),t.sunC.value.copy(e.sun),t.dir.value.copy(e.dir).normalize(),t.star.value=e.star,t.disc.value=e.disc,this.scene.fog.color.copy(e.low);let n=this.reach||40;this.scene.fog.near=(n*1.3+12)*e.fog,this.scene.fog.far=45+(n*1.7+95)*e.fog,this.sun.color.copy(e.sun),this.sun.intensity=e.si,this.hemi.intensity=e.hi+this.flash*2.2,this.hemi.color.copy(e.hs),this.hemi.groundColor.copy(e.hg);let s=this.mid||new I;this.sun.target.position.copy(s),this.sun.position.copy(s).addScaledVector(t.dir.value,n*1.1),this.u.uNight.value=e.night,this.u.uWind.value=e.wind;let r=this.seaU;r.low.value.copy(e.low),r.top.value.copy(e.top),r.sunC.value.copy(e.sun),r.dir.value.copy(t.dir.value),r.lit.value=e.sea,r.wave.value=.07+e.wind*.75,r.disc.value=e.disc,this.rainU.a.value=e.rain,this.rain.visible=e.rain>.01,this.rainU.w.value=e.wind*.8;let a=Math.max(e.snow,e.ash);this.snowU.a.value=a*.9,this.snow.visible=a>.01,this.snowU.c.value.set(e.ash>e.snow?"#6e6460":"#ffffff"),this.bowU.a.value=e.bow,this.bow.visible=e.bow>.01,this.cm.color.copy(e.cc),this.cm.emissive.copy(e.cc),this.rainU.mid.value.copy(s),this.snowU.mid.value.copy(s)}update(e,t){this.t+=e,this.u.uTime.value=this.t;let n=1-Math.exp(-e*1.6),s=this.now,r=this.goal;for(let l in r){let c=s[l],h=r[l];c.isColor||c.isVector3?c.lerp(h,n):s[l]=$t(c,h,n)}this.seaGoal&&(this.seaU.deep.value.lerp(this.seaGoal[0],n),this.seaU.shal.value.lerp(this.seaGoal[1],n)),this.flash=Math.max(0,this.flash-e*2.6),this.bolt.visible=this.flash>.55,s.storm>.6&&(this.nextBolt-=e)<0&&(this.strike(),this.nextBolt=5+Math.random()*9),this.apply(),this.dome.position.copy(t.position);let a=this.M||(this.M=new Oe),o=0;this.cd.forEach((l,c)=>{l.x+=e*l.sp*(1+s.wind*14),l.x>150&&(l.x=-150),l.grow+=((c<s.cloud?1:0)-l.grow)*n;for(let h of l.puffs){let d=h[3]*l.grow*Math.min(1,(150-Math.abs(l.x))/20);a.makeScale(Math.max(d,1e-4)*1.25,Math.max(d,1e-4)*.72,Math.max(d,1e-4)),a.setPosition(l.x+h[0],l.y+h[1],l.z+h[2]),this.clouds.setMatrixAt(o++,a)}}),this.clouds.instanceMatrix.needsUpdate=!0}};function yp(i,e={}){let t=new gi({vertexColors:!0,...e});return t.onBeforeCompile=n=>{Object.assign(n.uniforms,i),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
attribute float glow; attribute float sway; varying float vGlow; uniform float uTime, uWind;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vGlow = glow; if (sway > 0.) { vec3 at = vec3(0.);
        #ifdef USE_INSTANCING
          at = instanceMatrix[3].xyz;
        #endif
        float b = sin(uTime*(1.2+uWind*6.) + at.x*.6 + at.z*.45) + .4*sin(uTime*3.1 + at.x*1.7); transformed.x += (b*.6+.9)*uWind*sway; transformed.z += b*.35*uWind*sway; }`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying float vGlow; uniform float uNight;`).replace("#include <emissivemap_fragment>","totalEmissiveRadiance += diffuseColor.rgb * vGlow * (.12 + uNight*1.15);")},t}var Lg=new Oe,lw=new Et,Dg=new un,Vn=new I,cw=new I,Qu=new ie,Ng={},Ba=(i,e)=>Ng[i]||(Ng[i]=e().toNonIndexed?hw(e()):e()),hw=i=>(i.index?i.toNonIndexed():i).attributes.position.array,za=class{constructor(e,t=0){this.r=e,this.p=[],this.c=[],this.g=[],this.sway=t}add(e,t,n,s,r,a,o,l,c={}){Dg.set(c.rx||0,c.ry||0,c.rz||0,"YXZ"),Lg.compose(Vn.set(n,s,r),lw.setFromEuler(Dg),cw.set(a,o,l));let h=c.jit??.05,d=c.wob||0,u=this.r,f=d?new Map:null;for(let p=0;p<e.length;p+=9){Qu.set(t).offsetHSL(0,0,(u()-.5)*h);for(let x=0;x<9;x+=3){if(Vn.set(e[p+x],e[p+x+1],e[p+x+2]),d){let m=Vn.x.toFixed(2)+Vn.y.toFixed(2)+Vn.z.toFixed(2),g=f.get(m);g||f.set(m,g=[1+(u()-.5)*d,1+(u()-.5)*d,1+(u()-.5)*d]),Vn.x*=g[0],Vn.y*=g[1],Vn.z*=g[2]}Vn.applyMatrix4(Lg),this.p.push(Vn.x,Vn.y,Vn.z),this.c.push(Qu.r,Qu.g,Qu.b),this.g.push(c.glow||0)}}return this}box(e,t,n,s,r=0,a=0,o=0,l){return this.add(Ba("box",()=>new mi(1,1,1).translate(0,.5,0)),s,r,a,o,e,t,n,l)}cyl(e,t,n,s,r=0,a=0,o=0,l={}){let c=l.n||7,h=e/(t||1e-6);return this.add(Ba(`cyl${c}|${h.toFixed(3)}|${l.open||0}`,()=>new us(h,1,1,c,1,!!l.open).translate(0,.5,0)),s,r,a,o,t,n,t,l)}cone(e,t,n,s=0,r=0,a=0,o={}){let l=o.n||7;return this.add(Ba("cone"+l,()=>new ds(1,1,l).translate(0,.5,0)),n,s,r,a,e,t,e*(o.flat||1),o)}ball(e,t,n=0,s=0,r=0,a={}){let o=a.n??1;return this.add(Ba("ball"+o,()=>new Qn(1,o)),t,n,s,r,e*(a.sx||1),e*(a.sy||1),e*(a.sz||1),a)}ring(e,t,n,s=0,r=0,a=0,o={}){let l=o.n||14,c=o.arc||Math.PI*2,h=(t/e).toFixed(3);return this.add(Ba(`ring${l}|${h}|${c}`,()=>new nr(1,+h,5,l,c)),n,s,r,a,e,e,e,o)}roof(e,t,n,s,r=0,a=0,o=0,l){return this.add(Ba("roof",()=>[-.5,0,.5,.5,0,.5,0,1,.5,.5,0,-.5,-.5,0,-.5,0,1,-.5,-.5,0,-.5,-.5,0,.5,0,1,.5,-.5,0,-.5,0,1,.5,0,1,-.5,.5,0,.5,.5,0,-.5,0,1,-.5,.5,0,.5,0,1,-.5,0,1,.5,-.5,0,-.5,.5,0,-.5,.5,0,.5,-.5,0,-.5,.5,0,.5,-.5,0,.5]),s,r,a,o,e,t,n,l)}tri(e,t,n={}){return this.add(n.two===!1?e:[...e,...uw(e)],t,0,0,0,1,1,1,n)}mark(){return this.p.length}done(){let e=new Ne,t=this.p.length/3,n=new Float32Array(t),s=.001;for(let r=0;r<t;r++)s=Math.max(s,this.p[r*3+1]);for(let r=0;r<t;r++)n[r]=this.sway*Math.pow(Math.max(0,this.p[r*3+1])/s,1.6);return e.setAttribute("position",new pe(this.p,3)),e.setAttribute("color",new pe(this.c,3)),e.setAttribute("glow",new pe(this.g,1)),e.setAttribute("sway",new Je(n,1)),e.computeVertexNormals(),e.computeBoundingSphere(),e.computeBoundingBox(),e}},uw=i=>{let e=[];for(let t=0;t<i.length;t+=9)e.push(i[t],i[t+1],i[t+2],i[t+6],i[t+7],i[t+8],i[t+3],i[t+4],i[t+5]);return e};var Ct=(i,e)=>i[Math.floor(e()*i.length)],gc="#ffd98a",Wt=Math.PI*2,Nt=(i,e,t,n,s=.26,r=.34,a={})=>i.box(a.side?.05:s,r,a.side?s:.05,gc,e,t,n,{glow:1,jit:0}),ed=i=>i.tint||"#f2e8d8",td=i=>i.roof,xc={pine(i,e,t,n){let s=2+t*.5;i.cyl(.09,.14,.6,e.trunk,0,0,0,{n:5});for(let r=0;r<4;r++){let a=Ct(e.needle,n);i.cone(.78-r*.16,s*.42,a,0,.4+r*s*.2,0,{n:7,ry:n()*6,wob:.12}),e.snow&&i.cone(.6-r*.13,s*.26,"#f7fafc",0,.56+r*s*.2+s*.17,0,{n:7,ry:n()*6,wob:.1})}},oak(i,e,t,n){i.cyl(.12,.2,1.1,e.trunk,0,0,0,{n:6}),i.cyl(.05,.08,.6,e.trunk,.1,.8,0,{n:5,rz:-.7});let s=Ct(e.leaf,n);i.ball(.8,s,0,1.75+t*.15,0,{wob:.22,sy:.85}),i.ball(.55,Ct(e.leaf,n),.5,1.45,.2,{wob:.22}),i.ball(.5,Ct(e.leaf,n),-.45,1.5+t*.1,-.25,{wob:.22}),i.ball(.42,s,-.05,2.35+t*.12,.1,{wob:.22}),e.snow&&i.ball(.5,"#f7fafc",0,2.42+t*.14,0,{sy:.5,wob:.15})},palm(i,e,t,n){let s=0,r=0;for(let a=0;a<6;a++)i.cyl(.085,.11,.48,a%2?"#a8814f":"#97713f",s,r,0,{n:6,rz:-.06*a}),s+=.028*a*1.1,r+=.44;for(let a=0;a<8;a++){let o=a/8*Wt+n()*.3,l=Ct(e.palm,n),c=Math.cos(o),h=Math.sin(o),d=1.25+n()*.25,u=.2;i.tri([s,r,0,s+c*d*.55-h*u,r+.26,h*d*.55+c*u,s+c*d*.55+h*u,r+.26,h*d*.55-c*u,s+c*d*.55-h*u,r+.26,h*d*.55+c*u,s+c*d,r-.32,h*d,s+c*d*.55+h*u,r+.26,h*d*.55-c*u],l)}i.ball(.1,"#5d3f24",s+.1,r-.1,.08,{n:0}),i.ball(.1,"#5d3f24",s-.06,r-.12,-.1,{n:0})},birch(i,e,t,n){let s=2+t*.35;i.cyl(.06,.09,s,"#f1ede4",0,0,0,{n:6});for(let r=0;r<6;r++)i.box(.1,.04,.19,"#3c3835",.02,.25+r*s*.15,0,{ry:n()*6});for(let r=0;r<4;r++)i.ball(.38-r*.05,Ct(e.birch,n),(n()-.5)*.4,s*.62+r*.38,(n()-.5)*.4,{wob:.25,sy:1.2})},bare(i,e,t,n){let s="#54473f";i.cyl(.06,.15,1.3,s,0,0,0,{n:5});for(let r=0;r<6;r++){let a=n()*Wt,o=.7+r*.13,l=.6+n()*.3;i.cyl(.02,.05,.85-r*.05,s,0,o,0,{n:4,ry:a,rz:l}),i.cyl(.01,.025,.4,s,-Math.sin(l)*.5*Math.cos(a),o+Math.cos(l)*.5,Math.sin(l)*.5*Math.sin(a),{n:4,ry:a+1,rz:l*.3})}e.snow&&i.cone(.1,.1,"#fff",0,1.28,0)},willow(i,e,t,n){i.cyl(.14,.26,1.5,e.trunk,0,0,0,{n:6,rz:.06}),i.ball(.95,Ct(e.willow,n),0,1.98,0,{sy:.78,wob:.22});for(let s=0;s<34;s++){let r=s/34*Wt,a=.55+n()*.5,o=.7+n()*.95;i.box(.13,o,.05,Ct(e.willow,n),Math.cos(r)*a,2.2-a*.3-o,Math.sin(r)*a,{ry:-r+1.57})}},blossom(i,e,t,n){let s=e.tint?[e.tint]:["#f7bfd2","#f2a5c0","#fbd9e3"];i.cyl(.09,.16,1.1,"#5b4038",0,0,0,{n:6,rz:.1}),i.cyl(.04,.07,.7,"#5b4038",-.05,.8,0,{n:5,rz:.8}),i.ball(.7,Ct(s,n),0,1.65,0,{wob:.25,sy:.75}),i.ball(.48,Ct(s,n),-.55,1.5+t*.1,.15,{wob:.25}),i.ball(.45,Ct(s,n),.5,1.55,-.2,{wob:.25}),i.ball(.35,Ct(s,n),.1,2.15,.15,{wob:.25});for(let r=0;r<14;r++){let a=n()*Wt,o=n()*1.1;i.box(.07,.015,.07,Ct(s,n),Math.cos(a)*o,.02,Math.sin(a)*o,{ry:n()*6})}},cactus(i,e,t,n){let s=e.tint||"#5d8f55",r=1+t*.4;i.cyl(.15,.18,r,s,0,0,0,{n:7}),i.ball(.15,s,0,r,0);for(let a of t===2?[-1]:[-1,1]){let o=r*(.4+n()*.15);i.cyl(.09,.09,.3,s,0,o,0,{n:6,rz:-a*1.57}),i.cyl(.09,.1,.45,s,a*.32,o-.06,0,{n:6}),i.ball(.09,s,a*.32,o+.4,0,{n:0})}t&&i.ball(.08,"#f07a9a",0,r+.16,0,{n:0})},bamboo(i,e,t,n){for(let s=0;s<4;s++){let r=(n()-.5)*.5,a=(n()-.5)*.5,o=1.9+n()*1.4;for(let l=0;l<4;l++)i.cyl(.045,.05,o/4-.02,l%2?"#8fae4e":"#7c9c40",r,l*o/4,a,{n:5});for(let l=0;l<4;l++)i.box(.42,.02,.08,Ct(["#9dc25a","#84ab48"],n),r+(n()-.5)*.3,o*(.55+l*.13),a+(n()-.5)*.3,{ry:n()*6,rz:-.5})}},bush(i,e,t,n){if(i.ball(.36,Ct(e.leaf,n),0,.24,0,{wob:.3}),i.ball(.26,Ct(e.leaf,n),.27,.17,.1,{wob:.3}),t)for(let s=0;s<6;s++)i.ball(.05,t===1?"#d8473f":"#f6ecd0",(n()-.4)*.6,.3+n()*.22,(n()-.5)*.6,{n:0});e.snow&&i.ball(.26,"#f7fafc",0,.42,0,{sy:.5})},flower(i,e,t,n){let s=e.tint||["#e8574a","#f4c63d","#ffffff","#8c6bd1","#f083ac"][t];for(let r=0;r<3;r++){let a=(n()-.5)*.3,o=(n()-.5)*.3,l=.22+n()*.16;i.box(.025,l,.025,"#5d8f3f",a,0,o),i.cone(.1,.1,s,a,l-.02,o,{rx:Math.PI,n:6,ry:n()}),i.ball(.035,"#f8d75a",a,l-.03,o,{n:0})}},sunflower(i,e,t,n){let s=1.1+t*.3;i.cyl(.025,.035,s,"#5f8f3c",0,0,0,{n:5}),i.box(.36,.02,.16,"#6da046",.1,s*.4,0,{rz:.4}),i.box(.36,.02,.16,"#6da046",-.1,s*.55,0,{rz:-.4}),i.cyl(.3,.24,.04,e.tint||"#f5c22e",.05,s,0,{n:11,rz:-1.2}),i.cyl(.14,.16,.06,"#5b3a22",.08,s+.015,0,{n:9,rz:-1.2})},grass(i,e,t,n){for(let s=0;s<6;s++){let r=(n()-.5)*.3,a=(n()-.5)*.3,o=.24+n()*.3,l=n()*Wt;i.tri([r-Math.cos(l)*.035,0,a-Math.sin(l)*.035,r+Math.cos(l)*.035,0,a+Math.sin(l)*.035,r+(n()-.5)*.16,o,a+(n()-.5)*.16],Ct(e.blade,n))}},wheat(i,e,t,n){for(let s=0;s<6;s++){let r=(n()-.5)*.4,a=(n()-.5)*.4,o=.5+n()*.16;i.box(.022,o,.022,"#d8b455",r,0,a,{rz:(n()-.5)*.2}),i.box(.06,.2,.06,e.tint||"#ecc862",r,o-.04,a,{rz:(n()-.5)*.3})}},reed(i,e,t,n){for(let s=0;s<5;s++){let r=(n()-.5)*.35,a=(n()-.5)*.35,o=.7+n()*.5;i.box(.025,o,.025,"#8a9a56",r,0,a,{rz:(n()-.5)*.15}),s<3&&i.cyl(.045,.045,.2,"#6d4a2f",r,o-.08,a,{n:5})}},mushroom(i,e,t,n){let s=e.tint||["#d8433a","#c98d5a","#8f7bd0","#e8d9bd"][t];for(let[r,a,o]of[[0,0,1],[.28,.12,.6],[-.16,.24,.45]]){let l=(.42+t*.14)*o;if(i.cyl(.06*o,.1*o,l,"#f3ead9",r,0,a,{n:6}),i.ball(.27*o,s,r,l,a,{sy:.62,glow:t===2?.55:0}),t===0)for(let c=0;c<4;c++){let h=c*1.6+n();i.box(.06*o,.03,.06*o,"#fff",r+Math.cos(h)*.15*o,l+.12*o,a+Math.sin(h)*.15*o)}}},pumpkin(i,e,t,n){let s=e.tint||"#ea7f27";for(let r=0;r<6;r++){let a=r/6*Wt;i.ball(.2,r%2?s:"#dc701d",Math.cos(a)*.15,.22,Math.sin(a)*.15,{sy:1.05})}if(i.cyl(.03,.05,.14,"#5f7a35",0,.4,0,{n:5}),t<2){for(let r of[-1,1])i.box(.05,.08,.08,gc,.335,.25,r*.1,{glow:1.2});i.box(.05,.05,.2,gc,.335,.12,0,{glow:1.2})}},apple(i,e){i.ball(.95,e.tint||"#d23c33",0,.82,0,{sy:.92,n:2}),i.cyl(.05,.07,.5,"#5c4028",0,1.6,0,{n:5,rz:-.2}),i.tri([.1,1.95,0,.5,2.3,.16,.5,2.02,-.16,.5,2.3,.16,.85,2.15,0,.5,2.02,-.16],"#6fa045"),i.ball(.14,"#f4a9a0",.52,1.2,.5,{n:1})},rock(i,e,t,n){let s=.26+t*.13;i.ball(s,Ct(e.rock,n),0,s*.5,0,{n:1,wob:.4,sy:.8}),t>1&&i.ball(s*.5,Ct(e.rock,n),s,s*.25,s*.4,{n:0,wob:.4}),e.snow&&i.ball(s*.75,"#f7fafc",0,s*.85,0,{sy:.5,wob:.2})},crystal(i,e,t,n){let s=e.tint||["#7fe0f0","#b793ff","#ff9fd0","#9ff0c0"][t];for(let r=0;r<4;r++){let a=r?.4+n()*.5:1.2,o=n()*Wt,l=r?.22:0,c={n:5,rx:r?(n()-.5)*.9:0,rz:r?(n()-.5)*.9:0,glow:.5};i.cyl(.1,.13,a,s,Math.cos(o)*l,0,Math.sin(o)*l,c)}i.cone(.1,.22,s,0,1.2,0,{n:5,glow:.6})},log(i,e,t){i.cyl(.2,.22,1.3,e.trunk,.65,.2,0,{n:8,rz:1.57}),i.cyl(.16,.16,.02,"#d9b98a",.67,.2,0,{n:8,rz:-1.57}),i.ball(.14,"#6f9a45",-.1,.37,0,{sx:2,sy:.5}),t&&i.cone(.1,.1,"#d8a05a",.3,.42,.05)},egg(i,e,t){i.ball(.3,e.tint||(t?"#cfe3ea":"#f6ecd9"),0,.36,0,{sy:1.3,n:2})},shell(i,e,t,n){if(t===0)for(let s=0;s<7;s++)i.cone(.07,.36,s%2?"#f3cdb8":"#f8e3d4",0,.06,0,{rz:-1.2+s*.4,rx:.5,n:4});else if(t===1)for(let s=0;s<5;s++)i.ball(.16-s*.028,s%2?"#e8c9a4":"#f5e6cf",s*.11,.12-s*.012,0,{n:0});else for(let s=0;s<5;s++)i.cone(.07,.26,"#ee8a52",0,.05,0,{ry:s/5*Wt,rz:1.45,n:4})},candle(i,e,t){i.cyl(.06,.07,.2+t*.1,"#f6efdf",0,0,0,{n:7}),i.cone(.035,.12,"#ffcf66",0,.22+t*.1,0,{n:5,glow:2})},grave(i,e,t){let n=e.tint||"#a7aaa8";t===1?(i.box(.13,.85,.16,n,0,0,0,{rx:.04}),i.box(.13,.15,.52,n,0,.5,0,{rx:.04})):(i.box(.13,.5,.46,n,0,0,0,{rx:t?.1:-.03}),i.cyl(.23,.23,.13,n,.065,.5,0,{n:10,rz:1.57,rx:t?.1:0})),i.box(.75,.05,.5,"#7d9a55",.5,-.02,0)},house(i,e,t){i.box(1.7,1.1+.3,1.45,ed(e),0,-.3,0),i.roof(1.45+.4,.95,1.7+.35,td(e),0,1.1,0,{ry:1.57}),e.snow&&i.roof(1.45+.2,.85,1.7+.37,"#f7fafc",0,1.1+.14,0,{ry:1.57}),i.box(.36,.72,.06,["#a4432f","#3b6d8c","#5a7a3a"][t],.28,0,1.45/2+.01),i.box(.5,.06,.3,"#b9ad9c",.28,0,1.45/2+.15),Nt(i,-.4,.4,1.45/2+.01,.4,.4),Nt(i,-1.7/2-.01,.4,0,.4,.4,{side:1}),Nt(i,1.7/2+.01,.4,0,.4,.4,{side:1}),Nt(i,0,.45,-1.45/2-.01,.5,.36),i.box(.24,.8,.24,"#a2695a",-.5,1.1+.35,-.15),t===2&&(i.box(.9,.8,1,ed(e),-1.1,-.1,0),i.roof(1.2,.5,1,td(e),-1.1,.7,0,{ry:1.57}),Nt(i,-1.1,.25,.51,.3,.3))},barn(i,e){let t=e.tint||"#b0402f";i.box(2.4,1.4,1.9,t,0,-.1,0),i.roof(2.2,.5,2.6,"#6d5648",0,1.75,0,{ry:1.57}),i.box(2.4,.5,1.6,t,0,1.28,0),i.box(.06,1,1,"#f1e6d6",1.2,0,0);for(let n of[-1,1])i.box(.08,1.3,.09,"#8e2f22",1.22,-.02,0,{rx:n*.78});Nt(i,1.21,1.35,0,.3,.3,{side:1}),i.cyl(.42,.42,2.3,"#cfd3d4",-1.65,0,.4,{n:10}),i.ball(.43,"#aab0b2",-1.65,2.3,.4,{sy:.7})},church(i,e){let t=ed(e);i.box(2,1.3,1.2,t,-.35,-.2,0),i.roof(1.45,.85,2.15,td(e),-.35,1.1,0,{ry:1.57}),i.box(.85,2.5,.85,t,.95,-.2,0),i.cone(.72,1.5,td(e),.95,2.3,0,{n:4,ry:.785}),i.box(.05,.42,.05,"#d9b24a",.95,3.75,0),i.box(.05,.05,.26,"#d9b24a",.95,3.98,0),i.box(.05,.7,.36,"#7a4a30",1.38,0,0),Nt(i,1.38,1.5,0,.28,.45,{side:1});for(let n of[-1,-.4,.2])for(let s of[-1,1])Nt(i,n,.35,s*.61,.2,.5)},castle(i,e){let t=e.tint||"#b7b2a8",n="#9c978d",s=e.roof;for(let[r,a]of[[-1.7,-1.7],[1.7,-1.7],[-1.7,1.7],[1.7,1.7]])i.cyl(.55,.62,2.7,t,r,-.3,a,{n:9}),i.cyl(.66,.6,.3,n,r,2.3,a,{n:9}),i.cone(.72,1.2,s,r,2.6,a,{n:9}),Nt(i,r+.56*Math.sign(r),1.3,a,.16,.35,{side:1});for(let r of[-1,1]){i.box(3,1.7,.4,t,0,-.3,r*1.7),i.box(.4,1.7,3,t,r*1.7,-.3,0);for(let a=-3;a<4;a++)i.box(.24,.24,.4,n,a*.42,1.4,r*1.7),i.box(.4,.24,.24,n,r*1.7,1.4,a*.42)}i.box(1.6,3.1,1.6,t,-.2,-.3,0),i.box(1.8,.3,1.8,n,-.2,2.8,0),i.cone(1.2,1.5,s,-.2,3.1,0,{n:4,ry:.785}),i.box(.04,.8,.04,"#6d5139",-.2,4.5,0),i.tri([-.2,5.3,0,-.2,4.95,0,.35,5.12,0],"#d8453a"),i.box(.08,1,.8,"#5b3f2a",1.92,-.1,0),i.box(.9,.06,.8,"#7a5a3c",2.35,0,0);for(let r of[1.2,2])Nt(i,.62,r,.3,.18,.4,{side:1}),Nt(i,.62,r,-.3,.18,.4,{side:1}),Nt(i,-.2,r,.82,.2,.4),Nt(i,-.2,r,-.82,.2,.4)},tower(i,e){let t=e.tint||"#8f8b86";i.cyl(.72,1,3.6,t,0,-.3,0,{n:9});for(let n=0;n<9;n++)i.box(.3,.16,.1,"#7b7772",Math.sin(n*2.2)*.82,.3+n*.33,Math.cos(n*2.2)*.82,{ry:n*2.2});i.cyl(1,.8,.4,"#7b7772",0,3.3,0,{n:9}),i.cone(1.08,1.5,e.roof,0,3.7,0,{n:9,wob:.05}),Nt(i,.78,2.5,0,.28,.5,{side:1}),Nt(i,0,1.4,.87,.2,.4),i.box(.08,.8,.46,"#59402c",.95,0,0)},lighthouse(i,e){let t=e.tint||"#cf4438";for(let n=0;n<5;n++)i.cyl(.86-n*.09-.09,.86-n*.09,.95,n%2?t:"#f6f1e6",0,n*.95-.3,0,{n:12});i.cyl(.72,.72,.1,"#3a3f47",0,4.45,0,{n:12}),i.cyl(.34,.34,.6,"#fff2c4",0,4.55,0,{n:8,glow:2});for(let n=0;n<6;n++)i.box(.04,.6,.04,"#3a3f47",Math.cos(n*1.047)*.4,4.55,Math.sin(n*1.047)*.4);i.cone(.56,.55,t,0,5.15,0,{n:12}),i.ball(.08,"#3a3f47",0,5.75,0,{n:0}),i.box(.08,.75,.42,"#4a3a30",.83,0,0),Nt(i,.7,2,0,.2,.3,{side:1}),Nt(i,.57,3.3,0,.2,.3,{side:1}),i.box(1.1,.85,1,"#f1e9da",-1,-.2,0),i.roof(1.25,.5,1.2,t,-1,.65,0,{ry:1.57}),Nt(i,-1.05,.15,.51,.28,.28)},windmill(i,e){i.cyl(.62,.95,2.7,ed(e),0,-.3,0,{n:8}),i.ball(.68,e.roof,0,2.5,0,{sy:.8}),i.box(.08,.75,.42,"#7a4a30",.85,0,0),Nt(i,.74,1.3,0,.24,.32,{side:1}),Nt(i,0,.8,.8,.24,.32),i.cyl(.08,.08,.45,"#4d3c2f",.5,2.5,0,{n:6,rz:-1.57})},sails(i,e){for(let t=0;t<4;t++){let n=t*Math.PI/2;i.box(.06,1.75,.08,"#5b4636",0,0,0,{rx:n});let s=Math.sin(n),r=Math.cos(n);for(let a=0;a<4;a++){let o=.55+a*.32;i.box(.025,.3,.4,a%2?"#fbf5e8":"#efe6d4",0,o*r-.24*s*1-.15*0,o*s+.24*r,{rx:n})}}i.ball(.12,"#4d3c2f",.03,0,0)},city(i,e,t,n){let s=2+t*1.15+n()*.5,r=1+n()*.35,a=e.tint||["#6f7f92","#8a8fa0","#a08f86","#5d6b80","#7d8a94"][t];i.box(r,s+.4,r,a,0,-.4,0),t>1&&i.box(r*.65,.6,r*.65,a,0,s,0),t===4&&i.box(.05,1.2,.05,"#cfd6dd",0,s+.6,0);for(let o=.25;o<s-.3;o+=.42)for(let l=-1;l<2;l++)for(let c of[-1,1]){let h=n()<.62;i.box(.04,.22,.2,h?Ct(["#ffd98a","#ffe9b8","#bfe3ff"],n):"#3d4857",c*(r/2),o,l*r*.29,{glow:h?1:0,jit:0});let d=n()<.62;i.box(.2,.22,.04,d?"#ffd98a":"#3d4857",l*r*.29,o,c*(r/2),{glow:d?1:0,jit:0})}},ruin(i,e,t,n){let s=e.tint||"#b5b0a3";for(let[r,a,o]of t?[[-1,-.8,1.9],[-1,.1,.8],[.1,-1,1.5],[1,-.8,.5]]:[[-1.1,-.7,2.1],[-.35,-.7,2.1],[.45,-.7,1.1],[1.15,-.7,1.8]])i.cyl(.19,.22,o,s,r,0,a,{n:8}),i.box(.52,.14,.52,s,r,0,a),o>1.7&&i.box(.5,.13,.5,s,r,o,a);t||i.box(1.25,.22,.46,s,-.72,2.22,-.7,{rz:.02}),i.cyl(.19,.19,1,s,.6,.18,.6,{n:8,rz:1.5,ry:.5}),i.box(2.8,.1,2.2,"#a39d90",0,-.05,0);for(let r=0;r<5;r++)i.box(.25,.18,.2,s,(n()-.5)*2.4,0,(n()-.2)*1.2,{ry:n()*6})},pyramid(i,e){let t=e.tint||"#d9b671";for(let n=0;n<9;n++){let s=4.6-n*.5;i.box(s,.36,s,n%2?t:"#cda55f",0,-.2+n*.34,0)}i.cone(.42,.5,"#f3dc9a",0,2.86,0,{n:4,ry:.785,glow:.2}),i.box(.2,.6,.5,"#5b452a",2.3,.1,0)},igloo(i,e){let t="#eef5fa";for(let n=0;n<4;n++)i.cyl([1.02,.9,.66,.1][n],[1.1,1.02,.9,.66][n],.34,n%2?"#dfeaf2":t,0,n*.32,0,{n:12});i.cyl(.45,.45,.7,t,.95,.1,0,{n:9,rz:-1.57}),i.cyl(.33,.33,.04,"#f5b860",1.64,.1,0,{n:9,rz:-1.57,glow:.8})},tent(i,e,t){let n=e.tint||(t?"#4f8a7a":"#e08a3a");i.roof(1.5,1.2,1.7,n,0,0,0,{ry:1.57}),i.tri([.87,.02,.4,.87,.02,-.4,.87,.95,0],gc,{glow:.8}),i.box(.04,1.35,.04,"#5b4636",.9,0,0),i.box(.04,1.35,.04,"#5b4636",-.9,0,0)},campfire(i,e,t,n){for(let s=0;s<8;s++)i.ball(.12,"#8d8a86",Math.cos(s*.785)*.48,.05,Math.sin(s*.785)*.48,{n:0,wob:.3});for(let s=0;s<4;s++)i.cyl(.05,.06,.6,"#5d4128",Math.cos(s*1.57)*.22,0,Math.sin(s*1.57)*.22,{n:5,ry:-s*1.57,rz:.6});i.cone(.24,.75,"#ff8a2b",0,.08,0,{n:6,glow:2,wob:.2}),i.cone(.15,.5,"#ffd34d",.04,.08,.04,{n:5,glow:2.4}),i.cone(.13,.45,"#ff6a20",-.14,.08,-.08,{n:5,glow:2})},bench(i,e){let t=e.tint||"#9a6a42";for(let n=0;n<3;n++)i.box(.13,.05,1.4,t,-.05+n*.16,.36,0);for(let n=0;n<2;n++)i.box(.05,.14,1.4,t,-.16-n*.04,.55+n*.2,0,{rz:.15});for(let n of[-.55,.55])i.box(.42,.06,.06,"#3f444b",.08,.3,n),i.box(.06,.34,.06,"#3f444b",.24,0,n),i.box(.06,.85,.06,"#3f444b",-.12,0,n,{rz:.15})},chair(i,e){let t=e.tint||"#a97a4a";i.box(.5,.06,.5,t,0,.42,0);for(let n of[-1,1])for(let s of[-1,1])i.box(.05,.42,.05,t,n*.21,0,s*.21);for(let n of[-.21,0,.21])i.box(.05,.55,.05,t,-.23,.46,n,{rz:.1});i.box(.06,.12,.5,t,-.28,.95,0),i.box(.42,.06,.42,"#c4584a",.01,.48,0)},table(i,e){let t="#a97a4a";i.box(1.1,.07,1.7,t,0,.66,0);for(let n of[-1,1])for(let s of[-1,1])i.box(.07,.66,.07,t,n*.46,0,s*.74);i.box(1.14,.02,.7,e.tint||"#f4ecdc",0,.73,0),i.cyl(.13,.1,.1,"#e8e2d6",.2,.74,.3,{n:8}),i.cyl(.13,.1,.1,"#e8e2d6",-.2,.74,-.35,{n:8}),i.cyl(.05,.07,.26,"#5a7f8f",0,.74,0,{n:7}),i.ball(.09,"#e8574a",0,1.06,0,{n:0});for(let n of[-1,1]){i.box(.3,.06,1.5,t,n*.95,.36,0);for(let s of[-.6,.6])i.box(.06,.36,.06,t,n*.95,0,s)}},bed(i,e){let t="#8a5f3c";i.box(1.9,.3,1.15,t,0,.14,0),i.box(.1,1.1,1.2,t,-.98,0,0),i.box(.1,.7,1.2,t,.98,0,0),i.box(1.8,.2,1.05,"#fbf7ef",0,.42,0),i.box(1.25,.14,1.12,e.tint||"#5f7fb8",.27,.53,0,{wob:.03}),i.box(.38,.16,.74,"#fff",-.68,.6,0,{wob:.1})},door(i,e){let t=e.tint||"#c4493b";i.box(.16,2.05,.13,"#f1e9da",0,0,.55),i.box(.16,2.05,.13,"#f1e9da",0,0,-.55),i.box(.16,.15,1.23,"#f1e9da",0,2,0),i.box(.02,1.95,.95,"#fff0c0",-.02,.03,0,{glow:1.1}),i.box(.95,1.94,.08,t,.46,.03,-.46,{ry:.25}),i.ball(.055,"#e8c65a",.8,1,-.45,{n:0}),i.box(.9,.08,1.3,"#b7b0a4",.3,-.04,0),i.box(.7,.02,.8,"#8a6a4a",.45,.05,0)},gate(i,e){let t=e.tint||"#8a6a48";for(let n of[-1,1]){i.box(.24,1.5,.24,"#b9b2a5",0,-.1,n*.95),i.ball(.17,"#b9b2a5",0,1.5,n*.95);for(let s=0;s<4;s++)i.box(.06,1+s*.06,.1,t,.12+s*.17,.05,n*(.8-s*.03));i.box(.7,.08,.05,t,.4,.35,n*.77),i.box(.7,.08,.05,t,.4,.85,n*.77)}},key(i,e){let t=e.tint||"#e3b341";i.ring(.34,.09,t,0,1.75,0,{n:12,glow:.15}),i.cyl(.08,.08,1.35,t,0,.1,0,{n:7,glow:.15}),i.box(.36,.12,.1,t,.2,.2,0,{glow:.15}),i.box(.26,.12,.1,t,.15,.45,0,{glow:.15}),i.ball(.3,"#8d8a86",0,0,0,{sy:.4,wob:.3})},well(i,e){i.cyl(.6,.62,.62,"#a9a69f",0,-.05,0,{n:10}),i.cyl(.45,.45,.02,"#1c3a4a",0,.57,0,{n:10});for(let t of[-1,1])i.box(.09,1.6,.09,"#6d5139",0,.1,t*.55);i.roof(1.25,.5,1.6,e.roof,0,1.65,0),i.cyl(.05,.05,1.1,"#6d5139",0,1.35,.55,{n:5,rx:-1.57}),i.box(.02,.45,.02,"#d9c9a4",0,.95,0),i.cyl(.13,.1,.2,"#7d5f42",0,.78,0,{n:7})},lamp(i,e){i.cyl(.12,.16,.14,"#33383f",0,0,0,{n:6}),i.cyl(.035,.05,1.8,"#33383f",0,.1,0,{n:6}),i.cyl(.17,.11,.3,"#ffe2a0",0,1.9,0,{n:6,glow:2}),i.cone(.21,.16,"#33383f",0,2.2,0,{n:6})},sign(i,e,t){let n=e.tint||"#b08a5c";i.box(.09,1.35,.09,"#7a5a3c",0,0,0),i.box(.08,.26,.85,n,.06,.95,.16,{rx:.05}),i.tri([.1,.95,.58,.1,1.21,.58,.1,1.08,.78],n),t&&i.box(.08,.24,.7,n,.06,.62,-.2,{rx:-.08,ry:t*.3});for(let s=0;s<3;s++)i.box(.02,.03,.5-s*.12,"#5b4330",.11,1.13-s*.065,.12)},postbox(i,e){let t=e.tint||"#cf3f35";i.box(.12,.75,.12,"#7a5a3c"),i.box(.62,.3,.34,t,0,.74,0),i.cyl(.17,.17,.62,t,-.31,1.04,0,{n:10,rz:-1.57}),i.box(.02,.05,.2,"#3a2a28",.315,.92,0),i.box(.04,.3,.04,"#f2c33a",-.1,1,.2),i.box(.14,.1,.04,"#f2c33a",-.05,1.24,.2)},fence(i,e){let t=e.tint||"#d9c7a6";for(let n=-2;n<3;n++)i.box(.07,.6,.12,t,0,0,n*.38),i.cone(.085,.1,t,0,.6,n*.38,{n:4,ry:.785});i.box(.05,.08,1.8,t,.03,.18,0),i.box(.05,.08,1.8,t,.03,.42,0)},swing(i,e){let t="#b98b58";for(let n of[-1,1])for(let s of[-1,1])i.box(.08,2.05,.08,t,s*.42,0,n*.95,{rz:s*.2});i.box(.1,.1,2.1,t,0,1.95,0);for(let[n,s]of[[-.4,.32],[.4,-.18]]){for(let r of[-.17,.17])i.box(.02,1.45,.02,"#d9cbb0",Math.sin(s)*1.45,2-Math.cos(s)*1.45,n+r,{rz:s});i.box(.24,.05,.44,e.tint||"#d8534a",Math.sin(s)*1.45,2-Math.cos(s)*1.45,n)}},ladder(i,e){let t=e.tint||"#c69a62";for(let n of[-1,1])i.box(.07,5.2,.07,t,0,0,n*.22,{rz:.06});for(let n=0;n<14;n++)i.box(.05,.05,.44,t,-.022*n,.3+n*.35,0)},umbrella(i,e,t){let n=e.tint||["#d8453a","#3f86bf","#f0b93a"][t];i.cyl(.03,.03,1.9,"#e9e2d4",0,0,0,{n:5,rz:.12});for(let s=0;s<8;s++){let r=s/8*Wt,a=(s+1)/8*Wt;i.tri([-.23,2.1,0,-.2+Math.cos(a)*.95,1.68,Math.sin(a)*.95,-.2+Math.cos(r)*.95,1.68,Math.sin(r)*.95],s%2?n:"#fbf6ea")}i.box(1,.03,.55,n,.7,.02,.3)},box(i){let e="#c79a63";i.box(.8,.04,.7,e);for(let t of[-1,1])i.box(.04,.48,.7,e,t*.4,0,0),i.box(.8,.48,.04,e,0,0,t*.35),i.box(.04,.3,.7,"#d6ab74",t*.43,.47,0,{rz:-t*1.1})},chest(i,e){let t=e.tint||"#7d5230",n="#e0b040";i.box(.62,.45,1,t),i.box(.64,.07,1.02,n,0,.4,0),i.box(.12,.55,1,t,-.38,.42,0,{rz:.35});for(let s of[-.35,.35])i.box(.65,.46,.07,n,0,0,s);i.ball(.36,"#f5c93f",.02,.42,0,{sy:.55,sz:1.2,wob:.3,glow:.3}),i.box(.09,.09,.09,"#e0405a",.14,.6,.2,{ry:.5,glow:.3}),i.box(.09,.09,.09,"#4fb8e0",.1,.6,-.22,{ry:.9,glow:.3})},books(i,e,t,n){let s=["#a83d32","#2f6078","#d0a13e","#4e7a4c","#6d4a7d","#c9beaa"];if(t===2){i.box(1.1,.1,.8,"#7a3b30",0,0,0);for(let r of[-1,1])i.box(.52,.1,.74,"#fbf5e6",r*.27,.1,0,{rz:r*.12});for(let r=0;r<4;r++)for(let a of[-1,1])i.box(.36,.012,.03,"#8d8578",a*.28,.23,-.2+r*.13,{rz:a*.12})}else{let r=0;for(let a=0;a<5+t*3;a++){let o=.13+n()*.1,l=.85+n()*.25,c=(n()-.5)*.6;i.box(l,o,.66,e.tint&&a%2?e.tint:Ct(s,n),0,r,0,{ry:c}),i.box(l-.06,o-.05,.67,"#f3ecda",.02,r+.025,.02,{ry:c}),r+=o}}},pencil(i,e,t){let n=e.tint||(t?"#4f8ac0":"#f0b429"),s={rz:.12};i.cone(.05,.16,"#2f2b2b",0,0,0,{rx:Math.PI,n:6}),i.cyl(.24,.05,.42,"#ecd0a3",0,0,0,{n:6,...s}),i.cyl(.24,.24,1.9,n,-.05,.4,0,{n:6,...s}),i.cyl(.25,.25,.18,"#c7ccd0",-.28,2.28,0,{n:8,...s}),i.cyl(.22,.24,.26,"#ee8f95",-.3,2.45,0,{n:8,...s})},piano(i,e){let t=e.tint||"#26242a";i.box(1.3,.3,1.7,t,-.1,.62,0),i.box(.8,.3,.9,t,-.95,.62,-.38),i.box(.34,.1,1.6,"#fbf7ee",.66,.74,0);for(let n=0;n<10;n++)i.box(.2,.05,.07,"#1a181c",.6,.83,-.7+n*.155);i.box(1.8,.05,1.3,t,-.55,1.1,.1,{rx:-.75}),i.box(.04,.75,.04,"#c9a24a",-.4,.9,.3,{rx:.2});for(let[n,s]of[[.45,.7],[.45,-.7],[-1.2,-.4]])i.cyl(.05,.08,.64,t,n,0,s,{n:6});i.box(.36,.4,.7,"#4a3a34",1.15,0,0),i.box(.05,.3,.55,"#f6efdf",.4,.95,0,{rz:.25})},clock(i,e){let t=e.tint||"#6b4a33";i.box(.6,2.6,.8,t,0,0,0),i.box(.75,.25,.95,t,0,0,0),i.box(.7,.16,.95,t,0,2.55,0),i.roof(1,.35,.72,t,0,2.7,0,{ry:0}),i.cyl(.33,.33,.05,"#fbf5e4",.29,2.1,0,{n:16,rz:-1.57,glow:.7}),i.box(.02,.24,.04,"#26222a",.35,2.1,0,{rx:.5}),i.box(.02,.17,.05,"#26222a",.35,2.1,0,{rx:-1.3}),i.box(.03,1.1,.4,"#2f2220",.3,.5,0),i.cyl(.1,.1,.04,"#e6b94a",.3,.85,.06,{n:10,rz:-1.57}),i.box(.02,.6,.03,"#e6b94a",.32,.9,.03)},telescope(i,e){for(let t=0;t<3;t++)i.cyl(.03,.04,1.1,"#7a5a3c",Math.cos(t*2.09)*.4,0,Math.sin(t*2.09)*.4,{n:5,ry:-t*2.09,rz:.38});i.cyl(.17,.12,1.5,e.tint||"#e9e4d8",-.45,.75,0,{n:9,rz:-.9}),i.cyl(.2,.2,.16,"#b98a3a",.68,1.65,0,{n:9,rz:-.9}),i.cyl(.07,.07,.22,"#b98a3a",-.6,.63,0,{n:7,rz:-.9})},globe(i,e,t,n){i.cyl(.55,.65,.16,"#7a5238",0,0,0,{n:10}),i.cyl(.08,.12,.35,"#c99b45",0,.1,0,{n:7}),i.ball(1,"#3f86bf",0,1.45,0,{n:2});for(let r=0;r<9;r++){let a=n()*Wt,o=(n()-.5)*2,l=.3+n()*.22;i.ball(l,Ct(["#6da552","#86b35c","#c9b06a"],n),Math.cos(a)*Math.cos(o)*.8,1.45+Math.sin(o)*.8,Math.sin(a)*Math.cos(o)*.8,{wob:.3})}i.ball(.42,"#f7fafc",0,1.45+.76,0,{sy:.7}),i.ring(1.12,.04,"#c99b45",0,1.45,0,{n:20})},computer(i,e){let t=e.tint||"#d9d2c0";i.box(.85,.22,1.1,t,0,0,0),i.box(.75,.8,.95,t,-.03,.24,0),i.box(.04,.58,.74,"#17313a",.345,.36,0);for(let n=0;n<4;n++)i.box(.03,.045,[.5,.32,.44,.14][n],"#7ff0c0",.365,.8-n*.11,[-.05,.04,-.02,.13][n],{glow:1.4});i.box(.36,.07,.95,t,.72,0,0,{rz:-.06});for(let n=0;n<3;n++)i.box(.07,.03,.82,"#f7f2e6",.63+n*.1,.07,0)},rocket(i,e){let t=e.tint||"#d8453a";i.cyl(.55,.45,2,"#f3efe6",0,.6,0,{n:10}),i.cyl(.3,.55,.7,"#f3efe6",0,2.6,0,{n:10}),i.cone(.3,.7,t,0,3.3,0,{n:10}),i.cyl(.3,.4,.3,"#59626b",0,.3,0,{n:9}),i.cyl(.24,.24,.08,"#59626b",.5,2.1,0,{n:12,rz:-1.57}),i.cyl(.17,.17,.1,"#9fe0ff",.5,2.1,0,{n:12,rz:-1.57,glow:.8}),i.box(1.12,.16,.02,t,0,1.2,0),i.cyl(.52,.5,.18,t,0,1.15,0,{n:10});for(let n=0;n<4;n++){let s=n*1.571+.785,r=Math.cos(s),a=Math.sin(s);i.tri([r*.45,1.4,a*.45,r*.42,.55,a*.42,r*1.05,0,a*1.05],t)}},train(i,e){let t=e.tint||"#2f5a4a";i.box(5.8,.08,.1,"#6f6a68",0,.1,.35),i.box(5.8,.08,.1,"#6f6a68",0,.1,-.35);for(let n=0;n<13;n++)i.box(.16,.08,1.1,"#6d5139",-2.8+n*.465,.02,0);i.box(1.9,.15,.95,"#33302f",1.5,.42,0),i.cyl(.4,.4,1.35,t,.85,.95,0,{n:10,rz:-1.57}),i.cyl(.41,.41,.08,"#c99b45",2.15,.95,0,{n:10,rz:-1.57}),i.box(.8,1.1,.95,t,.6,.5,0),i.box(.95,.1,1.1,"#33302f",.6,1.6,0),i.cyl(.17,.1,.5,"#33302f",1.85,1.3,0,{n:8}),i.cyl(.12,.12,.08,"#ffe2a0",2.22,1.05,0,{n:8,rz:-1.57,glow:2});for(let n of[-1,1]){Nt(i,.6,1.1,n*.48,.4,.32);for(let s of[.5,1.1,1.7])i.cyl(.24,.24,.08,"#c4493b",s,.37,n*.42,{n:10,rx:1.57});for(let s of[-2.2,-.7])i.cyl(.2,.2,.08,"#33302f",s,.33,n*.42,{n:10,rx:1.57});for(let s=0;s<4;s++)Nt(i,-2.3+s*.55,.95,n*.48,.32,.38)}i.box(2.5,1.05,.95,"#a5483a",-1.45,.45,0),i.box(2.6,.12,1.05,"#e9dfcb",-1.45,1.5,0)},car(i,e,t){let n=e.tint||["#d8534a","#4f9a9a","#f0c04a","#e9e2d4"][t];i.box(1.8,.36,.85,n,0,.22,0),i.box(.95,.34,.75,n,-.1,.58,0),i.box(.8,.24,.78,"#a9d3e0",-.1,.62,0),i.box(.05,.24,.62,"#a9d3e0",.37,.62,0);for(let s of[-.55,.55])for(let r of[-1,1])i.cyl(.2,.2,.12,"#2b2a2d",s,.2,r*.36,{n:9,rx:r*1.57}),i.cyl(.09,.09,.14,"#cfd4d8",s,.2,r*.36,{n:7,rx:r*1.57});for(let s of[-1,1])i.box(.04,.12,.16,"#fff3c4",.9,.38,s*.28,{glow:1.6}),i.box(.04,.1,.14,"#ff5040",-.9,.38,s*.3,{glow:.8});i.box(.5,.2,.6,"#b98a58",-.15,.92,0)},gift(i,e,t){let n=e.tint||["#d8453a","#3f7fbf","#5a9a52","#8d5bc0","#f0b93a"][t],s=t===4?"#d8453a":"#fbf1d8",r=.55+t*.08,a=.42+t%3*.14;i.box(r,a,r,n),i.box(r+.03,a+.01,.11,s),i.box(.11,a+.01,r+.03,s);for(let o of[-1,1])i.ball(.13,s,0,a+.09,o*.12,{sy:.6,sz:1.2})},cake(i,e){i.cyl(1.3,1.3,.07,"#e9ecef",0,0,0,{n:18}),i.cyl(1.05,1.05,.6,"#f5dcc0",0,.07,0,{n:16}),i.cyl(1.08,1.08,.18,e.tint||"#f6a6bf",0,.55,0,{n:16});for(let t=0;t<12;t++)i.ball(.12,e.tint||"#f6a6bf",Math.cos(t*.5236)*1.03,.5,Math.sin(t*.5236)*1.03,{n:0,sy:1.4});i.cyl(.65,.65,.5,"#f5dcc0",0,.72,0,{n:14}),i.cyl(.68,.68,.15,"#fff8ee",0,1.12,0,{n:14});for(let t=0;t<7;t++){let n=t/7*Wt,s=Math.cos(n)*.45,r=Math.sin(n)*.45;i.cyl(.035,.035,.34,t%2?"#7fb8e0":"#f0c04a",s,1.26,r,{n:5}),i.cone(.045,.14,"#ffc34d",s,1.61,r,{n:5,glow:2})}},teacup(i,e){let t=e.tint||"#f6f3ea";i.cyl(1.05,.75,.12,t,0,0,0,{n:16}),i.cyl(.8,.46,.8,t,0,.12,0,{n:16,open:1}),i.cyl(.76,.46,.72,t,0,.12,0,{n:16}),i.cyl(.77,.77,.02,"#a5673a",0,.83,0,{n:16}),i.cyl(.815,.8,.07,"#3f7fa8",0,.88,0,{n:16,open:1}),i.ring(.26,.06,t,.86,.52,0,{n:12});for(let n=0;n<6;n++)i.ball(.08,"#3f7fa8",Math.cos(n*1.05)*.7,.5,Math.sin(n*1.05)*.7,{n:0});i.box(.8,.03,.1,"#c9ced2",-.2,.13,.82,{ry:.3})},bell(i,e){let t=e.tint||"#d9a83c";for(let n of[-1,1])i.box(.16,2,.16,"#7a5a3c",0,0,n*.8);i.box(.2,.16,1.9,"#7a5a3c",0,1.95,0),i.roof(.7,.35,2.1,e.roof,0,2.1,0),i.cyl(.2,.34,.5,t,0,1.2,0,{n:12}),i.cyl(.34,.5,.26,t,0,.96,0,{n:12}),i.ball(.2,t,0,1.7,0,{sy:.7}),i.ball(.1,"#5b4636",0,.94,0,{n:0})},heart(i,e,t,n){let s=e.tint?[e.tint]:["#dc4a5e","#e8667e","#c93a50"],r=26,a=o=>{let l=o/r*Wt;return[16*Math.sin(l)**3/16*1.45,3.15+(13*Math.cos(l)-5*Math.cos(2*l)-2*Math.cos(3*l)-Math.cos(4*l))/16*1.45]};for(let o of[-1,1])for(let l=0;l<6;l++)i.cyl(.11,.13,.42,e.trunk,0,l*.34,o*(.95-l*.15),{n:6,rx:o*-.42});for(let o=0;o<r;o++){let[l,c]=a(o),[h,d]=a(o+1),u=s[o%s.length],f=(y,_)=>[y*.62,3.3+(_-3.3)*.62],[p,x]=f(l,c),[m,g]=f(h,d);for(let y of[-1,1]){let _=.22*y,v=.62*y,S=(w,C,b)=>i.tri(y>0?[...w,...C,...b]:[...w,...b,...C],u,{two:!1,jit:.09});S([_,c,l],[v,x,p],[_,d,h]),S([v,x,p],[v,g,m],[_,d,h]),S([v*1.12,3.3,0],[v,g,m],[v,x,p])}i.tri([-.22,c,l,.22,c,l,-.22,d,h,.22,c,l,.22,d,h,-.22,d,h],u)}},star(i,e){let t=e.tint||"#ffdc73";for(let n=0;n<5;n++)i.cone(.33,1.05,t,0,1,0,{rx:n/5*Wt+.15,n:4,glow:1.3,flat:.7});i.ball(.42,t,0,1,0,{glow:1.3}),i.cyl(1.05,1.25,.14,"#8d7f74",0,-.06,0,{n:10,open:1,wob:.1})},moon(i,e,t,n){let s=e.tint||"#eee9d8",r=1.75;i.ball(r,s,0,r*.93,0,{n:3,glow:.55,jit:.02});for(let a=0;a<13;a++){let o=n()*Wt,l=(n()-.35)*2.2,c=.16+n()*.28,h=Math.cos(o)*Math.cos(l),d=Math.sin(l),u=Math.sin(o)*Math.cos(l);i.ball(c,"#d3ccb6",h*(r-c*.93),r*.93+d*(r-c*.93),u*(r-c*.93),{glow:.4,jit:.02})}},mirror(i,e){i.cyl(2.35,2.3,.06,"#a9a294",0,-.015,0,{n:22,wob:.03}),i.cyl(2.1,2.1,.02,"#9fd0e4",0,.045,0,{n:24,glow:.3,jit:0}),i.ball(.2,"#8d8a86",2.1,.05,.5,{wob:.3}),i.ball(.28,"#8d8a86",-1.6,.05,1.5,{wob:.3}),i.ball(.2,"#8d8a86",-1.2,.05,-1.9,{wob:.3});for(let[t,n]of[[1,.8],[.6,1.2],[-.9,-.7]])i.cyl(.2,.2,.02,"#6f9a4f",t,.065,n,{n:8});i.cone(.09,.1,"#f7c9d8",1,.08,.8,{n:6,rx:0})},stones(i,e,t,n){let s=e.tint||"#97979a";for(let r=0;r<9;r++){let a=r/9*Wt,o=1.35+n()*.3;if(i.box(.34,o,.62,s,Math.cos(a)*1.9,-.05,Math.sin(a)*1.9,{ry:-a,wob:.16}),r%3===0){let l=(r+1)/9*Wt;i.box(.36,.26,1.6,s,(Math.cos(a)+Math.cos(l))*.95,1.42,(Math.sin(a)+Math.sin(l))*.95,{ry:-(a+l)/2,wob:.08})}}i.box(.6,.4,1,s,0,0,0,{wob:.16})},statue(i,e){let t=e.tint||"#aeb3ae";i.box(.9,.6,.9,"#8d8f8c"),i.cyl(.18,.32,.95,t,0,.6,0,{n:7}),i.ball(.18,t,0,1.72,0),i.box(.1,.6,.1,t,.1,1.35,.25,{rx:.6}),i.box(.1,.5,.1,t,0,.95,-.28,{rx:.15})},snowman(i,e){let t="#f8fbfd";i.ball(.48,t,0,.42,0,{n:2}),i.ball(.35,t,0,1.05,0,{n:2}),i.ball(.25,t,0,1.52,0,{n:2}),i.cone(.05,.3,"#ee8a2c",.22,1.52,0,{rz:-1.57,n:5});for(let n of[-1,1])i.box(.04,.06,.06,"#26222a",.225,1.58,n*.09),i.box(.03,.75,.03,"#5b4330",0,1.1,n*.3,{rx:n*1});for(let n=0;n<3;n++)i.box(.05,.06,.06,"#26222a",.335-Math.abs(n-1)*.02,.92+n*.13,0);i.cyl(.27,.27,.1,e.tint||"#d8453a",0,1.28,0,{n:9}),i.box(.06,.4,.12,e.tint||"#d8453a",.28,.95,.12),i.cyl(.3,.3,.04,"#26222a",0,1.7,0,{n:10}),i.cyl(.2,.2,.3,"#26222a",0,1.72,0,{n:10})},scarecrow(i,e){i.box(.08,1.7,.08,"#7a5a3c"),i.box(.08,.08,1.5,"#7a5a3c",0,1.15,0),i.box(.26,.65,.5,e.tint||"#b8553f",0,.72,0),i.box(.2,.2,1.2,e.tint||"#b8553f",0,1.1,0),i.ball(.2,"#e8cf9a",0,1.6,0),i.cone(.18,.4,"#8a6a3c",0,1.72,0,{n:8}),i.cyl(.38,.38,.03,"#8a6a3c",0,1.72,0,{n:10});for(let t of[-1,1]){i.box(.03,.05,.05,"#26222a",.19,1.6,t*.07);for(let n=0;n<3;n++)i.box(.02,.02,.22,"#e8cf6a",0,1.13+n*.06,t*.68,{rx:(n-1)*.3})}},beehive(i,e){let t=e.tint||"#e0ad4c";i.box(.6,.08,.6,"#7a5a3c",0,.3,0);for(let n of[-1,1])for(let s of[-1,1])i.box(.06,.3,.06,"#7a5a3c",n*.22,0,s*.22);for(let n=0;n<5;n++)i.cyl([.34,.36,.31,.22,.08][n],[.31,.34,.36,.31,.22][n],.15,n%2?t:"#cf9a3a",0,.38+n*.14,0,{n:10});i.cyl(.07,.07,.03,"#3a2a20",.34,.52,0,{n:8,rz:-1.57})},nest(i,e,t,n){for(let s=0;s<42;s++){let r=n()*Wt,a=.72+n()*.3;i.box(.05,.05,1,Ct(["#8a6a48","#a5835a","#6d5139"],n),Math.cos(r)*a,.08+n()*.42,Math.sin(r)*a,{ry:-r+(n()-.5)*.5,rx:(n()-.5)*.4})}i.cyl(.8,.7,.12,"#6d5139",0,.06,0,{n:10});for(let[s,r]of[[.2,.1],[-.25,.22],[-.05,-.28]])i.ball(.24,"#cfe6ea",s,.4,r,{sy:1.25,n:2,jit:.02})},bones(i,e){let t="#eee6d2";for(let n=0;n<8;n++){let s=Math.sin((n+1)/9*Math.PI)*1.25;for(let r of[-1,1])i.ring(s,.06,t,-1.6+n*.42,0,0,{n:9,arc:1.45,ry:r>0?1.57:-1.57});i.ball(.13,t,-1.6+n*.42,s,0,{n:0})}i.ball(.5,t,2.05,.4,0,{sx:1.5,sy:.8}),i.box(1,.16,.5,t,2.6,.08,0);for(let n of[-1,1])i.ball(.13,"#4a4038",2.35,.6,n*.33)},skull(i,e){let t=e.tint||"#efe8d6";i.ball(.34,t,0,.4,0,{n:2}),i.box(.3,.24,.32,t,.12,.02,0);for(let n of[-1,1])i.ball(.09,"#2b2426",.28,.4,n*.12);i.box(.03,.07,.05,"#2b2426",.335,.27,0);for(let n=-2;n<3;n++)i.box(.02,.1,.02,"#2b2426",.27,.05,n*.06)},sword(i,e){i.ball(.65,"#8f9196",0,.3,0,{wob:.3,sy:.8}),i.box(.05,1.3,.16,"#dfe7ee",0,.6,0,{glow:.25}),i.box(.1,.1,.62,e.tint||"#e0b040",0,1.88,0),i.cyl(.05,.05,.36,"#6d3b2a",0,1.96,0,{n:6}),i.ball(.09,e.tint||"#e0b040",0,2.37,0,{n:0})},anchor(i,e){let t=e.tint||"#4a525c",n={rz:.28};i.cyl(.08,.08,1.7,t,.1,.1,0,{n:7,...n}),i.ring(.16,.045,t,-.42,1.9,0,{n:10}),i.box(.1,.1,.95,t,-.28,1.45,0),i.ring(.68,.08,t,.02,.72,0,{n:12,arc:Math.PI,ry:1.57,rx:Math.PI});for(let s of[-1,1])i.cone(.16,.32,t,.02,.68,s*.68,{n:4})},flag(i,e,t){let n=e.tint||["#d8453a","#3f7fbf","#f0b93a","#5a9a52"][t];i.cyl(.03,.04,2.2,"#e9e2d4",0,0,0,{n:5}),i.box(.8,.5,.03,n,.42,1.62,0,{rz:-.05}),t%2&&i.box(.8,.16,.04,"#fbf5e8",.42,1.79,0,{rz:-.05})},ball(i,e,t){let n=e.tint||["#d8453a","#f7f4ec","#ee8a3a"][t];i.ball(.36,n,0,.36,0,{n:2,jit:.02}),i.ring(.36,.02,t===1?"#33343c":"#fbf5e8",0,.36,0,{n:18}),i.ring(.36,.02,t===1?"#33343c":"#fbf5e8",0,.36,0,{n:18,ry:1.57})},bridge(i,e){let t=e.tint||"#a9794c";for(let n=0;n<15;n++){let s=n/20,r=-2.2+n*.3,a=Math.sin(s*Math.PI)*1.1;if(i.box(.26,.07,1,t,r,a,0,{rz:Math.cos(s*Math.PI)*.5}),n%3===0)for(let o of[-1,1])i.box(.07,.6,.07,t,r,a,o*.47),n<12&&i.box(.95,.05,.05,t,r+.45,a+.62+(Math.sin((n+1.5)/20*Math.PI)-Math.sin(s*Math.PI))*.55,o*.47,{rz:Math.cos((n+1.5)/20*Math.PI)*.5})}for(let n of[-1.9,-.4])for(let s of[-1,1])i.box(.14,1.1,.14,"#7d5a3a",n,-.3,s*.42)},dock(i,e){let t="#a98660";for(let n=0;n<13;n++)i.box(.26,.07,1,t,.1+n*.3,.34,0,{ry:(i.r()-.5)*.05});for(let n of[.4,2,3.7])for(let s of[-1,1])i.cyl(.08,.09,2.2,"#7d6248",n,-1.6,s*.45,{n:6});i.box(.5,.02,.4,e.tint||"#c4584a",3.4,.42,0)},dragon(i,e){let t=e.tint||"#7a3b48",n="#c9864a",s=1;i.ball(1,t,0,.7,0,{sx:1.5,sy:.72,sz:1.05,wob:.1});for(let r=0;r<13;r++){let a=-2.6+r*.27,o=1.75,l=.5-r*.034;i.ball(Math.max(.1,l),t,Math.cos(a)*o-.2,l*.75,Math.sin(a)*o*-1,{wob:.1})}for(let r=0;r<4;r++)i.ball(.44-r*.03,t,1.25+r*.28,.75-r*.08+(r===0?.15:0),.3+r*.28,{wob:.08});i.box(1,.42,.56,t,2.5,.22,1.2,{ry:-.25}),i.box(.7,.1,.5,n,2.6,.16,1.22,{ry:-.25});for(let r of[-1,1])i.cone(.09,.5,n,2.1,.6,1.12+r*.2,{rz:1,n:5});i.box(.2,.1,.04,"#ffd94a",2.42,.48,1.47,{ry:-.25,glow:1.4}),i.box(.05,.05,.06,"#ffb060",3,.5,1.42,{glow:1.5});for(let r of[-1,1])i.tri([.35,1.2,r*.45,-.5,2.7,r*1.5,-1.6,1.9,r*1.75,.35,1.2,r*.45,-1.6,1.9,r*1.75,-1.5,1.05,r*.8],"#a04f52"),i.box(.09,2,.09,t,.3,1.15,r*.45,{rz:.42,rx:r*.62});for(let r=0;r<7;r++)i.cone(.13,.3,n,-1.1+r*.36,1.32-Math.abs(r-3)*.06,0,{n:4})},boat(i,e,t){let n=e.tint||["#c4493b","#3f7a9a","#e9e2d4","#d9a13a"][t];i.box(1.3,.34,.72,n,0,-.06,0),i.box(1.1,.2,.5,"#7a5a3c",0,.13,0);for(let s of[-1,1])i.box(.62,.34,.12,n,.82,-.06,s*.17,{ry:s*.62});i.box(.3,.3,.3,n,.8,-.06,0),i.box(1.35,.05,.78,"#f6efdf",0,.27,0),i.box(1.12,.06,.54,"#5d452f",0,.275,0);for(let s of[-.35,.2])i.box(.18,.05,.7,"#b98b58",s,.32,0);if(t%2)i.cyl(.03,.04,1.9,"#7a5a3c",.1,.2,0,{n:5}),i.tri([.16,2.05,0,.16,.62,0,.95,.62,0],"#fbf6ea"),i.tri([.04,1.8,0,-.7,.62,0,.04,.62,0],"#f1e6d2");else for(let s of[-1,1])i.box(.05,1.3,.05,"#c69a62",-.05,.3,s*.4,{rx:s*1.2})},ship(i,e){let t="#6d4a32",n=e.tint||"#f6eedc";i.box(3.2,.8,1.2,t,0,-.25,0),i.box(3.3,.12,1.3,"#c99b45",0,.5,0),i.box(1,.8,1.25,t,-1.45,.5,0),i.box(1.1,.1,1.35,"#c99b45",-1.45,1.3,0);for(let s of[-1,1])i.box(1.05,.8,.16,t,1.9,-.25,s*.28,{ry:s*.6});i.box(.7,.78,.5,t,1.75,-.25,0),i.cyl(.04,.07,1.3,t,2.15,.55,0,{n:5,rz:-1.1});for(let s of[-.35,0,.35])i.box(.05,.2,.2,gc,-1.97,.85,s,{glow:1});for(let[s,r]of[[-1,2.9],[.25,3.4],[1.3,2.7]]){i.cyl(.05,.08,r,"#5b4330",s,.5,0,{n:6});for(let a=0;a<2;a++){let o=1.25+a*r*.4,l=1.7-a*.4;i.box(.06,.06,l+.1,"#5b4330",s+.05,o+r*.34,0),i.box(.07,r*.32,l,n,s+.12,o,0,{rz:-.05})}i.tri([s,r+.5,0,s,r+.28,0,s-.5,r+.39,0],"#d8453a")}},balloon(i,e,t){let n=e.tint||["#d8453a","#3f86bf","#f0b93a","#5a9a62","#c77ac0"][t],s=1.6;for(let r=0;r<10;r++){let a=r/10*Wt,o=(r+1)/10*Wt,l=r%2?n:"#fbf4e4",c=[[.12,0],[.72,.65],[.95,1.3],[.72,1.95],[0,2.25]];for(let h=0;h<4;h++){let[d,u]=c[h],[f,p]=c[h+1],x=[Math.cos(a)*d,s+u,Math.sin(a)*d],m=[Math.cos(o)*d,s+u,Math.sin(o)*d],g=[Math.cos(a)*f,s+p,Math.sin(a)*f],y=[Math.cos(o)*f,s+p,Math.sin(o)*f];i.tri([...x,...g,...m,...m,...g,...y],l,{two:!1,glow:.3,jit:.02})}}i.box(.46,.36,.46,"#a87b4c",0,.5,0),i.box(.5,.06,.5,"#7a5a3c",0,.84,0);for(let r of[-1,1])for(let a of[-1,1])i.box(.02,.8,.02,"#7a6a55",r*.2,.86,a*.2);i.ball(.1,"#e2b68c",.05,.98,0),i.cone(.09,.25,"#ffb545",0,1.35,0,{n:5,glow:2})},kite(i,e,t){let n=e.tint||["#d8453a","#3f86bf","#f0b93a","#8d5bc0"][t];i.tri([0,.75,0,0,.1,.45,.06,.1,0],n),i.tri([0,.75,0,.06,.1,0,0,.1,-.45],"#fbf4e4"),i.tri([0,-.75,0,.06,.1,0,0,.1,.45],"#fbf4e4"),i.tri([0,-.75,0,0,.1,-.45,.06,.1,0],n);for(let s=0;s<5;s++)i.tri([-.05*s,-.85-s*.24,.1,-.05*s,-.85-s*.24,-.1,-.05*s,-1-s*.24,0],s%2?n:"#fbf4e4");i.box(.012,4,.012,"#efe9dc",.55,-3.85,0,{rz:.14})},lantern(i,e,t){let n=e.tint||["#ffb14a","#ff8f5a","#ffd07a"][t];i.cyl(.2,.26,.26,n,0,0,0,{n:8,glow:1.5,jit:.02}),i.cyl(.12,.2,.18,n,0,.26,0,{n:8,glow:1.2,jit:.02}),i.cyl(.27,.27,.03,"#8a5a32",0,-.02,0,{n:8})}};xc.tree=xc.oak;function Ug(i,e,t,n){i.ball(.13,e,0,0,0,{sx:1.9}),i.ball(.075,n||e,.24,.04,0),i.cone(.03,.1,"#eaa83a",.3,.03,0,{rz:-1.57,n:4}),i.tri([-.22,0,.05,-.22,0,-.05,-.45,.02,0],t)}var Fg={sheep:{b:[.8,.52,.52],leg:.26,neck:[.12,.08],head:.2,c:[["#f4efe4","#3b3734","#3b3734"],["#4a4441","#2e2a28","#2e2a28"]],wool:1,ear:"side"},cow:{b:[1.15,.6,.55],leg:.42,neck:[.12,.14],head:.26,c:[["#f3ede2","#d9cfc0","#f3ede2"],["#8a5535","#6e4229","#8a5535"],["#3d3a3a","#2c2a2a","#efe8dc"]],horn:.14,ear:"side",tail:"rope",spots:1},pig:{b:[.8,.48,.46],leg:.2,neck:[.02,.1],head:.23,c:[["#f0a7a4","#d98a88","#f0a7a4"],["#e8958f","#c97a75","#efa9a4"]],snout:"#d97f80",ear:"up",tail:"curl"},goat:{b:[.7,.42,.34],leg:.38,neck:[.24,.1],head:.18,c:[["#e9e2d4","#8f8476","#e9e2d4"],["#9b7b5c","#5e4a38","#8b6c50"]],horn:.24,ear:"side",beard:1,tail:"stub"},horse:{b:[1.05,.5,.42],leg:.62,neck:[.46,.22],head:.2,long:1,c:[["#8c5634","#5c3822","#8c5634"],["#e5ddcf","#bdb3a3","#e5ddcf"],["#4a3a33","#33271f","#4a3a33"]],ear:"up",mane:"#2f221b",tail:"hair"},deer:{b:[.8,.4,.32],leg:.56,neck:[.38,.16],head:.17,long:1,c:[["#a9713f","#7d5230","#a9713f"],["#8f5e37","#684428","#8f5e37"]],antler:1,ear:"side",tail:"white"},reindeer:{b:[.85,.46,.36],leg:.5,neck:[.34,.18],head:.19,long:1,c:[["#7d5c44","#54402f","#8f6e54"]],antler:1.4,ear:"side",tail:"white",nose:"#e0342b"},rabbit:{b:[.34,.26,.22],leg:.06,neck:[.1,.05],head:.14,c:[["#b99c7e","#a2876b","#b99c7e"],["#f3efe8","#e2dcd2","#f3efe8"],["#8c8580","#77716c","#8c8580"]],ear:"long",tail:"white"},mouse:{b:[.26,.16,.15],leg:.03,neck:[.01,.05],head:.09,c:[["#a7a2a0","#d8a9a4","#a7a2a0"],["#d9c9ae","#d8a9a4","#d9c9ae"]],ear:"round",tail:"thin"},cat:{b:[.5,.24,.2],leg:.2,neck:[.12,.06],head:.15,c:[["#3a373b","#2d2a2e","#3a373b"],["#e08a3c","#c97629","#e08a3c"],["#f1ece3","#e0d9cd","#d8a26a"],["#8f8d92","#7a787d","#8f8d92"]],ear:"up",tail:"high",eye:"#d8e04a"},dog:{b:[.62,.3,.27],leg:.26,neck:[.16,.08],head:.19,c:[["#c98b4a","#b0763a","#c98b4a"],["#f2ece0","#ded6c7","#8a5a36"],["#4b4340","#37302e","#4b4340"],["#e3b06a","#d19c55","#e3b06a"]],snout:"",ear:"drop",tail:"high"},fox:{b:[.6,.27,.24],leg:.24,neck:[.12,.08],head:.17,c:[["#d9682b","#3a2a24","#d9682b"]],snout:"#f6efe6",ear:"up",tail:"brush"},wolf:{b:[.8,.38,.32],leg:.36,neck:[.16,.12],head:.2,c:[["#8d9198","#70747b","#a4a8ae"],["#4d5058","#3b3e45","#5b5e66"]],snout:"",ear:"up",tail:"brush"},bear:{b:[1.15,.75,.66],leg:.3,neck:[.1,.18],head:.32,c:[["#6b4a34","#553a28","#6b4a34"],["#3b3533","#2c2726","#3b3533"]],snout:"#b08a66",ear:"round",tail:"stub"},lion:{b:[1.05,.48,.42],leg:.38,neck:[.2,.14],head:.26,c:[["#d7a354","#c08e43","#d7a354"],["#d7a354","#c08e43","#d7a354"]],snout:"#efd6a4",ear:"round",tail:"rope",ruff:"#8d5426"},elephant:{b:[1.7,1.15,1],leg:.7,thick:2,neck:[.2,.3],head:.52,c:[["#8f9299","#7d8087","#8f9299"]],trunk:1,ear:"fan",tail:"thin"},giraffe:{b:[1,.55,.46],leg:1.15,neck:[1.65,.42],head:.2,long:1,c:[["#e6b65c","#d9a548","#e6b65c"]],spots:2,horn:.16,ear:"side",tail:"rope"},camel:{b:[1.15,.55,.48],leg:.78,neck:[.55,.4],head:.2,long:1,c:[["#cf9f63","#b98a50","#cf9f63"]],hump:1,ear:"round",tail:"rope"}},Hn="#17151a";function dw(i,e,t){let[n,s,r]=e.c[t%e.c.length],[a,o,l]=e.b,c=.09*(e.thick||1)*Math.sqrt(a),h=e.leg;for(let y of[-1,1])for(let _ of[-1,1])i.box(c,h+o*.3,c,s,y*(a/2-c),0,_*(l/2-c*.7));if(e.wool?(i.ball(.36,n,0,h+o*.5,0,{sx:1.25,wob:.2}),i.ball(.2,n,a*.32,h+o*.86,0,{wob:.2})):i.box(a,o,l,n,0,h,0,{wob:.06}),e.hump&&i.cone(.32,.42,n,-.05,h+o-.04,0,{n:6}),e.spots)for(let y=0;y<7*e.spots;y++){let _=.1+i.r()*.13/e.spots;i.box(_*1.5,_*1.5,l+.02,t%3===1&&e.spots===1?"#f0e6d6":e.spots===2?"#a5642c":"#3a3431",(i.r()-.5)*(a-.3),h+.06+i.r()*(o-.3),0)}let d=a/2+e.neck[1],u=h+o+e.neck[0],f=e.head;if(e.neck[0]>.18){let y=d-a/2+.08,_=Math.hypot(y,e.neck[0]+o*.4);i.box(f*.95,_,f*.9,n,a/2-.08,h+o*.6,0,{rz:-Math.atan2(y,e.neck[0]+o*.4)})}e.mane&&i.box(.07,e.neck[0]+.2,.08,e.mane,a/2-.03,h+o*.85,0,{rz:-.45}),e.ruff&&i.ball(f*1.25,e.ruff,d-f*.5,u,0,{sx:.7,wob:.25});let p=f*(e.long?2:1.45);i.box(p,f*1.2,f*1.15,r,d+(p-f)*.35,u-f*.6,0);let x=d+(p-f)*.35+p/2;e.snout!==void 0&&i.box(f*.7,f*.55,f*.65,e.snout||r,x+f*.3,u-f*.5,0),(e.snout===""||e.nose||e.snout)&&i.box(f*.22,f*.22,f*.28,e.nose||"#2a2224",x+(e.snout!==void 0?f*.68:0),u-f*(e.snout!==void 0?.12:.1),0,{glow:e.nose?.9:0});for(let y of[-1,1]){i.box(f*.2,f*.24,.02,e.eye||(s==="#3b3734"?"#f4efe4":Hn),x-f*.5,u+f*.1,y*f*.58);let _=d-f*.35,v=u+f*.5;if(e.ear==="up"&&i.cone(f*.28,f*.6,r,_,v,y*f*.36,{n:4}),e.ear==="side"&&i.box(f*.3,f*.18,f*.6,r,_,v-f*.3,y*f*.8),e.ear==="long"&&i.box(f*.3,f*1.7,f*.28,r,_,v,y*f*.3,{rz:.15}),e.ear==="round"&&i.ball(f*.33,r,_,v+f*.1,y*f*.5,{n:0}),e.ear==="drop"&&i.box(f*.4,f*.8,f*.14,s,_,v-f*.85,y*f*.66),e.ear==="fan"&&i.box(f*.2,f*1.5,f*1.1,n,_-.05,v-f*1.35,y*f*1.05,{ry:y*-.5}),e.horn&&i.cone(.045,e.horn,"#d8cdb8",_,v,y*f*.4,{n:5,rx:e.spots===2?0:y*.5}),e.antler){let S=e.antler*.3;i.box(.04,S*1.3,.04,"#d2b48c",_,v,y*f*.3,{rx:y*.5}),i.box(.035,S*.7,.035,"#d2b48c",_,v+S*.6,y*(f*.3+S*.3),{rz:-.8}),i.box(.035,S*.6,.035,"#d2b48c",_,v+S*.8,y*(f*.3+S*.4),{rz:.7})}}if(e.beard&&i.cone(.06,.18,"#cfc5b3",x-.08,u-f*.95,0,{n:4}),e.trunk){i.box(.2,.55,.2,n,x+.06,u-.75,0,{rz:.1}),i.box(.16,.5,.16,n,x+.06,u-1.15,0,{rz:-.25});for(let y of[-1,1])i.cone(.06,.5,"#f2ead8",x,u-.5,y*.24,{rz:-1.9,n:5})}let m=-a/2,g=h+o*.8;e.tail==="rope"&&(i.box(.05,o*.9,.05,s,m-.04,g-o*.75,0,{rz:-.1}),i.box(.1,.12,.1,"#3a2c25",m-.02,g-o*.85,0)),e.tail==="thin"&&i.box(.03,.35*a+.1,.03,s,m,g-.05,0,{rz:1.2}),e.tail==="white"&&i.ball(.09+a*.03,"#f6f1e8",m,g,0,{n:0}),e.tail==="stub"&&i.box(.1,.14,.1,n,m-.03,g,0,{rz:.7}),e.tail==="curl"&&i.ring(.06,.02,s,m-.04,g,0,{n:7}),e.tail==="high"&&i.box(.06,.42,.06,n,m+.02,g,0,{rz:.45}),e.tail==="hair"&&i.box(.12,.55,.12,e.mane,m-.02,g-.5,0,{rz:-.15}),e.tail==="brush"&&(i.ball(.14,n,m-.2,g-.02,0,{sx:1.9,rz:-.35}),i.ball(.08,"#f6efe6",m-.43,g-.1,0,{n:0}))}var fw=["#f1c9a5","#8d5a3a","#d9a06f","#5a3a28","#e8b98f","#b57a4e"],pw=["#d9534a","#3f7fbf","#e9b23c","#5a9a62","#8a62b0","#e07a4a"],mw=["#3a2a20","#1c1816","#8a4b22","#d8b26a","#b9b4ae","#2b2522"];function _p(i,e,t){let n=fw[e],s=pw[(e*5+2)%6],r=mw[(e*3+1)%6];i.box(.1*t,.28*t,.1*t,"#3b4254",0,0,.08*t),i.box(.1*t,.28*t,.1*t,"#3b4254",0,0,-.08*t),i.cyl(.13*t,.2*t,.46*t,s,0,.24*t,0,{n:6}),i.ball(.155*t,n,0,.84*t,0),i.ball(.17*t,r,-.035*t,.89*t,0,{sy:.85});for(let a of[-1,1])i.box(.07*t,.36*t,.07*t,s,0,.34*t,a*.2*t,{rx:a*-.22}),i.box(.02*t,.04*t,.03*t,Hn,.145*t,.83*t,a*.055*t)}var yc={person:(i,e,t)=>_p(i,t,1),people:(i,e,t)=>_p(i,t,.92+t*.03),child:(i,e,t)=>_p(i,t,.64),robot(i,e,t){let n=t?"#c9a24a":"#9fb0ba";i.box(.1,.22,.12,"#59626b",0,0,.12),i.box(.1,.22,.12,"#59626b",0,0,-.12),i.box(.34,.42,.44,n,0,.2,0),i.box(.3,.28,.34,n,0,.68,0),i.cyl(.02,.02,.18,"#59626b",0,.96,0),i.ball(.05,"#ff6b4a",0,1.16,0,{glow:1});for(let s of[-1,1])i.box(.03,.08,.08,"#7ff0ff",.15,.78,s*.08,{glow:1}),i.box(.08,.36,.08,"#59626b",0,.24,s*.28)},penguin(i){i.ball(.24,"#2b2f38",0,.32,0,{sy:1.35}),i.ball(.2,"#f7f5ef",.07,.29,0,{sy:1.3}),i.ball(.15,"#2b2f38",.02,.68,0),i.cone(.05,.14,"#f0a030",.14,.66,0,{rz:-1.57,n:4});for(let e of[-1,1])i.box(.06,.3,.04,"#2b2f38",0,.2,e*.24,{rx:e*-.3}),i.box(.16,.04,.1,"#f0a030",.06,0,e*.1),i.box(.02,.03,.03,"#fff",.15,.73,e*.06)},frog(i,e,t){let n=t?"#7fae3c":"#4f9a4a";i.ball(.17,n,0,.13,0,{sx:1.2,sy:.75});for(let s of[-1,1])i.ball(.055,n,.1,.26,s*.08,{n:0}),i.box(.03,.04,.03,Hn,.145,.25,s*.085),i.box(.2,.06,.08,n,-.06,0,s*.18,{ry:s*.4})},turtle(i){i.ball(.42,"#5f7d3d",0,.24,0,{sy:.6,wob:.1}),i.box(.8,.1,.62,"#c9b477",0,.12,0),i.ball(.13,"#8fa860",.52,.27,0);for(let e of[-1,1])for(let t of[-1,1])i.box(.2,.1,.22,"#8fa860",e*.28,0,t*.32);for(let e of[-1,1])i.box(.03,.04,.03,Hn,.62,.29,e*.06)},crab(i,e,t){let n=t?"#e58a3c":"#d8483a";i.ball(.17,n,0,.16,0,{sy:.6,sz:1.35});for(let s of[-1,1]){for(let r=-1;r<2;r++)i.box(.03,.16,.03,n,r*.09,0,s*.24,{rx:s*-.6});i.ball(.09,n,.24,.17,s*.19,{n:0,sx:1.3}),i.box(.14,.05,.05,n,.16,.13,s*.17),i.box(.02,.1,.02,n,.1,.24,s*.06),i.box(.04,.04,.04,Hn,.1,.33,s*.06)}},monkey(i,e,t){let n=t?"#5a4030":"#7d5638",s="#e2b68c";i.ball(.2,n,0,.36,0,{sy:1.25}),i.ball(.17,n,.06,.74,0),i.ball(.12,s,.13,.71,0);for(let r of[-1,1])i.ball(.07,s,.04,.77,r*.18,{n:0}),i.box(.02,.04,.03,Hn,.24,.75,r*.05),i.box(.06,.4,.06,n,.06,.06,r*.22,{rx:r*-.15}),i.box(.16,.07,.08,n,.06,0,r*.1);i.ring(.16,.025,n,-.3,.42,0,{n:9,arc:4.4})},bird(i,e,t){let n=["#c65a3a","#4f86b8","#8a6a4a"][t];i.ball(.12,n,0,.17,0,{sx:1.25}),i.ball(.08,n,.11,.3,0),i.cone(.025,.08,"#eaa83a",.18,.29,0,{rz:-1.57,n:4}),i.box(.14,.03,.08,n,-.2,.18,0,{rz:-.4}),i.box(.015,.1,.015,"#5a4632",0,0,.03),i.box(.015,.1,.015,"#5a4632",0,0,-.03),i.box(.02,.025,.13,Hn,.14,.31,0)},owl(i,e,t){let n=t?"#efe9de":"#8a6846";i.cyl(.12,.16,.9,"#6d5139",0,0,0,{n:6}),i.ball(.24,n,0,1.12,0,{sy:1.25}),i.ball(.2,t?"#fff":"#c9a679",.07,1.06,0,{sy:1.1});for(let s of[-1,1])i.cyl(.075,.075,.03,"#ffd34a",.2,1.24,s*.09,{rz:-1.57,n:8,glow:.9}),i.box(.03,.06,.06,Hn,.235,1.21,s*.09),i.cone(.05,.14,n,0,1.36,s*.13,{n:4}),i.box(.16,.3,.05,n,-.03,.92,s*.22,{rx:s*-.15});i.cone(.03,.08,"#e09a30",.25,1.16,0,{rz:-2.2,n:4})},dinosaur(i,e,t){if(t){let n="#6d9a6a",s="#547a52";i.ball(.75,n,0,1.15,0,{sx:1.45,sy:.85,wob:.1});for(let r of[-1,1])for(let a of[-1,1])i.cyl(.15,.2,1,s,r*.6,0,a*.34,{n:6});for(let r=0;r<7;r++)i.box(.36,.42,.34-r*.02,n,.95+r*.13,1.25+r*.33,0,{rz:-.35});i.box(.5,.26,.28,n,2,3.5,0);for(let r of[-1,1])i.box(.05,.07,.02,Hn,2.08,3.65,r*.145);for(let r=0;r<7;r++)i.box(.36,.32-r*.035,.32-r*.035,n,-1.05-r*.3,1.02-r*.1,0,{rz:.3})}else{let n="#b0713c",s="#8a5528";i.box(1.1,.75,.65,n,0,1,0,{rz:.35,wob:.1});for(let r of[-1,1])i.box(.36,.7,.24,s,-.15,.5,r*.28),i.box(.16,.6,.16,s,-.2,0,r*.28),i.box(.42,.1,.22,s,-.08,0,r*.28),i.box(.24,.08,.06,s,.72,1.4,r*.2,{rz:-.4}),i.box(.06,.09,.02,"#ffd34a",.95,2.22,r*.235,{glow:.4});i.box(.4,.6,.42,n,.52,1.5,0,{rz:-.3}),i.box(.85,.3,.46,n,.95,2.05,0),i.box(.7,.13,.4,s,.95,1.87,0,{rz:-.12}),i.box(.6,.06,.42,"#fff4e0",1.05,2,0);for(let r=0;r<6;r++)i.box(.34,.44-r*.06,.4-r*.055,n,-.65-r*.28,1-r*.05,0,{rz:.15})}},duck(i,e,t){let n=t?"#f2c53d":"#f3efe6";i.ball(.22,n,0,.1,0,{sx:1.35,sy:.85}),i.box(.12,.16,.1,n,-.27,.14,0,{rz:.7}),i.ball(.12,t?n:"#2f6b4a",.2,.37,0),i.box(.14,.05,.1,"#ee9430",.33,.33,0);for(let s of[-1,1])i.box(.03,.035,.02,Hn,.26,.39,s*.1)},swan(i){let e="#fbf9f4";i.ball(.34,e,0,.14,0,{sx:1.5,sy:.8});for(let t of[-1,1])i.box(.55,.26,.08,e,-.1,.2,t*.24,{rx:t*.25,rz:.2});i.box(.12,.42,.12,e,.42,.2,0,{rz:-.3}),i.box(.11,.4,.11,e,.53,.55,0,{rz:.25}),i.ball(.11,e,.48,.97,0),i.box(.17,.06,.07,"#e8833a",.62,.93,0),i.box(.05,.05,.15,"#26222a",.55,.97,0)},shark(i){i.ball(.5,"#76828d",0,-.16,0,{sx:2,sy:.55,sz:.7}),i.tri([.18,.05,0,-.42,.05,0,-.36,.62,0],"#6b7782"),i.tri([-.95,-.1,0,-1.35,-.35,0,-1.4,.38,0],"#6b7782")},fish(i,e,t){let n=["#e8853a","#8fb4c9","#d8564a","#c9cfd4"][t];i.ball(.24,n,0,0,0,{sx:1.7,sz:.55}),i.tri([-.34,0,0,-.64,.2,0,-.6,-.2,0],n),i.tri([.1,.16,0,-.18,.16,0,-.12,.34,0],n),i.box(.05,.06,.24,Hn,.26,.02,0)},whale(i){let e="#48617a",t="#d5dde2";i.ball(1,e,0,0,0,{sx:2.05,sy:.82,sz:.95,n:2}),i.ball(.92,t,.25,-.2,0,{sx:1.8,sy:.72,sz:.88,n:2});for(let n=0;n<4;n++)i.box(.62,.56-n*.11,.7-n*.16,e,-1.75-n*.42,-.2+n*.13,0,{rz:-.25});for(let n of[-1,1])i.tri([-3.1,.32,0,-3.8,.5,n*.95,-3.5,.42,n*.1],e),i.tri([.6,-.35,n*.8,-.4,-.62,n*1.75,-.15,-.4,n*.8],e),i.box(.1,.12,.05,Hn,1.35,-.06,n*.66)},ghost(i){i.cyl(.24,.32,.6,"#f2f4fb",0,.1,0,{n:8,glow:.45}),i.ball(.27,"#f2f4fb",0,.74,0,{glow:.45});for(let e=0;e<6;e++)i.cone(.11,.2,"#f2f4fb",Math.cos(e*1.05)*.22,.12,Math.sin(e*1.05)*.22,{rx:Math.PI,n:4,glow:.45});for(let e of[-1,1])i.ball(.045,"#2a2b3a",.24,.78,e*.09,{n:0,sy:1.5});i.ball(.035,"#2a2b3a",.27,.66,0,{n:0})}};for(let i in Fg)yc[i]=(e,t,n)=>dw(e,Fg[i],n);var Ut=Math.PI*2,gw=new Set(["house"]);var xw={lamp:[2.05,1.6],campfire:[.6,2.4],lighthouse:[4.85,2.4],candle:[.42,.6],lantern:[.15,1.4],star:[1,2.2],moon:[1.7,4.2],door:[1,1.7],house:[.75,1.5],igloo:[.4,.9],tent:[.5,1.2],train:[1.1,1],cake:[1.7,1.3],computer:[.6,1],rocket:[2.1,.8]},yw=new Set(["castle","pyramid","dragon","moon","mirror","stones"]),bp=i=>1-Math.pow(1-yt(i),3),vp=i=>i<=0?0:i>=1?1:1+Math.pow(2,-9*i)*Math.sin((i*8-.75)*Ut/3)*-1,Mi=new Oe,kg=new Et,Mp=new un,Wi=new I,nd=new I,wp;function _w(){if(wp)return wp;let i=document.createElement("canvas");i.width=i.height=64;let e=i.getContext("2d"),t=e.createRadialGradient(32,32,0,32,32,32);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.25,"rgba(255,255,255,.42)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),wp=new sa(i)}var id=class{constructor(e,t,{calm:n=!1}={}){this.plan=e,this.sky=t,this.age=0,this.calm=n,this.group=new kn,this.mat=yp(t.u),this.matS=yp(t.u,{side:tn}),this.stills=[],this.movers=[],this.tap=[],this.lights=[],this.smokes=[],this.beams=[],this.sails=[],this.flutters=[],this.geos=new Map,this.mood=Ju(e),this.lands=[];let s=0,r=e.islands;r.forEach((l,c)=>{let h=new Ku(l,s,(c%2?1:-1)*(r.length>1?3.6:0));this.lands.push(h),r[c+1]&&(s+=(l.size+r[c+1].size)*.98+2.6)});for(let l of this.lands)l.cx-=s/2;this.links=[];for(let l=0;l+1<r.length;l++)this.link(this.lands[l],this.lands[l+1]);let a=this.lands.at(-1),o=this.lands[0];this.width=a.cx+a.R-(o.cx-o.R),this.reach=Math.max(this.width,2*Math.max(...this.lands.map(l=>l.R)))+16;for(let l of this.lands)this.fill(l);t.shores(this.lands,0,0,this.reach+10),this.finish()}geo(e,t,n,s=""){let r=n.isle.seed+"|"+e+"|"+t+"|"+s;if(this.geos.has(r))return this.geos.get(r);let a=n.c,o=n.isle.tint,l=Ss(n.isle.seed*31+t*977+e.length*7919),h={leaf:o?Va(o):a.leaf,needle:o?Va(o):n.isle.climate==="autumn"?["#5d7a48","#6d8850"]:n.isle.climate==="dark"?["#2c5a48","#356852"]:["#3f7550","#4b8459","#356846"],palm:o?Va(o):["#4f9f4c","#3f8c45","#68b255"],birch:o?Va(o):n.isle.climate==="autumn"?["#e8b83e","#dd9a33"]:["#9cc05a","#86b04f"],willow:o?Va(o):["#8fae5a","#7c9d50","#a1bd68"],blade:o?Va(o):n.isle.climate==="desert"?["#d0b566","#c2a455"]:n.isle.climate==="dark"?["#4d8058","#5a9063"]:["#86b152","#99c25f","#74a048"],trunk:"#75533a",rock:a.r,snow:!!a.snow,roof:["#b5523c","#4d6f8c","#8a5a78","#5b7d5a","#c07a3c"][n.isle.seed%5],tint:o},d=wt.get(e),u=new za(l,s?0:d.how==="plant"?e==="flag"?.5:d.room<.5?1.6:2.2:0);if(s==="sails"?xc.sails(u,h,t,l):d.how==="flock"?Ug(u,...{gulls:["#f8f8f6","#c9d0d6","#f8f8f6"],crows:["#25242b","#1c1b21","#25242b"],birds:[["#5a6f94","#465878","#e8d9c4"],["#c1624a","#8f4637","#f0dcc0"],["#e8c04a","#b8923a","#f6e6b0"]][t]}[e]):(yc[e]||xc[e])(u,yc[e]&&/person|people|child/.test(e)?{...h,tint:null}:h,t,l),o&&yc[e]&&!/person|people|child|robot/.test(e)){let p=new ie(o),x=new ie;for(let m=0;m<u.c.length;m+=3)x.setRGB(u.c[m],u.c[m+1],u.c[m+2]).lerp(p,.72),u.c[m]=x.r,u.c[m+1]=x.g,u.c[m+2]=x.b}let f=u.done();return this.geos.set(r,f),f}link(e,t){let n=t.cx-e.cx,s=t.cz-e.cz,r=Math.hypot(n,s),a=n/r,o=s/r,l=e.R*1.3,c=t.R*1.3;for(;l>1&&e.h(a*l,o*l)<.62;)l-=.15;for(;c>1&&t.h(-a*c,-o*c)<.62;)c-=.15;l-=.5,c-=.5,e.level(a*l,o*l,1,.72),t.level(-a*c,-o*c,1,.72),(e.busy||=[]).push([a*l,o*l,1.6]),(t.busy||=[]).push([-a*c,-o*c,1.6]);let h=e.cx+a*l,d=e.cz+o*l,u=r-l-c,f=Math.max(6,Math.round(u/.36)),p=new za(Ss(e.isle.seed^t.isle.seed)),x=Math.min(1.7,.5+u*.09),m=-Math.atan2(o,a);for(let y=0;y<=f;y++){let _=y/f,v=.72+Math.sin(_*Math.PI)*x,S=_*u,w=Math.cos(_*Math.PI)*Math.PI*x/u,C=h+a*S,b=d+o*S;if(p.box(u/f*.86,.08,1.15,y%2?"#b08457":"#a4784c",C,v,b,{ry:m,rz:0}),y%3===0){for(let E of[-1,1])if(p.box(.08,.72,.08,"#8a6340",C-o*E*.53,v,b+a*E*.53,{ry:m}),y+3<=f){let P=(y+3)/f,R=.72+Math.sin(P*Math.PI)*x,D=3/f*u;p.box(Math.hypot(D,R-v),.045,.045,"#d9c7a0",C+a*D/2-o*E*.53,(v+R)/2+.66,b+o*D/2+a*E*.53,{ry:m,rz:Math.atan2(R-v,D)})}}if(y%6===3&&y>2&&y<f-2)for(let E of[-1,1])p.box(.13,v+2.4,.13,"#7d5a3a",C-o*E*.45,-2.4,b+a*E*.45,{ry:m})}let g=new rt(p.done(),this.mat);g.castShadow=g.receiveShadow=!0,g.userData.when=1.7+this.links.length*.25,this.links.push(g),this.group.add(g)}fill(e){let t=e.isle,n=Ss(t.seed^40503),s=e.busy||=[],r=e.R,a=t.scale||1,o=[],l=(x,m)=>o.every(g=>Math.hypot(x-g[0],m-g[1])>g[2]+.5),c=(x,m,g)=>s.every(y=>Math.hypot(x-y[0],m-y[1])>y[2]+g),h=(x,m,g,y=90,_=.62,v=!1)=>{let S=null,w=1e9;for(let C=0;C<y;C++){let b=n()*Ut,E=Math.sqrt(n())*r*.95,P=Math.cos(b)*E,R=Math.sin(b)*E;if(e.h(P,R)<_||!c(P,R,x)||v&&!l(P,R)||g&&e.steep(P,R)>g||e.c.cone&&E<2.3+x*1.15)continue;if(!m)return[P,R];let O=Math.hypot(P-m[0],R-m[1])+e.steep(P,R)*1.3+(e.shore(b)-E<x*1.1?3:0);O<w&&(w=O,S=[P,R])}return S},d=[...t.main.map(x=>({...x,main:!0})),...t.also].filter(x=>wt.has(x.kind)),u=x=>({still:0,shore:1,plant:3})[x.how]??2;if(d.sort((x,m)=>(m.main?1:0)-(x.main?1:0)||u(wt.get(x.kind))-u(wt.get(m.kind))||wt.get(m.kind).room-wt.get(x.kind).room),t.main.length||t.gone){let x={temperate:"oak:3,bush:4,grass:26,flower:8,rock:3",meadow:"oak:2,birch:2,grass:34,flower:16,bush:3",autumn:"oak:4,bush:3,grass:20,rock:3",snow:"pine:7,rock:4",desert:"cactus:3,rock:6,grass:12",tropic:"palm:5,bush:7,grass:16,flower:6",volcanic:"bare:4,rock:9",marsh:"reed:16,willow:2,grass:18",moon:"rock:8,crystal:2",dark:"pine:5,bush:4,grass:22,mushroom:4"}[t.climate];for(let m of x.split(",")){let[g,y]=m.split(":");d.find(v=>v.kind===g)||d.push({kind:g,n:t.gone?Math.ceil(y*.6):+y,extra:1})}}d.sort((x,m)=>(x.extra||0)-(m.extra||0));let f=!0;for(let x of d){let m=wt.get(x.kind),g=x.main?a:1,y=x.main&&x.n>24&&m.room>.5?.72:1,_=x.main&&f?1:0;if(x.kind==="smoke"){e.smoke=!0;continue}let v=x.n;if(!x.main&&["plant"].includes(m.how)&&(v=Math.round(v*$t(.8,1.2,r/12))),m.how==="flutter"){this.flutter(e,x.kind,v,n);continue}for(let S=0;S<v;S++){let w=Math.floor(n()*m.versions),C=g*y*(m.how==="plant"||x.kind==="rock"?.8+n()*.45:.94+n()*.12)*(_&&v===1&&m.how==="still"&&!yw.has(x.kind)?1.22:1),b=m.room*C,E={kind:x.kind,v:w,size:C,land:e,main:x.main};if(x.main&&t.fly&&["still","walk","hop","slow","swim","plant","bob","leap"].includes(m.how)){this.mover(E,"hover",{x:(n()-.5)*r*1.1,z:(n()-.5)*r*.9,y:5.4+n()*3.4,a:n()*Ut,wings:!0});continue}if(m.how==="still"||m.how==="plant"){let P=m.how==="still"&&m.room>=.75,R=x.main?[0,r*(e.c.cone?.72:.1)]:null,D=h(b*(m.how==="plant"&&m.room<.5?.7:1),x.main&&m.how==="still"?R:null,m.how==="plant"?1.1:P?1.4:.8,v>30?40:110,.62,!x.main&&m.room>.5)||(x.main&&S===0?[0,e.c.cone?r*.55:0]:null);if(!D)continue;if(P&&e.level(D[0],D[1],b*.95),s.push([D[0],D[1],b*(m.how==="plant"?.8:1)]),x.main&&m.how==="still")for(let G of[1.3,2.7,4.1])o.push([D[0]+G*.32,D[1]+b+G,.75+b*.35]);let O=m.how==="plant"||x.kind==="rock"||x.kind==="grave"&&!1?n()*Ut:(gw.has(x.kind)?0:-Math.PI/2)+(n()-.5)*(x.kind==="grave"?.25:x.kind==="castle"?.5:1);this.stills.push({...E,x:D[0],z:D[1],ry:x.kind==="flag"?(n()-.5)*.6:O})}else if(m.how==="shore")for(let P=0;P<40;P++){let R=x.kind==="dock"?Math.PI/2+(n()-.5)*(1.6+P*.1):n()*Ut,D=r*1.3;for(;D>1&&e.h(Math.cos(R)*D,Math.sin(R)*D)<(x.kind==="dock"?.3:.22+n()*.2);)D-=.12;let O=Math.cos(R)*D,G=Math.sin(R)*D;if(c(O,G,b)){s.push([O,G,b]),this.stills.push({...E,x:O,z:G,ry:x.kind==="dock"?-R:n()*Ut,y:x.kind==="dock"?.1:void 0});break}}else if(["walk","hop","slow"].includes(m.how)){let P=h(b*.8,x.main?[0,r*(e.c.cone?.6:.25)]:null,.75,70)||h(b*.4,null,1.2,60);if(!P)continue;if(s.push([P[0],P[1],b*.55]),x.main)for(let R of[1.2,2.6,4])o.push([P[0]+R*.32,P[1]+R,.9]);this.mover(E,m.how,{x:P[0],z:P[1],a:-Math.PI/2+(n()-.5)*2.4,r:n})}else if(m.how==="hover")this.mover(E,"hover",{x:(n()-.5)*r*1.25,z:(n()-.5)*r,y:m.size+(x.kind==="ghost"?0:n()*3.5),a:n()*Ut,low:x.kind==="ghost"});else if(m.how==="flock")this.mover(E,"flock",{a:n()*Ut,R:r*(.45+n()*.55),y:e.H+m.size*.55+n()*2.5,sp:(.26+n()*.16)*(n()<.15?-1:1),wings:"bird"});else{let P,R,D=0;do{P=x.kind==="ship"?(n()<.5?-.7:-2.6)+D*.08*(n()-.5):m.how==="bob"||x.kind==="whale"?Math.PI/2+(n()-.5)*(x.main?2.6:3.6)+D*.1:n()*Ut;let O=x.kind==="ship"?-2.6:x.kind==="whale"?-3.2:-1.1;for(R=r*.6;e.h(Math.cos(P)*R,Math.sin(P)*R)>O&&R<r*1.7;)R+=.2;R+=b*.6+n()*(x.kind==="boat"?1.5:2.5)}while(++D<30&&(!c(Math.cos(P)*R,Math.sin(P)*R,b)||this.lands.some(O=>O!==e&&Math.hypot(e.cx+Math.cos(P)*R-O.cx,e.cz+Math.sin(P)*R-O.cz)<O.R*1.25)));s.push([Math.cos(P)*R,Math.sin(P)*R,b]),this.mover(E,m.how,{x:Math.cos(P)*R,z:Math.sin(P)*R,a:n()*Ut,d:R,dir:n()<.5?-1:1,off:n()*20})}}f=!1}let p=e.mesh();e.m=new rt(p,this.mat),e.m.position.set(e.cx,0,e.cz),e.m.castShadow=e.m.receiveShadow=!0,e.m.userData.land=!0,this.group.add(e.m),e.c.cone&&(this.smokes.push({x:e.cx,y:e.h(0,0)+.4,z:e.cz,big:2.6,c:"#5d5452",at:1}),this.lights.push({x:e.cx,y:e.h(0,0)+2.4,z:e.cz,p:3,c:"#ff7a30"}))}mover(e,t,n){this.movers.push({...e,how:t,...n,home:[n.x,n.z],off:n.off??this.movers.length*1.37,wait:1+this.movers.length%5})}flutter(e,t,n,s){this.flutters.push({land:e,kind:t,bits:Array.from({length:n},()=>{let r=s()*Ut,a=Math.sqrt(s())*e.R*.85;return{x:Math.cos(r)*a,z:Math.sin(r)*a,o:s()*100,h:.5+s()*1.7,c:s()}})})}finish(){let e=new Map;for(let r of this.stills){let a=r.land.isle.seed+r.land.cx+"|"+r.kind+"|"+r.v;e.has(a)||e.set(a,[]),e.get(a).push(r)}for(let r of e.values()){let a=r[0],o=new Kn(this.geo(a.kind,a.v,a.land),this.mat,r.length);o.castShadow=wt.get(a.kind).room>.22,o.receiveShadow=!0,o.frustumCulled=!1,o.userData.list=r,this.group.add(o),this.tap.push(o),r.forEach((l,c)=>{let h=l.land;l.wy=(l.y??h.h(l.x,l.z))-(l.kind==="moon"||l.kind==="star"?.1:.02),l.wx=h.cx+l.x,l.wz=h.cz+l.z,l.mesh=o,l.i=c,l.when=.95+Math.hypot(l.x,l.z)/h.R*.9+(l.main?0:.35)+c%7*.04+(h.cx+this.width/2)/this.width*(this.lands.length>1?.7:0),l.e=new Et().setFromEuler(Mp.set(0,l.ry,0));let d=xw[l.kind];d&&this.lights.push({x:l.wx,y:l.wy+d[0]*l.size,z:l.wz,p:d[1]*(l.main?1.2:1),c:l.kind==="moon"?"#e6e8ff":l.kind==="computer"?"#8df0d0":"#ffb35c",halo:!["house","tent","igloo","door","rocket","train"].includes(l.kind),kind:l.kind,r:l.size});let u=(f,p,x)=>(Wi.set(f,p,x).multiplyScalar(l.size).applyQuaternion(l.e),{x:l.wx+Wi.x,y:l.wy+Wi.y,z:l.wz+Wi.z});if(l.kind==="house"&&(h.smoke||h.c.snow||l.main&&c===0)&&this.smokes.push({...u(-.5,2.3,-.15),big:.5,c:"#e8e6ea",at:l.when+.6}),l.kind==="campfire"&&this.smokes.push({...u(0,.9,0),big:.45,c:"#9a949a",at:l.when+.4}),l.kind==="train"&&this.smokes.push({...u(1.85,1.9,0),big:.75,c:"#e4e1e2",at:l.when+.5}),l.kind==="teacup"&&this.smokes.push({...u(0,1.1,0),big:.6,c:"#ffffff",at:l.when+.5}),l.kind==="windmill"){let f=new rt(this.geo("windmill",0,h,"sails"),this.matS);f.castShadow=!0;let p=u(.98,2.58,0);f.position.set(p.x,p.y,p.z),f.userData={ry:l.ry,s:l.size,when:l.when+.15,o:c},this.sails.push(f),this.group.add(f)}if(l.kind==="lighthouse"){let f=vw(),p=u(0,4.85,0);f.position.set(p.x,p.y,p.z),this.beams.push(f),this.group.add(f)}})}for(let r of this.movers){let a=new kn,o=new rt(this.geo(r.kind,r.v,r.land),this.matS);if(o.castShadow=r.how!=="flock",o.receiveShadow=!0,o.userData.one=r,a.add(o),r.g=a,r.body=o,r.when=1.5+r.off*.37%1.1,this.tap.push(o),r.wings){let l=r.wings==="bird",c=l?[.62,.17]:[Math.max(.9,wt.get(r.kind).room*1.25),.42],h=l?{gulls:"#e3e8ec",crows:"#25242b",birds:["#465878","#8f4637","#b8923a"][r.v]}[r.kind]:"#ffffff",d=o.geometry.boundingBox;r.w=[-1,1].map(u=>{let f=new za(()=>.5);f.tri([c[1],0,0,-c[1],0,0,-c[1]*.6,.02,u*c[0]],h),f.tri([c[1],0,0,-c[1]*.6,.02,u*c[0],c[1]*.35,.02,u*c[0]*.75],h);let p=new rt(f.done(),this.matS);return l||p.position.set(0,d.max.y*.68,u*d.max.z*.7),a.add(p),p})}r.kind==="lantern"&&(r.lit=!0),this.group.add(a)}let t=9;if(this.smokes.length){this.puffM=new gi({transparent:!0,opacity:.62,depthWrite:!1,flatShading:!0}),this.puffs=new Kn(new Qn(1,1),this.puffM,this.smokes.length*t),this.puffs.frustumCulled=!1;let r=new ie;this.smokes.forEach((a,o)=>{for(let l=0;l<t;l++)this.puffs.setColorAt(o*t+l,r.set(a.c))}),this.NP=t,this.group.add(this.puffs)}let n=this.lights.filter(r=>r.halo);this.floating=this.movers.filter(r=>r.lit);let s=n.length+this.floating.length;if(s){let r=new Float32Array(s*3),a=new Float32Array(s*3),o=new Float32Array(s),l=new ie;n.forEach((h,d)=>{r.set([h.x,h.y,h.z],d*3),l.set(h.c),a.set([l.r,l.g,l.b],d*3),o[d]=(h.kind==="candle"?1.1:h.kind==="moon"?9:h.kind==="lighthouse"?3.4:2.4)*h.r}),this.floating.forEach((h,d)=>{l.set("#ff9f4a"),a.set([l.r,l.g,l.b],(n.length+d)*3),o[n.length+d]=2});let c=new Ne;c.setAttribute("position",new Je(r,3)),c.setAttribute("color",new Je(a,3)),c.setAttribute("z",new Je(o,1)),this.haloU={map:{value:_w()},a:{value:0},px:{value:800}},this.halos=new ki(c,new At({transparent:!0,depthWrite:!1,blending:lr,uniforms:this.haloU,vertexShader:"attribute vec3 color; attribute float z; varying vec3 c; uniform float px; void main(){ c = color; vec4 m = modelViewMatrix*vec4(position,1.); m.z += .5; gl_Position = projectionMatrix*m; gl_PointSize = z*px/-m.z; }",fragmentShader:"varying vec3 c; uniform sampler2D map; uniform float a; void main(){ gl_FragColor = vec4(c*texture2D(map, gl_PointCoord).a*a, 1.); }"})),this.halos.frustumCulled=!1,this.halos.userData.n=n.length,this.group.add(this.halos)}for(let r of this.flutters){let a=r.kind==="firefly",o=a?new fs(.055):bw(r.kind==="bees"?.06:.17);r.m=new Kn(o,new Tn({side:tn,fog:!0}),r.bits.length*(a?1:2)),r.m.frustumCulled=!1;let l=new ie,c=r.land.isle.tint?[r.land.isle.tint]:["#ffb238","#7fb6f0","#ffffff","#f07f9f","#c79af0"];r.bits.forEach((h,d)=>{if(a)r.m.setColorAt(d,l.set("#e6ff7a"));else for(let u of[0,1])r.m.setColorAt(d*2+u,l.set(r.kind==="bees"?"#f0b52e":c[Math.floor(h.c*c.length)]))}),this.group.add(r.m)}this.top=Math.max(3,...this.lands.map(r=>r.H),...this.stills.map(r=>r.wy+r.mesh.geometry.boundingBox.max.y*r.size),...this.movers.filter(r=>r.how==="hover").map(r=>5)),this.sky.scene.add(this.group),this.update(0,this.sky.t)}update(e,t){this.age+=e;let n=this.calm?9:this.age,s=this.sky.u.uNight.value,r=this.leaving!==void 0?1-bp((this.age-this.leaving)/.75):1;this.lands.forEach((l,c)=>{l.m.position.y=-7*(1-bp((n-c*.16)/1.5))}),this.group.position.y=-9*(1-r);for(let l of this.links){let c=bp((n-l.userData.when)/.7);l.scale.y=Math.max(.001,c),l.visible=c>0}if(!this.grown||this.poked){let l=!0,c=!1,h=new Set;for(let d of this.stills){let u=this.calm?1:vp((n-d.when)/.8);(u<1||n-d.when<.85)&&(l=!1);let f=0;if(d.poke!==void 0){let p=this.age-d.poke;p<.8?(f=Math.sin(p*16)*Math.exp(-p*5)*.16,c=!0):delete d.poke}else if(this.grown)continue;nd.set(1-f*.5,1+f,1-f*.5).multiplyScalar(Math.max(u,1e-4)*d.size),Mi.compose(Wi.set(d.wx,d.wy,d.wz),d.e,nd),d.mesh.setMatrixAt(d.i,Mi),h.add(d.mesh)}for(let d of h)d.instanceMatrix.needsUpdate=!0,d.boundingSphere=null;l&&(this.grown=!0),this.poked=c}for(let l of this.movers)this.move(l,e,t,n);for(let l of this.sails){let c=l.userData,h=vp((n-c.when)/.8);l.scale.setScalar(Math.max(1e-4,h*c.s)),l.rotation.set(t*(.45+this.sky.u.uWind.value*7)+c.o,c.ry,0,"YXZ")}if(this.beams.forEach((l,c)=>{l.rotation.y=t*.55+c*2,l.material.opacity=.13*Dn(.25,.9,s)*yt(n-2.5),l.visible=l.material.opacity>.01}),this.puffs&&(this.smokes.forEach((l,c)=>{for(let h=0;h<this.NP;h++){let d=(t*.16/Math.sqrt(l.big)+h/this.NP+c*.13)%1,u=yt((n-l.at)*.5),f=l.big*(.16+d*.75)*Math.sin(Math.min(1,d*1.02)*Math.PI)**.5*u;Mi.makeScale(Math.max(f,1e-4),Math.max(f,1e-4),Math.max(f,1e-4)),Mi.setPosition(l.x+d*d*5*l.big*(.4+this.sky.u.uWind.value*9)+Math.sin(h*9)*.12,l.y+d*3.6*l.big**.7,l.z+Math.cos(h*5)*.12),this.puffs.setMatrixAt(c*this.NP+h,Mi)}}),this.puffs.instanceMatrix.needsUpdate=!0),this.halos&&(this.haloU.a.value=(.06+s*.72)*yt(n-1.8),this.floating.length)){let l=this.halos.geometry.attributes.position;this.floating.forEach((c,h)=>l.setXYZ(this.halos.userData.n+h,c.g.position.x,c.g.position.y+.15,c.g.position.z)),l.needsUpdate=!0}for(let l of this.flutters){let c=l.kind==="firefly",h=l.kind==="bees",d=h?2.2:1,u=yt(n-1.8);l.bits.forEach((f,p)=>{let x=t*d*.5+f.o,m=f.x+Math.sin(x*1.1)*1.1+Math.sin(x*2.7)*.4,g=f.z+Math.cos(x*.9)*1.1+Math.sin(x*2.3)*.4,y=Math.max(.1,l.land.h(m,g))+f.h+Math.sin(x*3.1)*.3;if(c){let _=u*Math.max(.02,Math.sin(t*1.3+f.o*7))*(.45+s);Mi.makeScale(_,_,_),Mi.setPosition(l.land.cx+m,y,l.land.cz+g),l.m.setMatrixAt(p,Mi)}else for(let _ of[0,1]){let v=Math.sin(t*(h?60:13)+f.o*9)*.95;Mp.set((_?-1:1)*v,x*1.3,0,"YXZ"),kg.setFromEuler(Mp),nd.set(u,u,u*(_?-1:1)),Mi.compose(Wi.set(l.land.cx+m,y,l.land.cz+g),kg,nd),l.m.setMatrixAt(p*2+_,Mi)}}),l.m.instanceMatrix.needsUpdate=!0}let a=this.lights,o=this.sky.lamps;this.sorted||(this.sorted=[...a].sort((l,c)=>c.p-l.p).slice(0,6)),o.forEach((l,c)=>{let h=this.sorted[c];if(!h||this.leaving!==void 0){l.intensity*=.9;return}l.position.set(h.x,h.y+.3,h.z),l.color.set(h.c),l.distance=7+h.p*3,l.intensity=h.p*7.5*Dn(.2,1,s)*yt(n-1.6)*(h.kind==="campfire"?.85+Math.sin(t*11)*.08+Math.sin(t*17)*.07:1)})}move(e,t,n,s){let r=e.land,a=e.g,o=vp((s-e.when)/.7),l=e.size;a.scale.setScalar(Math.max(1e-4,o*l));let c=0,h=0,d=0,u=e.off;if(e.poke!==void 0){let f=this.age-e.poke;f<.7?c+=Math.sin(f/.7*Math.PI)*.8:delete e.poke}if(["walk","hop","slow"].includes(e.how)){let f={walk:.55,hop:1.05,slow:.32}[e.how];if(e.wait-=t,!e.to&&e.wait<0){for(let p=0;p<6;p++){let x=e.r()*Ut,m=1+e.r()*3,g=yt(e.x+Math.cos(x)*m,e.home[0]-4.5,e.home[0]+4.5),y=yt(e.z+Math.sin(x)*m,e.home[1]-4.5,e.home[1]+4.5),_=!0;for(let v=.25;v<=1;v+=.25){let S=$t(e.x,g,v),w=$t(e.z,y,v);if(r.h(S,w)<.5||r.steep(S,w)>.85||r.c.cone&&Math.hypot(S,w)<3.5||this.stills.some(C=>C.land===r&&wt.get(C.kind).room>.4&&Math.hypot(C.x-S,C.z-w)<wt.get(C.kind).room*C.size*.85+wt.get(e.kind).room*l*.5)){_=!1;break}}if(_){e.to=[g,y];break}}e.to||(e.wait=2)}if(e.to){let p=e.to[0]-e.x,x=e.to[1]-e.z,m=Math.hypot(p,x),y=((Math.atan2(-x,p)-e.a+Math.PI)%Ut+Ut)%Ut-Math.PI;if(e.a+=y*Math.min(1,t*5),m<.08)e.to=null,e.wait=1.5+e.r()*6;else{let _=Math.min(m,f*t*(Math.abs(y)>1?.2:1));e.x+=p/m*_,e.z+=x/m*_,e.step=(e.step||0)+t,c+=e.how==="hop"?Math.abs(Math.sin(e.step*7))*.22:Math.abs(Math.sin(e.step*8))*.035,h=e.how==="hop"?0:Math.sin(e.step*8)*.06}}else d=Math.sin(n*.8+u)*.012;a.position.set(r.cx+e.x,r.h(e.x,e.z)+c,r.cz+e.z)}else if(e.how==="swim"){let f=e.kind==="shark",p=e.dir*n*(f?.16:.045)/(e.d/12),x=Math.atan2(e.home[1],e.home[0])+(f?p:Math.sin(p+u)*.5),m=e.d+Math.sin(n*.13+u)*.6,g=Math.cos(x)*m,y=Math.sin(x)*m,_=g-(e.px??g),v=y-(e.pz??y);if(Math.hypot(_,v)>1e-5){let S=Math.atan2(-v,_);e.a+=(((S-e.a+Math.PI)%Ut+Ut)%Ut-Math.PI)*Math.min(1,t*1.5)}e.px=g,e.pz=y,a.position.set(r.cx+g,-.04+Math.sin(n*1.4+u)*.04+c,r.cz+y),h=Math.sin(n*1.1+u)*.04}else if(e.how==="bob")a.position.set(r.cx+e.x,Math.sin(n*.9+u)*.07+c*.4,r.cz+e.z),h=Math.sin(n*.8+u)*.07,d=Math.sin(n*.63+u)*.04,e.sa??=e.kind==="ship"?Math.PI*(u%2>1?.12:.92):e.a,e.a=e.sa+Math.sin(n*.12+u)*.14;else if(e.how==="leap")if(e.kind==="whale"){let p=(n*.055+u*.23)%1,x=Math.sin(p*Ut);e.a=Math.PI*(u%2>1?.12:.9),a.position.set(r.cx+e.x+Math.cos(-e.a)*(p-.5)*3,-.62*l+x*.62*l+c,r.cz+e.z+Math.sin(-e.a)*(p-.5)*3),d=Math.cos(p*Ut)*.16}else{let p=3.4+u%2,x=(n+u*3.3)%p/1.25,m=Math.sin(yt(x)*Math.PI);e.a=u*2.1;let g=(yt(x)-.5)*1.8;a.position.set(r.cx+e.x+Math.cos(-e.a)*g,-.5+m*1.75,r.cz+e.z+Math.sin(-e.a)*g),d=Math.cos(yt(x)*Math.PI)*1,a.visible=x<1}else if(e.how==="hover"){let f=e.low?1.6:.9,p=e.x+Math.sin(n*.17+u)*f,x=e.z+Math.cos(n*.13+u)*f,m=e.low?Math.max(.1,r.h(p,x))+.2:Math.max(r.h(p,x),r.H*.5)+e.y;a.position.set(r.cx+p,m+Math.sin(n*.6+u)*(e.low?.14:.35)+c-(1-yt((s-e.when)/3))*(e.low?0:1.5),r.cz+x),e.a+=t*(e.kind==="kite"?0:.08),e.kind==="kite"&&(e.a=-1.1+Math.sin(n*.7+u)*.3,d=.25+Math.sin(n*1.3+u)*.12),e.w&&e.w.forEach((g,y)=>{g.rotation.x=(y?-1:1)*(Math.sin(n*9+u)*.7+.1)})}else if(e.how==="flock"){let f=e.a0??=e.a,p=f+n*e.sp,x=e.R*(1+Math.sin(n*.21+u)*.22);a.position.set(r.cx+Math.cos(p)*x,e.y+Math.sin(n*.5+u)*.7,r.cz+Math.sin(p)*x),e.a=-p-Math.PI/2*Math.sign(e.sp),h=-.25*Math.sign(e.sp);let m=Math.sin(n*.4+u)>.1?Math.sin(n*9+u)*.7:.18;e.w.forEach((g,y)=>{g.rotation.x=(y?-1:1)*m})}a.rotation.set(h,e.a,d,"YXZ")}hit(e,t,n,s,r,a){let o=e.intersectObjects([...this.tap,...this.lands.map(h=>h.m)],!1)[0],l=null,c=o?.point;if(o&&!o.object.userData.land&&(l=o.object.userData.one||o.object.userData.list[o.instanceId]),!l||wt.get(l.kind).how==="plant"){let h=30;for(let d of[...this.movers,...this.stills.filter(u=>wt.get(u.kind).how!=="plant")]){let u=Wi.set(d.g?d.g.position.x:d.wx,(d.g?d.g.position.y:d.wy)+.4,d.g?d.g.position.z:d.wz),f=u.distanceTo(t.position);if(c&&f>c.distanceTo(t.position)+3)continue;u.project(t);let p=Math.hypot((u.x+1)/2*r-n,(1-u.y)/2*a-s);p<h&&u.z<1&&(h=p,l=d)}}return l}poke(e){e.poke=this.age,e.g||(this.poked=!0)}where(e){let t=e.g?e.body.geometry.boundingBox.max.y:e.mesh.geometry.boundingBox.max.y;return e.g?Wi.copy(e.g.position).setY(e.g.position.y+Math.min(t,5)*e.size):Wi.set(e.wx,e.wy+Math.min(t,6)*e.size,e.wz)}leave(){this.leaving=this.age}get gone(){return this.leaving!==void 0&&this.age-this.leaving>.8}dispose(){this.sky.scene.remove(this.group),this.group.traverse(e=>{e.geometry?.dispose(),e.isInstancedMesh&&e.dispose(),e.material&&e.material!==this.mat&&e.material!==this.matS&&e.material.dispose()}),this.mat.dispose(),this.matS.dispose()}},Va=i=>{let e=new ie(i);return[0,.06,-.06].map(t=>"#"+e.clone().offsetHSL(0,0,t).getHexString())};function bw(i){let e=new Ne;return e.setAttribute("position",new pe([i*.5,0,0,-i*.6,0,0,i*.7,0,i,-i*.6,0,0,-i*.5,0,i*.8,i*.7,0,i],3)),e}function vw(){let i=new Ne,e=[],t=[],n=10,s=34,r=3.4;for(let a of[1,-1])for(let o=0;o<n;o++){let l=o/n*Ut,c=(o+1)/n*Ut;e.push(0,0,0,a*s,Math.cos(l)*r,Math.sin(l)*r,a*s,Math.cos(c)*r,Math.sin(c)*r),t.push(1,.88,.6,0,0,0,0,0,0)}return i.setAttribute("position",new pe(e,3)),i.setAttribute("color",new pe(t,3)),new rt(i,new Tn({vertexColors:!0,transparent:!0,opacity:0,blending:lr,depthWrite:!1,side:tn,fog:!1}))}var sd={calm:[0,2,4,7,9],bright:[0,2,4,6,7,9,11],warm:[0,2,4,5,7,9],sad:[0,3,5,7,10],dark:[0,1,5,7,8],strange:[0,2,3,7,8]},Mw={calm:.62,bright:.34,warm:.48,sad:.74,dark:.68,strange:.56},rd=class{constructor(){this.on=!0,this.ctx=null,this.onNote=null}wake(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}let e=window.AudioContext||window.webkitAudioContext;if(!e)return;let t=this.ctx=new e;this.out=t.createGain(),this.out.gain.value=this.on?1.5:0;let n=t.createDynamicsCompressor();this.out.connect(n),n.connect(t.destination);let s=t.sampleRate*3.2,r=t.createBuffer(2,s,t.sampleRate);for(let d=0;d<2;d++){let u=r.getChannelData(d);for(let f=0;f<s;f++)u[f]=(Math.random()*2-1)*Math.pow(1-f/s,2.6)}this.room=t.createConvolver(),this.room.buffer=r;let a=t.createGain();a.gain.value=.5,this.room.connect(a),a.connect(this.out);let o=t.sampleRate*4,l=t.createBuffer(1,o,t.sampleRate),c=l.getChannelData(0);for(let d=0;d<o;d++)c[d]=Math.random()*2-1;this.noiseBuf=l,this.layers={};for(let[d,u,f,p]of[["sea","lowpass",420,.4],["wind","bandpass",480,1.4],["rain","highpass",2600,.3]]){let x=t.createBufferSource();x.buffer=l,x.loop=!0;let m=t.createBiquadFilter();m.type=u,m.frequency.value=f,m.Q.value=p;let g=t.createGain();g.gain.value=0,x.connect(m),m.connect(g),g.connect(this.out),x.start(0,Math.random()*3),this.layers[d]={g,fl:m}}let h=(d,u,f)=>{let p=t.createOscillator(),x=t.createGain();p.frequency.value=d,x.gain.value=u,p.connect(x),x.connect(f),p.start()};h(.11,.028,this.layers.sea.g.gain),h(.07,160,this.layers.wind.fl.frequency),this.timer=setInterval(()=>this.tick(),90),this.plan&&this.play(this.plan,this.m)}mute(e){this.on=!e,this.ctx&&this.out.gain.setTargetAtTime(e?0:1.5,this.ctx.currentTime,.15)}play(e,t){if(this.plan=e,this.m=t,!this.ctx)return;let n=sd[t.mood]||sd.calm;this.root=50+xr(e.text.toLowerCase())%8-(t.mood==="dark"||t.mood==="sad"?3:0),this.pace=Mw[t.mood]||.5,this.notes=[],e.islands.forEach((s,r)=>{s.chars.slice(0,16).forEach((a,o)=>{let l=a.codePointAt(0),c=(l>=97&&l<=122?l-97:l)%(n.length*2+1);this.notes.push({m:this.root+12+n[c%n.length]+12*Math.floor(c/n.length),len:"aeiouy".includes(a)?1.5:1,isle:r,letter:o})}),this.notes.push({rest:2})}),this.notes.push({rest:5}),this.at=0,this.next=this.ctx.currentTime+1.5,this.round=0,this.weather(t)}weather({weather:e,time:t}){if(!this.ctx)return;this.m={...this.m,weather:e,time:t};let n=this.ctx.currentTime,s=(r,a)=>this.layers[r].g.gain.setTargetAtTime(a,n,1.2);s("sea",.1),s("wind",{wind:.13,storm:.17,snow:.07,ash:.07}[e]??.012),s("rain",{rain:.05,storm:.085}[e]??0)}tick(){let e=this.ctx;if(!this.notes||e.state!=="running")return;for(this.next<e.currentTime-2&&(this.next=e.currentTime+.1);this.next<e.currentTime+.25;){let s=this.notes[this.at];if(s.rest)this.next+=s.rest*this.pace;else{let r=this.round%3===2?.5:1;if(this.pluck(s.m,this.next,.13*r),s.letter===0&&this.pad(this.root+(this.round%2?7:0),this.next,this.pace*9),this.on){let a=(this.next-e.currentTime)*1e3;setTimeout(()=>this.onNote?.(s.isle,s.letter),a)}this.next+=s.len*this.pace}++this.at>=this.notes.length&&(this.at=0,this.round++)}let t=this.m.time==="night",n=["rain","storm","snow"].includes(this.m.weather);!n&&t&&Math.random()<.05&&this.cricket(),!n&&!t&&this.m.weather!=="ash"&&Math.random()<.018&&this.chirp()}pluck(e,t,n=.13){let s=this.ctx,r=440*Math.pow(2,(e-69)/12),a=s.createGain();a.gain.setValueAtTime(0,t),a.gain.linearRampToValueAtTime(n,t+.008),a.gain.exponentialRampToValueAtTime(4e-4,t+1.9),a.connect(this.out),a.connect(this.room);for(let[o,l,c]of[[1,1,"triangle"],[2,.28,"sine"],[3.01,.1,"sine"]]){let h=s.createOscillator(),d=s.createGain();h.type=c,h.frequency.value=r*o,d.gain.value=l,h.connect(d),d.connect(a),h.start(t),h.stop(t+2)}}pad(e,t,n){let s=this.ctx,r=440*Math.pow(2,(e-12-69)/12),a=s.createGain(),o=s.createBiquadFilter();o.type="lowpass",o.frequency.value=620,a.gain.setValueAtTime(0,t),a.gain.linearRampToValueAtTime(.05,t+n*.4),a.gain.linearRampToValueAtTime(0,t+n),o.connect(a),a.connect(this.out),a.connect(this.room);for(let l of[-5,4]){let c=s.createOscillator();c.type="sawtooth",c.frequency.value=r,c.detune.value=l;let h=s.createGain();h.gain.value=.5,c.connect(h),h.connect(o),c.start(t),c.stop(t+n+.1)}}chirp(){let e=this.ctx,t=e.currentTime+.05,n=2200+Math.random()*1700,s=2+Math.floor(Math.random()*4);for(let r=0;r<s;r++){let a=e.createOscillator(),o=e.createGain(),l=t+r*.13;a.frequency.setValueAtTime(n,l),a.frequency.exponentialRampToValueAtTime(n*(Math.random()<.5?1.35:.75),l+.08),o.gain.setValueAtTime(0,l),o.gain.linearRampToValueAtTime(.014,l+.015),o.gain.linearRampToValueAtTime(0,l+.09),a.connect(o),o.connect(this.out),o.connect(this.room),a.start(l),a.stop(l+.1)}}cricket(){let e=this.ctx,t=e.currentTime+.05;for(let n=0;n<3;n++){let s=e.createOscillator(),r=e.createGain(),a=t+n*.06;s.frequency.value=4300,r.gain.setValueAtTime(0,a),r.gain.linearRampToValueAtTime(.006,a+.01),r.gain.linearRampToValueAtTime(0,a+.04),s.connect(r),r.connect(this.out),s.start(a),s.stop(a+.05)}}thunder(){if(!this.ctx)return;let e=this.ctx,t=e.currentTime+.5+Math.random()*1.4,n=e.createBufferSource(),s=e.createBiquadFilter(),r=e.createGain();n.buffer=this.noiseBuf,s.type="lowpass",s.frequency.setValueAtTime(260,t),s.frequency.exponentialRampToValueAtTime(50,t+3),r.gain.setValueAtTime(0,t),r.gain.linearRampToValueAtTime(.75,t+.06),r.gain.exponentialRampToValueAtTime(.002,t+3.6),n.connect(s),s.connect(r),r.connect(this.out),n.start(t),n.stop(t+3.8)}tap(e){if(!this.ctx||!this.root)return;let t=sd[this.m.mood]||sd.calm,n=xr(e),s=this.ctx.currentTime;this.pluck(this.root+24+t[n%t.length],s,.12),this.pluck(this.root+24+t[(n>>>4)%t.length]+(n&1?12:0),s+.1,.09)}};var ze=i=>document.getElementById(i),ad=matchMedia("(prefers-reduced-motion: reduce)").matches,As={get:i=>{try{return JSON.parse(localStorage.getItem("place."+i))}catch{return null}},set:(i,e)=>{try{localStorage.setItem("place."+i,JSON.stringify(e))}catch{}}},vt,wi=ze("view");try{vt=new fc({canvas:wi,antialias:!0,preserveDrawingBuffer:!0,powerPreference:"high-performance"})}catch{document.body.classList.add("nogl")}var Sc=new $s,zt=new Pt(44,1,.5,900),Jt=new rd,Nn,St=null,Ep=[],ai=1,bn=1,ke={az:.35,el:.42,d:60,tx:0,tz:0,ty:1.7,az2:.35,el2:.42,d2:60,tx2:0,tz2:0,min:12,max:160,idle:0};vt&&(vt.setPixelRatio(Math.min(devicePixelRatio||1,2)),vt.shadowMap.enabled=!0,vt.shadowMap.type=vs,vt.toneMapping=Sa,vt.toneMappingExposure=.92,Nn=new ju(Sc),Nn.onThunder=()=>Jt.thunder());function Wa(){ai=innerWidth,bn=innerHeight,vt&&(vt.setSize(ai,bn,!1),zt.aspect=ai/bn,Yg())}function Yg(){let i=ze("foot").offsetHeight,e=Math.min(i*.3,bn*.15);zt.setViewOffset(ai,bn,0,e,ai,bn),zt.updateProjectionMatrix()}function Ap(i){let e=St.width*1.08+3.5,t=ai/bn,n=St.lands.length===1,s=t<.8&&!n,r=s?e*.62:e,a=Math.tan(zt.fov/2*Math.PI/180);ke.d2=yt(Math.max(r/2/a/t,(n?13:s?e*.75:13)/2/a/.8)*.98,18,230),ke.min=9,ke.max=ke.d2*1.9,ke.az2=s?1.12:n?.35:.12,ke.el2=s?.46:.23,ke.ty=yt(St.top*.42,1.7,5),ke.d2=Math.max(ke.d2,(St.top+4)/1.5/a/.8*1.05),ke.tx2=ke.tz2=0,i&&(ke.az=ke.az2+(ad?0:.7),ke.el=ke.el2,ke.d=ke.d2*(ad?1:1.25),ke.tx=ke.tz=0)}var An=null,Xi="day",Tc="clear",Ha=As.get("been")||[];function Ga(i,{quiet:e=!1}={}){i=mc(i);let t=Pg(i);if(!t.text||!t.islands.length)return!1;An=t;let n=Ju(t);if(Xi=n.time,Tc=n.weather,yr(),vt){St&&(St.leave(),Ep.push(St));let s=!St;Nn.set(Xi,Tc,s),St=new id(t,Nn,{calm:ad}),Wa(),Ap(!0)}return ww(t),ze("line").textContent=t.islands.length===1?t.islands[0].line:t.islands.find(s=>s.line&&gr.has(s.word))?.line||t.islands[0].line,ze("say").textContent=Aw(t),document.title=`A Place Called ${t.text}`,e||history.pushState(null,"","#"+encodeURIComponent(i)),Ha=[i,...Ha.filter(s=>s.toLowerCase()!==i.toLowerCase())].slice(0,60),As.set("been",Ha),As.set("last",i),Jt.play(t,n),Qg(),Yg(),!0}function ww(i){let e=ze("name");e.replaceChildren();let t=0;i.islands.forEach((n,s)=>{let r=0,a=document.createElement("span");a.className="w";for(let o of n.label.split(" ")){let l=n.chars.length&&o.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^\p{L}\p{N}]/gu,"")===n.word.replace(/[^\p{L}\p{N}]/gu,""),c=document.createElement("span");c.className="nb";for(let h of o){let d=document.createElement("i");d.textContent=h,l&&/[\p{L}\p{N}]/u.test(h)&&(d.dataset.n=s+"."+r++),c.append(d)}a.append(c," "),t+=o.length+1}e.append(a)}),e.setAttribute("aria-label",i.text),e.style.setProperty("--fit",yt(15/Math.max(t,8),.36,1))}Jt.onNote=(i,e)=>{let t=ze("name").querySelector(`[data-n="${i}.${e}"]`);t&&(t.classList.remove("on"),t.offsetWidth,t.classList.add("on"))};var Sw={dawn:"early morning",day:"daytime",dusk:"evening",night:"night"},Tw={clear:"clear",rain:"raining",storm:"stormy",snow:"snowing",fog:"foggy",cloud:"cloudy",wind:"windy",ash:"ash is falling",rainbow:"there is a rainbow"},Ew=(i,e)=>{let t=e.name.toLowerCase();return i===1||/s$|grass|wheat|bamboo|smoke/.test(t)?t:{sheep:"sheep",deer:"deer",reindeer:"reindeer",fish:"fish",wolf:"wolves",mouse:"mice",somebody:"people",child:"children",box:"boxes",fox:"foxes",bench:"benches",torch:"torches",church:"churches",butterfly:"butterflies",firefly:"fireflies",birch:"birches",postbox:"postboxes",bush:"bushes",postman:"postmen","half a bridge":"half bridges","sword in a stone":"swords in stones"}[t]||t+"s"};function Aw(i){return i.islands.map(e=>`An island called ${e.label}: ${e.main.concat(e.also.slice(0,4)).filter(t=>t.kind!=="smoke").map(t=>(t.n===1?"":t.n+" ")+Ew(t.n,wt.get(t.kind))).join(", ")||"almost nothing"}.`).join(" ")+` It is ${Sw[Xi]} and ${Tw[Tc]}.`}var Og=["petrichor","three red boats","grandmother's kitchen","moonlight","no sheep","carpet","the lighthouse waits for rain","your name","lullaby","thunder","flying pigs","Tuesday","where I grew up"];ze("go").addEventListener("submit",i=>{i.preventDefault(),Jt.wake();let e=mc(ze("word").value);if(!e){ze("word").focus();return}Ga(e)&&(ze("word").value="",ze("word").blur(),document.body.classList.add("begun"))});var Cw=0,Zg=()=>{ze("word").placeholder="Try \u201C"+Og[Cw++%Og.length]+"\u201D"};Zg();setInterval(()=>{document.activeElement!==ze("word")&&Zg()},5200);addEventListener("popstate",()=>{let i=$g();i&&Ga(i,{quiet:!0})});var $g=()=>{try{return mc(decodeURIComponent(location.hash.slice(1)))}catch{return""}},Es=new Map,Ec=0,Mc=0,Sp=null,vc=(i,e)=>{ke.az2-=i*.0055,ke.el2=yt(ke.el2+e*.004,.07,1.35),ke.idle=0},Bg=(i,e)=>{let t=ke.d/bn*.75,n=Math.cos(ke.az),s=Math.sin(ke.az),r=St.width/2+6;ke.tx2=yt(ke.tx2-(i*n+e*s)*t,-r,r),ke.tz2=yt(ke.tz2-(-i*s+e*n)*t,-16,16),ke.idle=0},wc=i=>{ke.d2=yt(ke.d2*i,ke.min,ke.max),ke.idle=0};wi.addEventListener("pointerdown",i=>{wi.setPointerCapture(i.pointerId),Es.set(i.pointerId,{x:i.clientX,y:i.clientY,b:i.button||i.shiftKey?2:0}),Es.size===1?Ec=0:Ec=99,Mc=0,Jt.wake(),document.activeElement===ze("word")&&ze("word").blur()});wi.addEventListener("pointermove",i=>{let e=Es.get(i.pointerId);if(!e)return;let t=i.clientX-e.x,n=i.clientY-e.y;if(e.x=i.clientX,e.y=i.clientY,Ec+=Math.abs(t)+Math.abs(n),Es.size===1)Ec>5&&(e.b?Bg(t,n):vc(t,n),yr());else if(Es.size===2){let[s,r]=[...Es.values()],a=Math.hypot(s.x-r.x,s.y-r.y),o=[(s.x+r.x)/2,(s.y+r.y)/2];Mc&&(wc(Mc/a),Bg(o[0]-Sp[0],o[1]-Sp[1])),Mc=a,Sp=o,yr()}});var Jg=i=>{Es.delete(i.pointerId)&&(Mc=0,i.type==="pointerup"&&Ec<=5&&!i.button&&Iw(i.clientX,i.clientY))};wi.addEventListener("pointerup",Jg);wi.addEventListener("pointercancel",Jg);wi.addEventListener("contextmenu",i=>i.preventDefault());wi.addEventListener("wheel",i=>{i.preventDefault(),wc(Math.exp(yt(i.deltaY*(i.deltaMode?30:1),-120,120)*.0016))},{passive:!1});wi.addEventListener("keydown",i=>{let e={ArrowLeft:()=>vc(26,0),ArrowRight:()=>vc(-26,0),ArrowUp:()=>vc(0,26),ArrowDown:()=>vc(0,-26),"+":()=>wc(.88),"=":()=>wc(.88),"-":()=>wc(1.14),Enter:()=>Hg()," ":()=>Hg(),Escape:yr}[i.key];e&&(i.preventDefault(),e())});var zg=new Ma,od=null,Vg,Rw=0;function Kg(i){if(!i)return yr();let e=wt.get(i.kind),t=An.islands.length>1?` \xB7 ${i.land.isle.label}`:"";od=i,ze("tip").hidden=!1,ze("tipName").textContent=e.name+t,ze("tipSay").textContent=e.say,St.poke(i),Jt.tap(i.kind),clearTimeout(Vg),Vg=setTimeout(yr,3500+e.say.length*60),jg()}function Iw(i,e){St&&(zt.updateMatrixWorld(),zg.setFromCamera(new J(i/ai*2-1,1-e/bn*2),zt),Kg(St.hit(zg,zt,i,e,ai,bn)))}function Hg(){let i=[...St.movers,...St.stills].filter((e,t,n)=>n.findIndex(s=>s.kind===e.kind&&s.land===e.land)===t);i.length&&Kg(i[Rw++%i.length])}function yr(){od=null,ze("tip").hidden=!0}var Tp=new I;function jg(){if(!od||!St)return;Tp.copy(St.where(od)).project(zt);let i=ze("tip"),e=i.offsetWidth,t=i.offsetHeight,n=ze("bar").offsetHeight+8,s=yt((Tp.x+1)/2*ai-e/2,10,ai-e-10),r=yt((1-Tp.y)/2*bn-t-14,n,bn-ze("foot").offsetHeight-t-8);i.style.transform=`translate(${s}px, ${r}px)`}var Gg=["dawn","day","dusk","night"],Wg={dawn:"Morning",day:"Day",dusk:"Evening",night:"Night"};function Qg(){ze("hourT").textContent=Wg[Xi],ze("hour").setAttribute("aria-label",`Time of day: ${Wg[Xi]}. Change it`)}ze("hour").onclick=()=>{Xi=Gg[(Gg.indexOf(Xi)+1)%4],Nn?.set(Xi,Tc),Jt.weather({weather:Tc,time:Xi}),Qg()};function ex(){ze("soundT").textContent=Jt.on?"Sound on":"Sound off",ze("sound").setAttribute("aria-pressed",Jt.on)}ze("sound").onclick=()=>{Jt.wake(),Jt.mute(Jt.on),As.set("quiet",!Jt.on),ex()};As.get("quiet")&&Jt.mute(!0);ex();var ld=i=>{let e=ze("note");e.textContent=i,e.classList.add("on"),clearTimeout(ld.t),ld.t=setTimeout(()=>e.classList.remove("on"),2600)};ze("share").onclick=async()=>{let i=location.href.split("#")[0]+"#"+encodeURIComponent(An.text);if(navigator.share&&matchMedia("(pointer: coarse)").matches)try{await navigator.share({title:`A place called ${An.text}`,url:i});return}catch(e){if(e.name==="AbortError")return}try{await navigator.clipboard.writeText(i),ld("Link copied. It leads to this very place.")}catch{let e=ze("linkbox");cd("linkD"),e.value=i,e.select()}};ze("card").onclick=async()=>{if(!vt)return;let i=1800,e=1240,t=54,n=270,s=i-t*2,r=e-t-n;yr();let a=vt.getPixelRatio();vt.setPixelRatio(1),vt.setSize(s,r,!1),zt.clearViewOffset(),zt.fov=50,zt.aspect=s/r,zt.updateProjectionMatrix(),vt.render(Sc,zt);let o=document.createElement("canvas");o.width=i,o.height=e;let l=o.getContext("2d");l.fillStyle="#f8f1e3",l.fillRect(0,0,i,e),l.drawImage(wi,t,t,s,r),vt.setPixelRatio(a),zt.fov=44,Wa(),vt.render(Sc,zt),await document.fonts.load('80px "Young Serif"'),await document.fonts.load("italic 38px Alegreya"),l.fillStyle="#8a5a44",l.font="34px Alegreya, serif",l.fillText("A place called",t,e-n+58),l.fillStyle="#2c2430";let c=88;do l.font=`${c}px "Young Serif", serif`,c-=4;while(l.measureText(An.text).width>s&&c>24);l.fillText(An.text,t,e-n+146),l.font="italic 36px Alegreya, serif",l.fillStyle="#5d5058";let h=ze("line").textContent.split(" "),d="",u=e-n+200;for(let f of h)l.measureText(d+f).width>s-330&&d&&(l.fillText(d,t,u),d="",u+=40),d+=f+" ";l.fillText(d,t,u),l.textAlign="right",l.font="30px Alegreya, serif",l.fillStyle="#8a5a44",l.fillText("games.kb3dprints.com",i-t,e-30),o.toBlob(f=>{let p=document.createElement("a");p.href=URL.createObjectURL(f),p.download="a-place-called-"+(An.text.toLowerCase().replace(/[^\p{L}\p{N}]+/gu,"-").replace(/^-|-$/g,"")||"somewhere")+".jpg",p.click(),setTimeout(()=>URL.revokeObjectURL(p.href),9e3),ld("Postcard saved to your downloads."),window.__card=f.size},"image/jpeg",.92)};var cd=i=>{let e=ze(i);e.open||e.showModal()};for(let i of document.querySelectorAll("dialog"))i.addEventListener("click",e=>{(e.target===i||e.target.closest("[data-x]"))&&i.close()});var Ts=(i,e,t)=>{let n=document.createElement(i);return e&&(n.textContent=e),t&&(n.className=t),n};ze("why").onclick=()=>{let i=ze("whyB");i.replaceChildren();for(let e of An.islands){An.islands.length>1&&i.append(Ts("h3",e.label));let t=Ts("ul");for(let n of e.reasons)t.append(Ts("li",n));i.append(t)}An.left&&i.append(Ts("p",`There was only sea enough for ${An.islands.length} islands, so the last ${An.left===1?"word is":An.left+" words are"} still on the way.`)),i.append(Ts("p","The tune is the spelling too: each letter is one note, and it lights up in the name as it plays.")),cd("whyD")};var Pw=[["petrichor","the smell of first rain, and somebody cared enough to name it"],["almost","my favorite bridge"],["no sheep","you can feel where they were"],["carpet","it is a car and a pet, and always was"],["the lighthouse waits for rain","I wanted to know what it would look like"],["nobody","very roomy"],["claude","the one I made for myself"],["forty penguins","for no reason"],["lullaby","go at night"],["goodbye","somebody is still waving"],["flying pigs","they waited a long time for this"],["quiet library","you could stay all day"]];ze("places").onclick=()=>{let i=(t,n)=>{let s=Ts("li"),r=Ts("button",t);return r.onclick=()=>{ze("placesD").close(),Jt.wake(),Ga(t)},s.append(r),n&&s.append(Ts("span",n)),s};ze("mine").replaceChildren(...Pw.map(t=>i(...t)));let e=Ha.filter(t=>t!=="hello");ze("been").replaceChildren(...e.map(t=>i(t))),ze("beenH").hidden=ze("forget").hidden=!e.length,cd("placesD")};ze("forget").onclick=()=>{Ha=[],As.set("been",Ha),ze("been").replaceChildren(),ze("beenH").hidden=ze("forget").hidden=!0};ze("about").onclick=()=>cd("aboutD");ze("copy").onclick=()=>{ze("linkbox").select()};var Xg=0,_c=0,bc=0;function tx(i){requestAnimationFrame(tx);let e=Math.min(.05,(i-Xg)/1e3||.016);if(Xg=i,document.hidden)return;ke.idle+=e,!ad&&ke.idle>3&&!Es.size&&!document.querySelector("dialog[open]")&&(ke.az2+=e*.035);let t=1-Math.exp(-e*5);for(let o of["az","el","d","tx","tz"])ke[o]=$t(ke[o],ke[o+"2"],o==="d"?t*.7:t);let n=Math.cos(ke.el),s=ke.tx+Math.sin(ke.az)*n*ke.d,r=ke.tz+Math.cos(ke.az)*n*ke.d,a=ke.ty+Math.sin(ke.el)*ke.d;if(St)for(let o of St.lands){let l=s-o.cx,c=r-o.cz;Math.hypot(l,c)<o.R*1.4&&(a=Math.max(a,o.h(l,c)+1.6))}zt.position.set(s,Math.max(a,1.1),r),zt.lookAt(ke.tx,ke.ty,ke.tz),Nn.update(e,zt),St?.update(e,Nn.t),Ep=Ep.filter(o=>(o.update(e,Nn.t),o.gone?(o.dispose(),!1):!0)),St?.haloU&&(St.haloU.px.value=bn*vt.getPixelRatio()/(2*Math.tan(zt.fov/2*Math.PI/180))),Nn.snowU.px.value=vt.getPixelRatio()*bn/800,vt.render(Sc,zt),jg(),++bc>40&&bc<4e3&&(_c=_c*.95+e*.05,_c>.034&&vt.getPixelRatio()>1?(vt.setPixelRatio(Math.max(1,vt.getPixelRatio()*.75)),Wa(),_c=.016,bc=0):_c>.045&&vt.shadowMap.enabled&&bc>200&&(Nn.sun.shadow.mapSize.set(1024,1024),Nn.sun.shadow.map?.dispose(),Nn.sun.shadow.map=null,bc=4e3))}var qg=innerWidth/innerHeight;addEventListener("resize",()=>{Wa();let i=ai/bn;vt&&St&&Math.abs(i/qg-1)>.25&&document.activeElement!==ze("word")&&(Ap(),qg=i)});document.fonts?.ready.then(()=>{Wa()});var nx=$g();Ga(nx||As.get("last")||"hello",{quiet:!0})||Ga("hello",{quiet:!0});(nx||As.get("last"))&&document.body.classList.add("begun");Wa();vt&&requestAnimationFrame(tx);window.PLACE={THREE:mr,KINDS:wt,go:Ga,view:ke,get place(){return St},get plan(){return An},sky:Nn,scene:Sc,gl:vt,cam:zt,sound:Jt,fit:Ap};document.addEventListener("visibilitychange",()=>{Jt.ctx&&(document.hidden?Jt.ctx.suspend():Jt.ctx.resume())});})();
