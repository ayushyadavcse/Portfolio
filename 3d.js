/**
 * 3D Enhancements (Three.js) - previous theme
 */
function hasThree() { return typeof window.THREE !== "undefined"; }

function initScrollProgress() {
  const bar = document.getElementById("scrollProgress");
  if (!bar) return;
  const update = () => {
    const h = document.documentElement;
    const max = h.scrollHeight - h.clientHeight;
    const p = max > 0 ? (h.scrollTop / max) * 100 : 0;
    bar.style.width = p + "%";
  };
  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
  update();
}

function initHero3D() {
  if (!hasThree()) return;
  const canvas = document.getElementById("hero3d");
  if (!canvas) return;

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setClearColor(0x000000, 0);
  renderer.outputEncoding = THREE.sRGBEncoding;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
  camera.position.set(0, 1.1, 7.2);
  camera.lookAt(0, 0.7, 0);

  const world = new THREE.Group();
  scene.add(world);

  // Lights (more realistic)
  scene.add(new THREE.AmbientLight(0xffffff, 0.72));
  const key = new THREE.DirectionalLight(0xffffff, 1.05);
  key.position.set(4, 6, 5); scene.add(key);
  const fill = new THREE.DirectionalLight(0x8fd7ff, 0.35);
  fill.position.set(-5, 2, 4); scene.add(fill);
  const accentLight = new THREE.PointLight(0x6ee7ff, 1.8, 25);
  accentLight.position.set(2, 2, 4); scene.add(accentLight);
  const rim = new THREE.PointLight(0xa78bfa, 1.1, 20);
  rim.position.set(-3, 3, -2); scene.add(rim);
  const screenLight = new THREE.PointLight(0x7ad0ff, 1.4, 10);
  screenLight.position.set(0.3, 1.2, 1.2); scene.add(screenLight);

  const skin = new THREE.MeshStandardMaterial({ color: 0xf2c4a0, roughness: 0.42, metalness: 0.05 });
  const hoodieMat = new THREE.MeshStandardMaterial({ color: 0x2f343b, roughness: 0.58, metalness: 0.1 });
  const hoodieDark = new THREE.MeshStandardMaterial({ color: 0x1f2328, roughness: 0.7, metalness: 0.1 });
  const pantsMat = new THREE.MeshStandardMaterial({ color: 0x1b1f24, roughness: 0.82, metalness: 0.05 });
  const hairMat = new THREE.MeshStandardMaterial({ color: 0x1a1411, roughness: 0.9, metalness: 0.05 });
  const accentMat = new THREE.MeshStandardMaterial({ color: 0x6ee7ff, roughness: 0.22, metalness: 0.35, emissive: 0x1a6a7a, emissiveIntensity: 0.22 });
  const whiteMat = new THREE.MeshStandardMaterial({ color: 0xf5f1ea, roughness: 0.4, metalness: 0.1 });
  const blackMat = new THREE.MeshStandardMaterial({ color: 0x1a1a1a, roughness: 0.5, metalness: 0.1 });
  const deskMat = new THREE.MeshStandardMaterial({ color: 0x2a2a2f, roughness: 0.55, metalness: 0.2 });
  const deskTopMat = new THREE.MeshStandardMaterial({ color: 0x3a3a40, roughness: 0.32, metalness: 0.28 });
  const monitorMat = new THREE.MeshStandardMaterial({ color: 0x1a1d21, roughness: 0.35, metalness: 0.3 });
  const screenMat = new THREE.MeshStandardMaterial({ color: 0x0f1a24, roughness: 0.2, metalness: 0.1, emissive: 0x6ee7ff, emissiveIntensity: 0.28 });
  const chairMat = new THREE.MeshStandardMaterial({ color: 0x23262b, roughness: 0.6, metalness: 0.15 });

  const character = new THREE.Group();
  world.add(character);

  // Chair
  const chairSeat = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.14, 1.2), chairMat);
  chairSeat.position.set(0, -0.45, -0.15); character.add(chairSeat);
  const chairBack = new THREE.Mesh(new THREE.BoxGeometry(1.2, 1.4, 0.14), chairMat);
  chairBack.position.set(0, 0.35, -0.72); chairBack.rotation.x = -0.08; character.add(chairBack);
  const chairLegGeo = new THREE.CylinderGeometry(0.06, 0.06, 0.55, 12);
  [[-0.5,-0.8,-0.6],[0.5,-0.8,-0.6],[-0.5,-0.8,0.35],[0.5,-0.8,0.35]].forEach((p)=>{ const leg=new THREE.Mesh(chairLegGeo,hoodieDark); leg.position.set(p[0],p[1],p[2]); character.add(leg); });

  // Torso
  const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.58, 0.9, 24), hoodieMat);
  torso.position.set(0, 0.2, 0); character.add(torso);
  const logoL = new THREE.Mesh(new THREE.BoxGeometry(0.05,0.22,0.02), accentMat); logoL.position.set(-0.07,0.18,0.5); logoL.rotation.z=0.35; character.add(logoL);
  const logoR = new THREE.Mesh(new THREE.BoxGeometry(0.05,0.22,0.02), accentMat); logoR.position.set(0.07,0.18,0.5); logoR.rotation.z=-0.35; character.add(logoR);
  const collar = new THREE.Mesh(new THREE.TorusGeometry(0.28,0.06,12,24,Math.PI), hoodieDark);
  collar.position.set(0,0.62,0.14); collar.rotation.x=Math.PI/2; collar.rotation.z=Math.PI; character.add(collar);

  // Legs
  const legGeo = new THREE.CapsuleGeometry(0.16,0.7,8,16);
  const legL = new THREE.Mesh(legGeo,pantsMat); legL.position.set(-0.25,-0.35,0.55); legL.rotation.x=Math.PI/2.2; character.add(legL);
  const legR = new THREE.Mesh(legGeo,pantsMat); legR.position.set(0.25,-0.35,0.55); legR.rotation.x=Math.PI/2.2; character.add(legR);
  const shoeGeo = new THREE.BoxGeometry(0.24,0.14,0.42);
  const shoeL = new THREE.Mesh(shoeGeo,hoodieDark); shoeL.position.set(-0.25,-0.72,0.95); character.add(shoeL);
  const shoeR = new THREE.Mesh(shoeGeo,hoodieDark); shoeR.position.set(0.25,-0.72,0.95); character.add(shoeR);

  // Arms (typing)
  const armGeo = new THREE.CapsuleGeometry(0.11,0.55,8,16);
  const armL = new THREE.Mesh(armGeo,hoodieMat); armL.position.set(-0.55,0.25,0.35); armL.rotation.set(0.9,0.2,0.6); character.add(armL);
  const armR = new THREE.Mesh(armGeo,hoodieMat); armR.position.set(0.55,0.25,0.35); armR.rotation.set(0.9,-0.2,-0.6); character.add(armR);
  const handGeo = new THREE.SphereGeometry(0.13,16,16);
  const handL = new THREE.Mesh(handGeo,skin); handL.position.set(-0.38,-0.02,0.95); character.add(handL);
  const handR = new THREE.Mesh(handGeo,skin); handR.position.set(0.38,-0.02,0.95); character.add(handR);

  // Neck + head
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.16,0.2,0.18,20), skin); neck.position.set(0,0.72,0.05); character.add(neck);
  const head = new THREE.Group(); head.position.set(0,1.1,0.05); character.add(head);
  const headMesh = new THREE.Mesh(new THREE.SphereGeometry(0.48,32,32), skin); headMesh.scale.set(0.95,1,0.92); head.add(headMesh);
  const hair = new THREE.Mesh(new THREE.SphereGeometry(0.5,32,32,0,Math.PI*2,0,Math.PI/1.85), hairMat); hair.scale.set(0.96,1,0.94); hair.position.y=0.03; hair.rotation.x=-0.15; head.add(hair);
  const fringe = new THREE.Mesh(new THREE.SphereGeometry(0.45,24,24,0,Math.PI*2,0,Math.PI/2.4), hairMat); fringe.position.set(0,0.14,0.15); fringe.scale.set(1,0.55,0.7); fringe.rotation.x=0.55; head.add(fringe);
  const earGeo = new THREE.SphereGeometry(0.08,16,16);
  const earL=new THREE.Mesh(earGeo,skin); earL.position.set(-0.45,-0.02,0.02); head.add(earL);
  const earR=new THREE.Mesh(earGeo,skin); earR.position.set(0.45,-0.02,0.02); head.add(earR);

  // Eyes
  const eyeWGeo = new THREE.SphereGeometry(0.065,16,16);
  const eyeLW = new THREE.Mesh(eyeWGeo,whiteMat); eyeLW.position.set(-0.14,0.02,0.42); head.add(eyeLW);
  const eyeRW = new THREE.Mesh(eyeWGeo,whiteMat); eyeRW.position.set(0.14,0.02,0.42); head.add(eyeRW);
  const pupilGeo = new THREE.SphereGeometry(0.035,16,16);
  const pupilL = new THREE.Mesh(pupilGeo,blackMat); pupilL.position.set(-0.14,0.02,0.47); head.add(pupilL);
  const pupilR = new THREE.Mesh(pupilGeo,blackMat); pupilR.position.set(0.14,0.02,0.47); head.add(pupilR);
  // Glasses
  const ringGeo = new THREE.TorusGeometry(0.1,0.015,12,24);
  const gL=new THREE.Mesh(ringGeo,accentMat); gL.position.set(-0.14,0.02,0.45); head.add(gL);
  const gR=new THREE.Mesh(ringGeo,accentMat); gR.position.set(0.14,0.02,0.45); head.add(gR);
  const bridge=new THREE.Mesh(new THREE.BoxGeometry(0.09,0.015,0.015),accentMat); bridge.position.set(0,0.03,0.45); head.add(bridge);
  const smile=new THREE.Mesh(new THREE.TorusGeometry(0.09,0.015,10,24,Math.PI), new THREE.MeshStandardMaterial({color:0xb06a5a,roughness:0.6}));
  smile.position.set(0,-0.14,0.42); smile.rotation.z=Math.PI; head.add(smile);
  // Headphones
  const band=new THREE.Mesh(new THREE.TorusGeometry(0.48,0.04,12,32,Math.PI), hoodieDark); band.position.set(0,0.08,-0.02); band.rotation.z=Math.PI; head.add(band);
  const cupGeo=new THREE.CylinderGeometry(0.11,0.11,0.09,16);
  const cupL=new THREE.Mesh(cupGeo,accentMat); cupL.rotation.z=Math.PI/2; cupL.position.set(-0.5,0,0); head.add(cupL);
  const cupR=new THREE.Mesh(cupGeo,accentMat); cupR.rotation.z=Math.PI/2; cupR.position.set(0.5,0,0); head.add(cupR);

  // Desk setup
  const deskTop=new THREE.Mesh(new THREE.BoxGeometry(3.6,0.12,1.6), deskTopMat); deskTop.position.set(0,-0.15,1.3); character.add(deskTop);
  const deskFront=new THREE.Mesh(new THREE.BoxGeometry(3.4,0.8,0.08), deskMat); deskFront.position.set(0,-0.58,0.6); character.add(deskFront);
  [[-1.6,-0.75,1.9],[1.6,-0.75,1.9],[-1.6,-0.75,0.7],[1.6,-0.75,0.7]].forEach((p)=>{ const dl=new THREE.Mesh(new THREE.BoxGeometry(0.1,1.1,0.1), hoodieDark); dl.position.set(p[0],p[1],p[2]); character.add(dl); });
  const monitorStand=new THREE.Mesh(new THREE.BoxGeometry(0.18,0.45,0.12), monitorMat); monitorStand.position.set(0,0.15,1.05); character.add(monitorStand);
  const monitorBase=new THREE.Mesh(new THREE.BoxGeometry(0.6,0.05,0.35), monitorMat); monitorBase.position.set(0,-0.06,1.1); character.add(monitorBase);
  const monitorFrame=new THREE.Mesh(new THREE.BoxGeometry(1.9,1.15,0.1), monitorMat); monitorFrame.position.set(0,0.9,1.0); character.add(monitorFrame);
  const monitorScreen=new THREE.Mesh(new THREE.PlaneGeometry(1.72,0.96), screenMat); monitorScreen.position.set(0,0.9,1.06); character.add(monitorScreen);
  const codeColors=[0x6ee7ff,0x7ad0ff,0xffb87a,0x6ee7ff,0x9aa0a8,0xa78bfa];
  for(let i=0;i<6;i++){ const w=0.25+Math.random()*0.7; const line=new THREE.Mesh(new THREE.PlaneGeometry(w,0.04), new THREE.MeshBasicMaterial({color:codeColors[i],transparent:true,opacity:0.9})); line.position.set(-0.7+w/2+(i%2)*0.1,1.2-i*0.12,1.07); character.add(line); }
  const keyboard=new THREE.Mesh(new THREE.BoxGeometry(0.9,0.04,0.32), hoodieDark); keyboard.position.set(0,-0.07,1.45); character.add(keyboard);
  const mouseDev=new THREE.Mesh(new THREE.BoxGeometry(0.12,0.05,0.18), hoodieDark); mouseDev.position.set(0.75,-0.06,1.45); character.add(mouseDev);
  const mug=new THREE.Mesh(new THREE.CylinderGeometry(0.09,0.08,0.18,16), whiteMat); mug.position.set(-1.1,0.0,1.35); character.add(mug);
  const mugHandle=new THREE.Mesh(new THREE.TorusGeometry(0.05,0.015,10,16,Math.PI), whiteMat); mugHandle.position.set(-1.2,0.0,1.35); mugHandle.rotation.y=Math.PI/2; character.add(mugHandle);

  // Floating elements around (depth/4D feel)
  const floaters=[];
  function addFloater(mesh,x,y,z,rx,ry,amp,speed){ mesh.position.set(x,y,z); world.add(mesh); floaters.push({mesh,baseY:y,baseX:x,rx,ry,amp,speed,phase:Math.random()*Math.PI*2}); }
  addFloater(new THREE.Mesh(new THREE.TorusKnotGeometry(0.28,0.09,100,16), accentMat), -2.4,1.8,0.2,0.01,0.013,0.18,0.9);
  addFloater(new THREE.Mesh(new THREE.IcosahedronGeometry(0.35,0), new THREE.MeshBasicMaterial({color:0x6ee7ff,wireframe:true,transparent:true,opacity:0.35})), 2.5,2.0,-0.2,0.008,0.01,0.16,1.1);
  addFloater(new THREE.Mesh(new THREE.SphereGeometry(0.22,20,20), new THREE.MeshStandardMaterial({color:0xa78bfa,transparent:true,opacity:0.45,roughness:0.1,metalness:0.2})), 2.8,0.5,0.6,0.005,0.008,0.2,0.8);
  addFloater(new THREE.Mesh(new THREE.OctahedronGeometry(0.28,0), accentMat), -2.8,0.2,0.8,0.012,0.01,0.14,1.2);
  addFloater(new THREE.Mesh(new THREE.TorusGeometry(0.32,0.07,16,40), new THREE.MeshStandardMaterial({color:0xf5f1ea,roughness:0.35,metalness:0.3})), -1.8,-0.2,1.8,0.01,0.006,0.1,0.7);

  // Particles
  const pCount=140; const pGeo=new THREE.BufferGeometry(); const pPos=new Float32Array(pCount*3);
  for(let i=0;i<pCount;i++){ pPos[i*3]=(Math.random()-0.5)*10; pPos[i*3+1]=(Math.random()-0.5)*6; pPos[i*3+2]=(Math.random()-0.5)*4-0.5; }
  pGeo.setAttribute('position', new THREE.BufferAttribute(pPos,3));
  const points=new THREE.Points(pGeo, new THREE.PointsMaterial({color:0x6ee7ff,size:0.03,transparent:true,opacity:0.65}));
  world.add(points);

  const ground = new THREE.Mesh(new THREE.CircleGeometry(2.4,48), new THREE.MeshBasicMaterial({color:0x6ee7ff,transparent:true,opacity:0.07}));
  ground.rotation.x=-Math.PI/2; ground.position.set(0,-1.15,0.8); character.add(ground);

  let mouseX=0,mouseY=0,targetMouseX=0,targetMouseY=0;
  let scrollY=window.scrollY,lastScrollY=window.scrollY,scrollDir=0,scrollInfluence=0,scrollTimeout=null;
  window.addEventListener('mousemove',(e)=>{ targetMouseX=(e.clientX/window.innerWidth-0.5)*2; targetMouseY=(e.clientY/window.innerHeight-0.5)*2; },{passive:true});
  window.addEventListener('scroll',()=>{ scrollY=window.scrollY; const delta=scrollY-lastScrollY; if(Math.abs(delta)>1){ scrollDir=delta>0?1:-1; scrollInfluence=Math.min(Math.abs(delta)*0.02,1);} lastScrollY=scrollY; clearTimeout(scrollTimeout); scrollTimeout=setTimeout(()=>{scrollInfluence=0;},150); },{passive:true});

  function layout(){
    const w = canvas.parentElement.clientWidth;
    const h = canvas.parentElement.clientHeight;
    renderer.setSize(w,h,false);
    camera.aspect=w/h; camera.updateProjectionMatrix();
    if (w < 700) { character.position.set(0,-0.75,0); character.scale.setScalar(0.82); camera.position.set(0,1.0,8.4); camera.lookAt(0,0.45,0); }
    else if (w < 1100) { character.position.set(0,-0.85,0); character.scale.setScalar(0.95); camera.position.set(0,1.1,7.8); camera.lookAt(0,0.55,0); }
    else { character.position.set(0,-0.95,0); character.scale.setScalar(1.08); camera.position.set(0,1.15,7.0); camera.lookAt(0,0.6,0); }
  }
  window.addEventListener('resize', layout); layout();

  const clock=new THREE.Clock(); let raf;
  function animate(){
    raf=requestAnimationFrame(animate); const t=clock.getElapsedTime();
    mouseX+=(targetMouseX-mouseX)*0.04; mouseY+=(targetMouseY-mouseY)*0.04;
    const scrollLean = scrollDir * scrollInfluence * 0.18;
    const scrollBob = -scrollDir * scrollInfluence * 0.08;
    const baseY = (canvas.parentElement.clientWidth < 700 ? -0.75 : -0.95);
    character.position.y = baseY + Math.sin(t*1.2)*0.03 + scrollBob;
    character.rotation.y = mouseX * 0.18 + scrollLean * 0.4;
    character.rotation.x = mouseY * 0.05 + scrollLean;
    head.rotation.y = mouseX * 0.35;
    head.rotation.x = mouseY * 0.18 + scrollLean * 0.8;
    pupilL.position.x = -0.14 + mouseX*0.025; pupilR.position.x = 0.14 + mouseX*0.025;
    pupilL.position.y = 0.02 - mouseY*0.015 + (-scrollLean*0.08); pupilR.position.y = 0.02 - mouseY*0.015 + (-scrollLean*0.08);
    const blink = Math.sin(t*2.4)>0.985 || Math.sin(t*2.4+0.25)>0.992;
    const sY = blink?0.08:1; eyeLW.scale.y=sY; eyeRW.scale.y=sY; pupilL.scale.y=sY; pupilR.scale.y=sY;
    handL.position.y = -0.02 + Math.sin(t*8)*0.015; handR.position.y = -0.02 + Math.sin(t*8+1.5)*0.015;
    handL.rotation.x = Math.sin(t*8)*0.1; handR.rotation.x = Math.sin(t*8+1.5)*0.1;
    floaters.forEach((f)=>{ f.mesh.rotation.x += f.rx; f.mesh.rotation.y += f.ry; f.mesh.position.y = f.baseY + Math.sin(t*f.speed + f.phase)*f.amp; f.mesh.position.x = f.baseX + Math.sin(t*0.4 + f.phase)*0.05; });
    points.rotation.y = t*0.01;
    world.position.y = -scrollY * 0.00025;
    renderer.render(scene,camera);
  }
  animate();
  document.addEventListener('visibilitychange', ()=>{ if(document.hidden) cancelAnimationFrame(raf); else { clock.getDelta(); animate(); } });
}

function initAvatar3D() {
  if (!hasThree()) return;
  const canvas = document.getElementById('avatar3d');
  const avatar = document.getElementById('devAvatar');
  const bubble = document.getElementById('avatarBubble');
  const bubbleText = document.getElementById('avatarBubbleText');
  if (!canvas || !avatar) return;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setClearColor(0x000000, 0);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 50);
  camera.position.set(0, 0.9, 5.2); camera.lookAt(0,0.7,0);
  scene.add(new THREE.AmbientLight(0xffffff,0.75));
  const key = new THREE.DirectionalLight(0xffffff,0.9); key.position.set(2,4,5); scene.add(key);
  const accent = new THREE.PointLight(0x6ee7ff,1.2,20); accent.position.set(-2,2,3); scene.add(accent);
  const root = new THREE.Group(); scene.add(root);
  const skin = new THREE.MeshStandardMaterial({color:0xf2c4a0,roughness:0.45,metalness:0.05});
  const hoodieMat = new THREE.MeshStandardMaterial({color:0x2f343b,roughness:0.6,metalness:0.1});
  const hoodieDark = new THREE.MeshStandardMaterial({color:0x1f2328,roughness:0.7,metalness:0.1});
  const hairMat = new THREE.MeshStandardMaterial({color:0x1a1411,roughness:0.9,metalness:0.05});
  const accentMat = new THREE.MeshStandardMaterial({color:0x6ee7ff,roughness:0.25,metalness:0.35,emissive:0x1a6a7a,emissiveIntensity:0.25});
  const whiteMat = new THREE.MeshStandardMaterial({color:0xf5f1ea,roughness:0.4,metalness:0.1});
  const blackMat = new THREE.MeshStandardMaterial({color:0x1a1a1a,roughness:0.5,metalness:0.1});
  const screenMat = new THREE.MeshStandardMaterial({color:0x13283a,roughness:0.3,metalness:0.2,emissive:0x6ee7ff,emissiveIntensity:0.15});

  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.62,0.78,1.05,24), hoodieMat); body.position.y=-0.05; root.add(body);
  const collar = new THREE.Mesh(new THREE.TorusGeometry(0.36,0.08,12,28,Math.PI), hoodieDark); collar.position.set(0,0.46,0.18); collar.rotation.x=Math.PI/2; collar.rotation.z=Math.PI; root.add(collar);
  const logo1 = new THREE.Mesh(new THREE.BoxGeometry(0.06,0.28,0.02), accentMat); logo1.position.set(-0.08,0,0.66); logo1.rotation.z=0.35; root.add(logo1);
  const logo2 = new THREE.Mesh(new THREE.BoxGeometry(0.06,0.28,0.02), accentMat); logo2.position.set(0.08,0,0.66); logo2.rotation.z=-0.35; root.add(logo2);
  const armGeo = new THREE.CapsuleGeometry(0.14,0.55,8,16);
  const armL = new THREE.Mesh(armGeo, hoodieMat); armL.position.set(-0.72,0,0.1); armL.rotation.z=0.55; root.add(armL);
  const armR = new THREE.Mesh(armGeo, hoodieMat); armR.position.set(0.72,0,0.1); armR.rotation.z=-0.55; root.add(armR);
  const handGeo = new THREE.SphereGeometry(0.16,16,16);
  const handL = new THREE.Mesh(handGeo, skin); handL.position.set(-0.98,-0.28,0.28); root.add(handL);
  const handR = new THREE.Mesh(handGeo, skin); handR.position.set(0.98,-0.28,0.28); root.add(handR);
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.2,0.26,0.22,20), skin); neck.position.y=0.58; root.add(neck);
  const head = new THREE.Group(); head.position.y=1.08; root.add(head);
  const headMesh = new THREE.Mesh(new THREE.SphereGeometry(0.62,32,32), skin); headMesh.scale.set(0.95,1,0.92); head.add(headMesh);
  const hair = new THREE.Mesh(new THREE.SphereGeometry(0.64,32,32,0,Math.PI*2,0,Math.PI/1.85), hairMat); hair.scale.set(0.96,1,0.94); hair.position.y=0.04; hair.rotation.x=-0.15; head.add(hair);
  const fringe = new THREE.Mesh(new THREE.SphereGeometry(0.58,24,24,0,Math.PI*2,0,Math.PI/2.4), hairMat); fringe.position.set(0,0.18,0.18); fringe.scale.set(1,0.55,0.7); fringe.rotation.x=0.55; head.add(fringe);
  const earGeo = new THREE.SphereGeometry(0.1,16,16);
  const earL=new THREE.Mesh(earGeo,skin); earL.position.set(-0.58,-0.02,0.05); head.add(earL);
  const earR=new THREE.Mesh(earGeo,skin); earR.position.set(0.58,-0.02,0.05); head.add(earR);
  const eyeWhiteGeo=new THREE.SphereGeometry(0.085,16,16);
  const eyeLWhite=new THREE.Mesh(eyeWhiteGeo,whiteMat); eyeLWhite.position.set(-0.18,0.02,0.52); head.add(eyeLWhite);
  const eyeRWhite=new THREE.Mesh(eyeWhiteGeo,whiteMat); eyeRWhite.position.set(0.18,0.02,0.52); head.add(eyeRWhite);
  const pupilGeo=new THREE.SphereGeometry(0.045,16,16);
  const pupilL=new THREE.Mesh(pupilGeo,blackMat); pupilL.position.set(-0.18,0.02,0.59); head.add(pupilL);
  const pupilR=new THREE.Mesh(pupilGeo,blackMat); pupilR.position.set(0.18,0.02,0.59); head.add(pupilR);
  const glassRingGeo=new THREE.TorusGeometry(0.13,0.018,12,28);
  const glassL=new THREE.Mesh(glassRingGeo,accentMat); glassL.position.set(-0.18,0.02,0.56); head.add(glassL);
  const glassR=new THREE.Mesh(glassRingGeo,accentMat); glassR.position.set(0.18,0.02,0.56); head.add(glassR);
  const bridge=new THREE.Mesh(new THREE.BoxGeometry(0.12,0.02,0.02),accentMat); bridge.position.set(0,0.03,0.56); head.add(bridge);
  const smile=new THREE.Mesh(new THREE.TorusGeometry(0.12,0.018,10,24,Math.PI), new THREE.MeshStandardMaterial({color:0xb06a5a,roughness:0.6})); smile.position.set(0,-0.18,0.53); smile.rotation.z=Math.PI; head.add(smile);
  const band=new THREE.Mesh(new THREE.TorusGeometry(0.62,0.05,12,32,Math.PI), hoodieDark); band.position.set(0,0.1,-0.02); band.rotation.z=Math.PI; head.add(band);
  const earCupGeo=new THREE.CylinderGeometry(0.14,0.14,0.1,16);
  const cupL=new THREE.Mesh(earCupGeo,accentMat); cupL.rotation.z=Math.PI/2; cupL.position.set(-0.63,0,0); head.add(cupL);
  const cupR=new THREE.Mesh(earCupGeo,accentMat); cupR.rotation.z=Math.PI/2; cupR.position.set(0.63,0,0); head.add(cupR);
  const laptopBase=new THREE.Mesh(new THREE.BoxGeometry(1.2,0.06,0.78), new THREE.MeshStandardMaterial({color:0x3a3f45,roughness:0.4,metalness:0.4})); laptopBase.position.set(0,-0.72,0.75); root.add(laptopBase);
  const laptopScreen=new THREE.Mesh(new THREE.BoxGeometry(1.05,0.68,0.05), new THREE.MeshStandardMaterial({color:0x2a2f35,roughness:0.4,metalness:0.4})); laptopScreen.position.set(0,-0.36,0.4); laptopScreen.rotation.x=-0.25; root.add(laptopScreen);
  const screen=new THREE.Mesh(new THREE.PlaneGeometry(0.9,0.52), screenMat); screen.position.set(0,-0.35,0.43); screen.rotation.x=-0.25; root.add(screen);

  function resize(){ const w=canvas.clientWidth||170; const h=canvas.clientHeight||200; renderer.setSize(w,h,false); camera.aspect=w/h; camera.updateProjectionMatrix(); }
  window.addEventListener('resize', resize); resize();

  let lastY=window.scrollY, targetRotX=0,targetRotY=0,targetPosY=0,currentRotX=0,currentRotY=0,currentPosY=0,scrollTimeout=null;
  const showBubble=(text)=>{ if(!bubble||!bubbleText) return; bubbleText.textContent=text; bubble.classList.remove('hide'); clearTimeout(bubble._t); bubble._t=setTimeout(()=>bubble.classList.add('hide'),1400); };
  window.addEventListener('scroll',()=>{ const y=window.scrollY; const delta=y-lastY; if(Math.abs(delta)>2){ if(delta>0){ targetRotX=0.28; targetRotY=0.25; targetPosY=-0.08; showBubble('Scrolling down'); } else { targetRotX=-0.22; targetRotY=-0.2; targetPosY=0.08; showBubble('Going up'); } } lastY=y; clearTimeout(scrollTimeout); scrollTimeout=setTimeout(()=>{ targetRotX=0; targetRotY=0; targetPosY=0; showBubble("Let's go!"); },180); },{passive:true});
  let mouseX=0,mouseY=0; window.addEventListener('mousemove',(e)=>{ mouseX=(e.clientX/window.innerWidth-0.5)*2; mouseY=(e.clientY/window.innerHeight-0.5)*2; },{passive:true});
  const clock=new THREE.Clock();
  function animate(){ requestAnimationFrame(animate); const t=clock.getElapsedTime(); currentRotX+=(targetRotX-currentRotX)*0.08; currentRotY+=(targetRotY-currentRotY)*0.08; currentPosY+=(targetPosY-currentPosY)*0.08; root.rotation.x=currentRotX+mouseY*0.08; root.rotation.y=currentRotY+mouseX*0.25; root.position.y=currentPosY+Math.sin(t*1.8)*0.04; pupilL.position.x=-0.18+mouseX*0.03; pupilR.position.x=0.18+mouseX*0.03; pupilL.position.y=0.02-mouseY*0.02+(targetRotX*0.05); pupilR.position.y=0.02-mouseY*0.02+(targetRotX*0.05); const blink=Math.sin(t*2.2)>0.985 || (Math.sin(t*2.2+0.2)>0.992); const eyeScaleY=blink?0.08:1; eyeLWhite.scale.y=eyeScaleY; eyeRWhite.scale.y=eyeScaleY; pupilL.scale.y=eyeScaleY; pupilR.scale.y=eyeScaleY; renderer.render(scene,camera); }
  animate(); setTimeout(()=>showBubble('Scroll down'),1200);
}

function initTiltCards() {
  const cards = document.querySelectorAll('.project-card, .skill-card');
  const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (!canHover) return;
  cards.forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = `perspective(900px) rotateY(${x * 5}deg) rotateX(${-y * 5}deg) translateY(-4px)`;
    });
    card.addEventListener('mouseleave', () => { card.style.transform = ''; });
  });
}

function initParallax() {
  const orbs = document.querySelectorAll('.orb--a, .orb--b, .orb--c');
  if (!orbs.length) return;
  let mouseX = 0, mouseY = 0;
  window.addEventListener('mousemove', (e) => {
    mouseX = (e.clientX / window.innerWidth - 0.5);
    mouseY = (e.clientY / window.innerHeight - 0.5);
    orbs.forEach((orb, i) => { const depth = (i + 1) * 10; orb.style.translate = `${mouseX * depth}px ${mouseY * depth}px`; });
  }, { passive: true });
}
