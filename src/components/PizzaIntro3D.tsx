import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { AnimatePresence, motion } from 'motion/react';
import { BRAND_ASSETS } from '../utils/assets';

interface PizzaIntro3DProps {
  onFinish: () => void;
}

// Detect software WebGL rasterizers so slow VMs stay responsive
function detectSoftwareWebGL(): boolean {
  try {
    const probe = document.createElement('canvas');
    probe.width = 1;
    probe.height = 1;
    const gl =
      (probe.getContext('webgl2') as WebGL2RenderingContext | null) ||
      (probe.getContext('webgl') as WebGLRenderingContext | null);
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const rendererStr = ext ? String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) || '') : '';
    const lose = gl.getExtension('WEBGL_lose_context');
    if (lose) lose.loseContext();
    return /llvmpipe|swiftshader|softpipe|mesa/i.test(rendererStr);
  } catch {
    return true;
  }
}

function createWoodPeelTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  const grad = ctx.createLinearGradient(0, 0, 512, 0);
  grad.addColorStop(0, '#966134');
  grad.addColorStop(0.35, '#AD7340');
  grad.addColorStop(0.7, '#8E582D');
  grad.addColorStop(1, '#A46A39');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 512);

  for (let i = 0; i < 140; i++) {
    const y = (i * 512) / 140;
    ctx.strokeStyle = i % 2 === 0 ? 'rgba(65, 36, 14, 0.16)' : 'rgba(235, 195, 140, 0.10)';
    ctx.lineWidth = 1 + (i % 3);
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.bezierCurveTo(170, y + ((i % 5) - 2) * 3, 340, y - ((i % 4) - 2) * 3, 512, y);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function createBrickOvenTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#5E2C1D';
  ctx.fillRect(0, 0, 512, 512);

  const rows = 16;
  const cols = 8;
  const rowH = 512 / rows;
  const colW = 512 / cols;

  for (let r = 0; r < rows; r++) {
    const offset = r % 2 === 0 ? 0 : colW * 0.5;
    for (let c = -1; c <= cols; c++) {
      const shade = ((r * 7 + c * 13) % 5) * 6;
      ctx.fillStyle = `rgb(${122 + shade}, ${54 + Math.floor(shade / 2)}, ${34 + Math.floor(shade / 3)})`;
      ctx.fillRect(c * colW + offset + 3, r * rowH + 3, colW - 6, rowH - 6);
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.needsUpdate = true;
  return tex;
}

function createDoughTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#F6E2B8';
  ctx.fillRect(0, 0, 512, 512);

  for (let i = 0; i < 240; i++) {
    const x = (Math.sin(i * 12.9898) * 0.5 + 0.5) * 512;
    const y = (Math.cos(i * 78.233) * 0.5 + 0.5) * 512;
    const r = 4 + (i % 12);
    ctx.fillStyle = i % 3 === 0 ? 'rgba(255, 250, 238, 0.36)' : 'rgba(205, 165, 102, 0.22)';
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function createSauceTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  const radial = ctx.createRadialGradient(256, 256, 20, 256, 256, 256);
  radial.addColorStop(0, '#D13026');
  radial.addColorStop(0.7, '#A71E18');
  radial.addColorStop(1, '#7D1510');
  ctx.fillStyle = radial;
  ctx.fillRect(0, 0, 512, 512);

  ctx.strokeStyle = 'rgba(242, 98, 72, 0.40)';
  ctx.lineWidth = 14;
  ctx.lineCap = 'round';
  ctx.beginPath();
  for (let a = 0; a < Math.PI * 7; a += 0.15) {
    const rad = 10 + a * 10.5;
    const x = 256 + Math.cos(a) * rad;
    const y = 256 + Math.sin(a) * rad;
    if (a === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.stroke();

  ctx.fillStyle = 'rgba(54, 68, 36, 0.55)';
  for (let i = 0; i < 180; i++) {
    const x = (Math.sin(i * 45.164) * 0.5 + 0.5) * 512;
    const y = (Math.cos(i * 93.721) * 0.5 + 0.5) * 512;
    ctx.fillRect(x, y, 3, 2);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function createMeltedCheeseTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  const radial = ctx.createRadialGradient(256, 256, 30, 256, 256, 256);
  radial.addColorStop(0, '#FFF8DF');
  radial.addColorStop(0.55, '#FCEBB6');
  radial.addColorStop(1, '#F0CA6C');
  ctx.fillStyle = radial;
  ctx.fillRect(0, 0, 512, 512);

  for (let i = 0; i < 160; i++) {
    const x = (Math.sin(i * 31.41) * 0.5 + 0.5) * 512;
    const y = (Math.cos(i * 63.17) * 0.5 + 0.5) * 512;
    const r = 6 + (i % 18);
    ctx.fillStyle =
      i % 3 === 0 ? 'rgba(255, 253, 240, 0.34)' : 'rgba(232, 168, 62, 0.16)';
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function createOrganicCheesePuddleGeo(seed: number, radius = 0.34): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  const points = 24;
  for (let i = 0; i <= points; i++) {
    const theta = (i / points) * Math.PI * 2;
    const r =
      radius *
      (1 +
        0.18 * Math.sin(theta * 3 + seed) +
        0.11 * Math.cos(theta * 5 + seed * 1.7) +
        0.06 * Math.sin(theta * 7 - seed));
    const x = Math.cos(theta) * r;
    const y = Math.sin(theta) * r;
    if (i === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  }
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.032,
    bevelEnabled: true,
    bevelThickness: 0.022,
    bevelSize: 0.024,
    bevelSegments: 3,
  });
  geo.rotateX(-Math.PI / 2);
  geo.center();
  return geo;
}

function createCheeseStrandGeo(): THREE.TubeGeometry {
  const curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.13, 0, -0.025),
    new THREE.Vector3(-0.04, 0.018, 0.032),
    new THREE.Vector3(0.05, 0.008, -0.028),
    new THREE.Vector3(0.14, 0.012, 0.02),
  ]);
  return new THREE.TubeGeometry(curve, 12, 0.017, 6, false);
}

function createChefHand(side: -1 | 1): THREE.Group {
  const hand = new THREE.Group();
  const skinMat = new THREE.MeshStandardMaterial({
    color: '#D99B72',
    roughness: 0.55,
    metalness: 0.02,
  });
  const cuffMat = new THREE.MeshStandardMaterial({
    color: '#F5EFE4',
    roughness: 0.72,
    metalness: 0.02,
  });

  const cuff = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.27, 0.72, 18), cuffMat);
  cuff.rotation.x = Math.PI / 2;
  cuff.position.set(0, -0.05, 0.78);
  cuff.castShadow = true;
  hand.add(cuff);

  const palm = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.17, 0.62), skinMat);
  palm.position.set(0, 0, 0.2);
  palm.castShadow = true;
  palm.receiveShadow = true;
  hand.add(palm);

  const fingerGeo = new THREE.CapsuleGeometry(0.055, 0.34, 6, 12);
  [-0.19, -0.065, 0.065, 0.19].forEach((fx, idx) => {
    const finger = new THREE.Mesh(fingerGeo, skinMat);
    finger.rotation.x = Math.PI / 2 - 0.24;
    const lengthAdjust = idx === 0 || idx === 3 ? -0.03 : 0;
    finger.position.set(fx, 0.04, -0.24 - lengthAdjust);
    finger.castShadow = true;
    hand.add(finger);
  });

  const thumb = new THREE.Mesh(new THREE.CapsuleGeometry(0.058, 0.28, 6, 12), skinMat);
  thumb.rotation.x = Math.PI / 2 - 0.15;
  thumb.rotation.z = side * 0.55;
  thumb.position.set(-side * 0.32, 0.03, 0.08);
  thumb.castShadow = true;
  hand.add(thumb);

  return hand;
}

function createBasilLeafGeometry(): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  shape.moveTo(0, -0.2);
  shape.bezierCurveTo(0.13, -0.13, 0.15, 0.08, 0, 0.22);
  shape.bezierCurveTo(-0.15, 0.08, -0.13, -0.13, 0, -0.2);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.016,
    bevelEnabled: true,
    bevelThickness: 0.007,
    bevelSize: 0.007,
    bevelSegments: 2,
  });
  geo.rotateX(-Math.PI / 2);
  geo.center();
  return geo;
}

export function PizzaIntro3D({ onFinish }: PizzaIntro3DProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const onFinishRef = useRef(onFinish);
  onFinishRef.current = onFinish;

  const [showLogo, setShowLogo] = useState(false);
  const [webglFallback, setWebglFallback] = useState(false);

  useEffect(() => {
    setShowLogo(false);
    setWebglFallback(false);

    const canvas = canvasRef.current;
    if (!canvas) return;

    const isSoftwareGl = detectSoftwareWebGL();
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        powerPreference: 'high-performance',
        alpha: false,
      });
    } catch {
      setWebglFallback(true);
      const fallbackTimer = window.setTimeout(() => onFinishRef.current(), 2200);
      return () => window.clearTimeout(fallbackTimer);
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#120E0C');
    scene.fog = new THREE.Fog('#120E0C', 11, 25);

    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 50);
    camera.position.set(0, 3.8, 6.2);
    camera.lookAt(0, 0.4, -0.5);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const envRT = pmrem.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envRT.texture;
    scene.environmentIntensity = 0.68;
    pmrem.dispose();

    const hemiLight = new THREE.HemisphereLight(0xfff1d6, 0x241610, 0.54);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xffe1b8, 2.35);
    keyLight.position.set(4.0, 6.8, 4.4);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 18;
    keyLight.shadow.camera.left = -5.5;
    keyLight.shadow.camera.right = 5.5;
    keyLight.shadow.camera.top = 5.5;
    keyLight.shadow.camera.bottom = -5.5;
    keyLight.shadow.bias = -0.0005;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xe0b45c, 0.9);
    rimLight.position.set(-4.2, 3.0, -4.5);
    scene.add(rimLight);

    const fireLight = new THREE.PointLight(0xff5b1a, 1.3, 13, 1.7);
    fireLight.position.set(0, 1.15, -3.55);
    scene.add(fireLight);

    // Textures
    const woodTex = createWoodPeelTexture();
    const brickTex = createBrickOvenTexture();
    const doughTex = createDoughTexture();
    const sauceTex = createSauceTexture();
    const cheeseTex = createMeltedCheeseTexture();

    // Kitchen Stone Counter
    const counterMesh = new THREE.Mesh(
      new THREE.BoxGeometry(16, 0.6, 14),
      new THREE.MeshStandardMaterial({ color: '#1B1410', roughness: 0.85, metalness: 0.06 })
    );
    counterMesh.position.set(0, -0.42, -1.0);
    counterMesh.receiveShadow = true;
    scene.add(counterMesh);

    // 5) 3D WOOD-FIRED BRICK OVEN
    const ovenGroup = new THREE.Group();
    ovenGroup.position.set(0, -0.12, -3.55);
    scene.add(ovenGroup);

    const brickMat = new THREE.MeshStandardMaterial({
      map: brickTex,
      roughness: 0.82,
      metalness: 0.04,
    });
    const sootMat = new THREE.MeshStandardMaterial({ color: '#19110D', roughness: 0.95 });

    const domeMesh = new THREE.Mesh(
      new THREE.SphereGeometry(2.85, 36, 20, 0, Math.PI * 2, 0, Math.PI / 2),
      brickMat
    );
    domeMesh.position.y = 0.25;
    domeMesh.castShadow = true;
    domeMesh.receiveShadow = true;
    ovenGroup.add(domeMesh);

    const chimneyFlue = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.52, 1.4, 24), brickMat);
    chimneyFlue.position.set(0, 3.1, -0.2);
    chimneyFlue.castShadow = true;
    ovenGroup.add(chimneyFlue);

    const ovenInterior = new THREE.Mesh(
      new THREE.SphereGeometry(2.55, 24, 16, 0, Math.PI * 2, 0, Math.PI / 2),
      new THREE.MeshStandardMaterial({
        color: '#2A1008',
        emissive: '#9B220B',
        emissiveIntensity: 0.45,
        side: THREE.BackSide,
        roughness: 0.9,
      })
    );
    ovenInterior.position.y = 0.15;
    ovenGroup.add(ovenInterior);

    const archFrame = new THREE.Mesh(
      new THREE.TorusGeometry(1.48, 0.26, 14, 32, Math.PI),
      brickMat
    );
    archFrame.position.set(0, 0.45, 2.28);
    archFrame.castShadow = true;
    ovenGroup.add(archFrame);

    const hearthLip = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.28, 1.35), sootMat);
    hearthLip.position.set(0, 0.02, 2.35);
    hearthLip.receiveShadow = true;
    ovenGroup.add(hearthLip);

    const woodLogMat = new THREE.MeshStandardMaterial({
      color: '#4E2A14',
      emissive: '#8E2504',
      emissiveIntensity: 0.35,
      roughness: 0.9,
    });
    [
      { x: -1.15, y: 0.24, z: -0.45, rotY: 0.5, rotZ: 0.18 },
      { x: 1.15, y: 0.24, z: -0.45, rotY: -0.45, rotZ: -0.15 },
      { x: 0.0, y: 0.24, z: -1.15, rotY: Math.PI / 2, rotZ: 0.1 },
      { x: -0.85, y: 0.4, z: -0.75, rotY: 0.85, rotZ: -0.25 },
      { x: 0.85, y: 0.4, z: -0.75, rotY: -0.8, rotZ: 0.22 },
    ].forEach((log) => {
      const logMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.16, 1.25, 12), woodLogMat);
      logMesh.position.set(log.x, log.y, log.z);
      logMesh.rotation.set(Math.PI / 2, log.rotY, log.rotZ);
      ovenGroup.add(logMesh);
    });

    const flameMat = new THREE.MeshBasicMaterial({
      color: '#FF7D24',
      transparent: true,
      opacity: 0.84,
    });
    const flameCones = Array.from({ length: 6 }, (_, i) => {
      const cone = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.85, 10), flameMat);
      const angle = -0.9 + (i / 5) * 1.8;
      cone.position.set(Math.sin(angle) * 1.15, 0.55, -0.85 + Math.cos(angle) * 0.25);
      ovenGroup.add(cone);
      return cone;
    });

    // 1) 3D CHEF HANDS FOR HAND-TOSSING DOUGH
    const leftHand = createChefHand(-1);
    const rightHand = createChefHand(1);
    leftHand.position.set(-0.78, 0.65, 0.45);
    rightHand.position.set(0.78, 0.65, 0.45);
    leftHand.rotation.y = 0.22;
    rightHand.rotation.y = -0.22;
    scene.add(leftHand);
    scene.add(rightHand);

    // OAK PEEL + PIZZA CARRIER
    const peelCarrier = new THREE.Group();
    scene.add(peelCarrier);

    const peelMat = new THREE.MeshStandardMaterial({
      map: woodTex,
      roughness: 0.62,
      metalness: 0.04,
    });
    const peelDisc = new THREE.Mesh(new THREE.CylinderGeometry(2.15, 2.2, 0.08, 48), peelMat);
    peelDisc.position.y = -0.04;
    peelDisc.receiveShadow = true;
    peelDisc.castShadow = true;
    peelCarrier.add(peelDisc);

    const handleNeck = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.07, 0.65), peelMat);
    handleNeck.position.set(0, -0.04, 2.38);
    handleNeck.castShadow = true;
    peelCarrier.add(handleNeck);

    const handleShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.125, 1.85, 18), peelMat);
    handleShaft.rotation.x = Math.PI / 2;
    handleShaft.position.set(0, -0.04, 3.45);
    handleShaft.castShadow = true;
    peelCarrier.add(handleShaft);

    const pizzaGroup = new THREE.Group();
    pizzaGroup.position.y = 0.01;
    peelCarrier.add(pizzaGroup);

    const lathePoints: THREE.Vector2[] = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(1.38, 0.0),
      new THREE.Vector2(1.78, 0.02),
      new THREE.Vector2(1.86, 0.11),
      new THREE.Vector2(1.8, 0.21),
      new THREE.Vector2(1.66, 0.24),
      new THREE.Vector2(1.48, 0.16),
      new THREE.Vector2(1.36, 0.075),
      new THREE.Vector2(0.0, 0.07),
    ];
    const doughGeo = new THREE.LatheGeometry(lathePoints, 56);
    const rawCrustColor = new THREE.Color('#F3DBAE');
    const bakedCrustColor = new THREE.Color('#C47426');
    const doughMat = new THREE.MeshStandardMaterial({
      map: doughTex,
      color: rawCrustColor.clone(),
      roughness: 0.78,
      metalness: 0.02,
    });
    const doughMesh = new THREE.Mesh(doughGeo, doughMat);
    doughMesh.castShadow = true;
    doughMesh.receiveShadow = true;
    pizzaGroup.add(doughMesh);

    const flourMat = new THREE.MeshStandardMaterial({
      color: '#FFFDF7',
      roughness: 0.95,
      transparent: true,
      opacity: 0.75,
    });
    const flourCount = 24;
    const flourInst = new THREE.InstancedMesh(
      new THREE.SphereGeometry(0.04, 8, 8),
      flourMat,
      flourCount
    );
    const flourSeeds = Array.from({ length: flourCount }, (_, i) => ({
      angle: (i / flourCount) * Math.PI * 2 * 1.7,
      radius: 0.55 + ((i * 37) % 100) / 70,
      startY: 1.1 + ((i * 19) % 10) * 0.16,
      speed: 0.75 + (i % 5) * 0.2,
    }));
    scene.add(flourInst);

    // 2) CHEF LADLE + TOMATO SAUCE LAYER
    const sauceMat = new THREE.MeshPhysicalMaterial({
      map: sauceTex,
      roughness: 0.28,
      metalness: 0.02,
      clearcoat: 0.45,
      clearcoatRoughness: 0.25,
    });
    const sauceMesh = new THREE.Mesh(new THREE.CylinderGeometry(1.46, 1.48, 0.03, 52), sauceMat);
    sauceMesh.position.y = 0.082;
    sauceMesh.scale.set(0.001, 1, 0.001);
    sauceMesh.visible = false;
    pizzaGroup.add(sauceMesh);

    const ladleGroup = new THREE.Group();
    const steelMat = new THREE.MeshStandardMaterial({
      color: '#D8DCE2',
      metalness: 0.85,
      roughness: 0.22,
    });
    const ladleBowl = new THREE.Mesh(
      new THREE.SphereGeometry(0.24, 18, 12, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2),
      steelMat
    );
    ladleGroup.add(ladleBowl);

    const ladleSaucePool = new THREE.Mesh(
      new THREE.CircleGeometry(0.21, 18),
      new THREE.MeshBasicMaterial({ color: '#BD251E' })
    );
    ladleSaucePool.rotation.x = -Math.PI / 2;
    ladleSaucePool.position.y = -0.04;
    ladleGroup.add(ladleSaucePool);

    const ladleHandle = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 1.35, 12), steelMat);
    ladleHandle.rotation.z = -0.45;
    ladleHandle.position.set(0.32, 0.56, 0);
    ladleGroup.add(ladleHandle);

    const saucePourStream = new THREE.Mesh(
      new THREE.CylinderGeometry(0.03, 0.045, 0.75, 10),
      new THREE.MeshStandardMaterial({ color: '#BD251E', roughness: 0.2 })
    );
    saucePourStream.position.set(0, -0.42, 0);
    ladleGroup.add(saucePourStream);

    ladleGroup.visible = false;
    scene.add(ladleGroup);

    // 3) 3D VEGGIES
    const redPepperGeo = new THREE.TorusGeometry(0.18, 0.04, 10, 22);
    redPepperGeo.rotateX(Math.PI / 2);
    const greenPepperGeo = new THREE.TorusGeometry(0.16, 0.038, 10, 22, Math.PI * 1.35);
    greenPepperGeo.rotateX(Math.PI / 2);
    const oliveGeo = new THREE.TorusGeometry(0.095, 0.036, 10, 18);
    oliveGeo.rotateX(Math.PI / 2);
    const cornGeo = new THREE.SphereGeometry(0.055, 10, 8);
    const basilGeo = createBasilLeafGeometry();

    const redPepperMat = new THREE.MeshStandardMaterial({ color: '#DF2F26', roughness: 0.38 });
    const greenPepperMat = new THREE.MeshStandardMaterial({ color: '#467D34', roughness: 0.4 });
    const oliveMat = new THREE.MeshStandardMaterial({ color: '#1F1B1A', roughness: 0.3 });
    const cornMat = new THREE.MeshStandardMaterial({ color: '#F5C43D', roughness: 0.35 });
    const basilMat = new THREE.MeshStandardMaterial({ color: '#4F633E', roughness: 0.42 });

    interface ToppingPiece {
      mesh: THREE.Mesh;
      x: number;
      z: number;
      rotY: number;
      delay: number;
      baseY: number;
    }

    const veggieItems: ToppingPiece[] = [
      { mesh: new THREE.Mesh(redPepperGeo, redPepperMat), x: -0.68, z: -0.45, rotY: 0.2, delay: 2.4, baseY: 0.13 },
      { mesh: new THREE.Mesh(redPepperGeo, redPepperMat), x: 0.72, z: 0.36, rotY: 1.1, delay: 2.5, baseY: 0.13 },
      { mesh: new THREE.Mesh(redPepperGeo, redPepperMat), x: -0.18, z: 0.88, rotY: 2.2, delay: 2.6, baseY: 0.13 },
      { mesh: new THREE.Mesh(redPepperGeo, redPepperMat), x: 0.18, z: -0.82, rotY: 0.8, delay: 2.7, baseY: 0.13 },
      { mesh: new THREE.Mesh(greenPepperGeo, greenPepperMat), x: 0.56, z: -0.62, rotY: 0.5, delay: 2.46, baseY: 0.13 },
      { mesh: new THREE.Mesh(greenPepperGeo, greenPepperMat), x: -0.85, z: 0.38, rotY: 2.6, delay: 2.56, baseY: 0.13 },
      { mesh: new THREE.Mesh(greenPepperGeo, greenPepperMat), x: 0.08, z: 0.16, rotY: -1.1, delay: 2.66, baseY: 0.13 },
      { mesh: new THREE.Mesh(greenPepperGeo, greenPepperMat), x: 0.92, z: -0.06, rotY: 1.9, delay: 2.76, baseY: 0.13 },
      { mesh: new THREE.Mesh(oliveGeo, oliveMat), x: -0.42, z: 0.48, rotY: 0.1, delay: 2.54, baseY: 0.135 },
      { mesh: new THREE.Mesh(oliveGeo, oliveMat), x: 0.48, z: -0.18, rotY: 0.4, delay: 2.64, baseY: 0.135 },
      { mesh: new THREE.Mesh(oliveGeo, oliveMat), x: -0.22, z: -0.35, rotY: 0.9, delay: 2.74, baseY: 0.135 },
      { mesh: new THREE.Mesh(oliveGeo, oliveMat), x: 0.42, z: 0.82, rotY: 1.3, delay: 2.84, baseY: 0.135 },
      { mesh: new THREE.Mesh(oliveGeo, oliveMat), x: -0.95, z: -0.18, rotY: 0.7, delay: 2.92, baseY: 0.135 },
      { mesh: new THREE.Mesh(cornGeo, cornMat), x: -0.52, z: -0.05, rotY: 0.3, delay: 2.6, baseY: 0.13 },
      { mesh: new THREE.Mesh(cornGeo, cornMat), x: 0.28, z: 0.48, rotY: 0.6, delay: 2.7, baseY: 0.13 },
      { mesh: new THREE.Mesh(cornGeo, cornMat), x: -0.08, z: -0.98, rotY: 1.1, delay: 2.8, baseY: 0.13 },
      { mesh: new THREE.Mesh(cornGeo, cornMat), x: 0.85, z: -0.45, rotY: 0.2, delay: 2.9, baseY: 0.13 },
      { mesh: new THREE.Mesh(basilGeo, basilMat), x: 0.0, z: -0.08, rotY: 0.5, delay: 2.78, baseY: 0.155 },
      { mesh: new THREE.Mesh(basilGeo, basilMat), x: -0.62, z: 0.64, rotY: -0.8, delay: 2.88, baseY: 0.155 },
      { mesh: new THREE.Mesh(basilGeo, basilMat), x: 0.62, z: 0.05, rotY: 1.9, delay: 2.98, baseY: 0.155 },
      { mesh: new THREE.Mesh(basilGeo, basilMat), x: -0.35, z: -0.78, rotY: -1.4, delay: 3.06, baseY: 0.155 },
    ];

    veggieItems.forEach((item) => {
      item.mesh.position.set(item.x, 3.2, item.z);
      item.mesh.rotation.y = item.rotY;
      item.mesh.castShadow = true;
      item.mesh.visible = false;
      pizzaGroup.add(item.mesh);
    });

    // 4) REALISTIC CHEESE (Organic Melted Puddles + Crinkled Shreds + Golden Bubbles)
    const rawCheeseColor = new THREE.Color('#FFF8E4');
    const meltedCheeseColor = new THREE.Color('#F7D778');

    const cheesePuddleMat = new THREE.MeshPhysicalMaterial({
      map: cheeseTex,
      color: rawCheeseColor.clone(),
      roughness: 0.42,
      metalness: 0.0,
      clearcoat: 0.22,
      clearcoatRoughness: 0.32,
    });

    const puddleSpecs = [
      { x: 0.0, z: 0.0, seed: 0.5, r: 0.36, delay: 3.55 },
      { x: -0.68, z: -0.46, seed: 1.4, r: 0.34, delay: 3.63 },
      { x: 0.68, z: -0.44, seed: 2.2, r: 0.33, delay: 3.71 },
      { x: -0.74, z: 0.48, seed: 3.1, r: 0.35, delay: 3.79 },
      { x: 0.7, z: 0.5, seed: 4.0, r: 0.34, delay: 3.87 },
      { x: 0.04, z: -0.86, seed: 4.9, r: 0.31, delay: 3.95 },
      { x: -0.04, z: 0.86, seed: 5.7, r: 0.32, delay: 4.03 },
      { x: 0.88, z: 0.04, seed: 6.5, r: 0.28, delay: 4.1 },
      { x: -0.88, z: -0.02, seed: 7.3, r: 0.29, delay: 4.16 },
    ];

    const cheesePuddles = puddleSpecs.map((spec) => {
      const mesh = new THREE.Mesh(
        createOrganicCheesePuddleGeo(spec.seed, spec.r),
        cheesePuddleMat
      );
      mesh.position.set(spec.x, 3.2, spec.z);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      mesh.visible = false;
      pizzaGroup.add(mesh);
      return { mesh, spec };
    });

    const shredCount = 96;
    const shredGeo = createCheeseStrandGeo();
    const shredMat = new THREE.MeshPhysicalMaterial({
      color: rawCheeseColor.clone(),
      roughness: 0.36,
      clearcoat: 0.35,
      clearcoatRoughness: 0.2,
    });
    const shredInst = new THREE.InstancedMesh(shredGeo, shredMat, shredCount);
    const shredSeeds = Array.from({ length: shredCount }, (_, i) => {
      const a = (i / shredCount) * Math.PI * 2 * 4.3;
      const rad = 0.1 + Math.sqrt((i + 1) / shredCount) * 1.24;
      return {
        x: Math.cos(a) * rad,
        z: Math.sin(a) * rad,
        rotY: (i * 1.37) % (Math.PI * 2),
        scale: 0.72 + (i % 4) * 0.18,
        delay: 3.45 + (i % 16) * 0.055,
      };
    });
    shredInst.visible = false;
    pizzaGroup.add(shredInst);

    const cheeseBubbleCount = 16;
    const cheeseBubbleMat = new THREE.MeshPhysicalMaterial({
      color: '#C7721B',
      roughness: 0.18,
      clearcoat: 0.7,
    });
    const cheeseBubbleInst = new THREE.InstancedMesh(
      new THREE.SphereGeometry(0.052, 10, 8),
      cheeseBubbleMat,
      cheeseBubbleCount
    );
    const cheeseBubbleSpecs = Array.from({ length: cheeseBubbleCount }, (_, i) => {
      const a = (i / cheeseBubbleCount) * Math.PI * 2 + 0.3;
      const r = 0.25 + (i % 5) * 0.21;
      return { x: Math.cos(a) * r, z: Math.sin(a) * r, size: 0.65 + (i % 3) * 0.28 };
    });
    cheeseBubbleInst.visible = false;
    pizzaGroup.add(cheeseBubbleInst);

    // Crust Char Blisters
    const blisterCount = 18;
    const blisterMat = new THREE.MeshStandardMaterial({ color: '#421E0A', roughness: 0.9 });
    const blisterInst = new THREE.InstancedMesh(
      new THREE.SphereGeometry(0.055, 8, 8),
      blisterMat,
      blisterCount
    );
    const blisterSpecs = Array.from({ length: blisterCount }, (_, i) => ({
      angle: (i / blisterCount) * Math.PI * 2 + (i % 2) * 0.14,
      radius: 1.6 + (i % 3) * 0.06,
      y: 0.215 + (i % 2) * 0.015,
      size: 0.65 + (i % 4) * 0.2,
    }));
    blisterInst.visible = false;
    pizzaGroup.add(blisterInst);

    // 6) PERFECT PIZZA MADE: SLICE CUT LINES & RISING STEAM
    const sliceCutsGroup = new THREE.Group();
    const cutLineMat = new THREE.MeshBasicMaterial({
      color: '#2A160B',
      transparent: true,
      opacity: 0.42,
    });
    for (let i = 0; i < 4; i++) {
      const cutMesh = new THREE.Mesh(new THREE.BoxGeometry(2.92, 0.012, 0.018), cutLineMat);
      cutMesh.position.y = 0.15;
      cutMesh.rotation.y = (i * Math.PI) / 4;
      sliceCutsGroup.add(cutMesh);
    }
    sliceCutsGroup.visible = false;
    pizzaGroup.add(sliceCutsGroup);

    const steamCount = 30;
    const steamPositions = new Float32Array(steamCount * 3);
    const steamMeta = Array.from({ length: steamCount }, (_, i) => ({
      angle: (i / steamCount) * Math.PI * 2 * 1.9,
      radius: 0.25 + (i % 7) * 0.17,
      phase: (i * 0.17) % 1,
      speed: 0.42 + (i % 4) * 0.1,
    }));
    const steamGeo = new THREE.BufferGeometry();
    steamGeo.setAttribute('position', new THREE.BufferAttribute(steamPositions, 3));
    const steamMat = new THREE.PointsMaterial({
      color: '#FAF6EE',
      size: 0.1,
      transparent: true,
      opacity: 0,
      depthWrite: false,
    });
    const steamPoints = new THREE.Points(steamGeo, steamMat);
    steamPoints.position.set(0, 0.18, 0.25);
    scene.add(steamPoints);

    // Rising Oven Sparks
    const emberCount = 38;
    const emberPositions = new Float32Array(emberCount * 3);
    const emberMeta = Array.from({ length: emberCount }, (_, i) => ({
      angle: (i / emberCount) * Math.PI * 2 * 2.1,
      radius: 0.55 + (i % 6) * 0.22,
      phase: (i * 0.19) % 1,
      speed: 0.45 + (i % 4) * 0.14,
    }));
    const emberGeo = new THREE.BufferGeometry();
    emberGeo.setAttribute('position', new THREE.BufferAttribute(emberPositions, 3));
    const emberMat = new THREE.PointsMaterial({
      color: '#FF9240',
      size: 0.075,
      transparent: true,
      opacity: 0.68,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const emberPoints = new THREE.Points(emberGeo, emberMat);
    emberPoints.position.set(0, 0.2, -3.4);
    scene.add(emberPoints);

    // Scratch Helpers
    const dummyObj = new THREE.Object3D();
    const targetCamPos = new THREE.Vector3();
    const targetLookAt = new THREE.Vector3(0, 0.45, -0.4);
    const currentLookAt = new THREE.Vector3(0, 0.45, -0.4);

    const updateSize = () => {
      const rect = canvas.getBoundingClientRect();
      const w = Math.max(1, Math.floor(rect.width));
      const h = Math.max(1, Math.floor(rect.height));
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    updateSize();
    const resizeObserver = new ResizeObserver(updateSize);
    resizeObserver.observe(canvas);

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setWebglFallback(true);
    };
    canvas.addEventListener('webglcontextlost', handleContextLost);

    // 7-Stage Timers ending with classic Logo Reveal
    const tLogo = window.setTimeout(() => setShowLogo(true), 7350);
    const tDone = window.setTimeout(() => onFinishRef.current(), 8850);

    let rafId = 0;
    let disposed = false;
    const clock = new THREE.Clock();

    const renderFrame = () => {
      if (disposed) return;
      const dt = Math.min(clock.getDelta(), 0.05);
      const t = clock.elapsedTime;

      // STAGE 1 (0.0s - 1.35s): Hand-Tossed Dough with 3D Hands
      if (t < 1.35) {
        const tossCycle = t < 0.95 ? Math.abs(Math.sin((t / 0.95) * Math.PI * 2)) : 0;
        const settle = THREE.MathUtils.clamp((t - 0.95) / 0.4, 0, 1);
        const handLift = Math.sin(t * 10) * 0.14;

        leftHand.visible = true;
        rightHand.visible = true;
        const handRetreat = settle * 3.4;
        leftHand.position.set(-0.82 - handRetreat, 0.58 + handLift - settle * 1.1, 0.42);
        rightHand.position.set(0.82 + handRetreat, 0.58 + handLift - settle * 1.1, 0.42);
        leftHand.rotation.z = -0.18 + handLift * 0.6;
        rightHand.rotation.z = 0.18 - handLift * 0.6;

        const stretch = THREE.MathUtils.lerp(0.32, 1.0, THREE.MathUtils.clamp(t / 1.0, 0, 1));
        doughMesh.scale.set(stretch, 1, stretch);
        pizzaGroup.position.y = THREE.MathUtils.lerp(0.85 + tossCycle * 1.15, 0.01, settle);
        pizzaGroup.rotation.y += dt * (3.6 - settle * 3.0);
        pizzaGroup.rotation.x = tossCycle * 0.12;
      } else {
        leftHand.visible = false;
        rightHand.visible = false;
        doughMesh.scale.set(1, 1, 1);
        pizzaGroup.position.y = 0.01;
        pizzaGroup.rotation.x = 0;
      }

      // Flour Dust
      const flourAlpha = THREE.MathUtils.clamp(1 - (t - 0.85) / 0.8, 0, 1);
      flourInst.visible = flourAlpha > 0.02;
      if (flourInst.visible) {
        flourMat.opacity = flourAlpha * 0.72;
        for (let i = 0; i < flourCount; i++) {
          const s = flourSeeds[i];
          const fall = Math.max(0.08, s.startY - t * s.speed);
          dummyObj.position.set(Math.cos(s.angle) * s.radius, fall, Math.sin(s.angle) * s.radius);
          dummyObj.scale.setScalar(Math.max(0.01, flourAlpha * 0.9));
          dummyObj.updateMatrix();
          flourInst.setMatrixAt(i, dummyObj.matrix);
        }
        flourInst.instanceMatrix.needsUpdate = true;
      }

      // STAGE 2 (1.35s - 2.40s): Apply Sauces
      if (t >= 1.35 && t < 2.48) {
        ladleGroup.visible = true;
        const ladleProgress = THREE.MathUtils.clamp((t - 1.35) / 0.88, 0, 1);
        const exitProgress = THREE.MathUtils.clamp((t - 2.22) / 0.26, 0, 1);
        const spiralAngle = ladleProgress * Math.PI * 3.6;
        const spiralRadius = THREE.MathUtils.lerp(0.88, 0.12, ladleProgress);

        ladleGroup.position.set(
          Math.cos(spiralAngle) * spiralRadius + exitProgress * 3.5,
          0.92 + exitProgress * 1.4,
          Math.sin(spiralAngle) * spiralRadius
        );
        ladleGroup.rotation.z = Math.sin(spiralAngle) * 0.16;
        saucePourStream.visible = ladleProgress < 0.92;
      } else {
        ladleGroup.visible = false;
      }

      const sauceProgress = THREE.MathUtils.clamp((t - 1.42) / 0.82, 0, 1);
      const sauceEase = 1 - Math.pow(1 - sauceProgress, 2.5);
      sauceMesh.visible = sauceProgress > 0;
      sauceMesh.scale.set(Math.max(0.001, sauceEase), 1, Math.max(0.001, sauceEase));

      // STAGE 3 (2.40s - 3.45s): Veggies
      veggieItems.forEach((item) => {
        const localT = t - item.delay;
        if (localT <= 0) {
          item.mesh.visible = false;
          return;
        }
        item.mesh.visible = true;
        const fallT = THREE.MathUtils.clamp(localT / 0.35, 0, 1);
        const ease = 1 - Math.pow(1 - fallT, 2.2);
        const bounce =
          fallT >= 1
            ? Math.exp(-(localT - 0.35) * 10) * Math.abs(Math.sin((localT - 0.35) * 18)) * 0.12
            : 0;
        item.mesh.position.y = THREE.MathUtils.lerp(3.1, item.baseY, ease) + bounce;
        item.mesh.rotation.z = (1 - ease) * 0.8;
      });

      // STAGE 4 (3.45s - 4.55s): Realistic Cheese Blanket + Oven Melt
      const bakeProgress = THREE.MathUtils.clamp((t - 4.95) / 1.0, 0, 1);
      const meltSpread = 1 + bakeProgress * 0.22;
      const meltSquash = 1 - bakeProgress * 0.35;

      cheesePuddleMat.color.lerpColors(rawCheeseColor, meltedCheeseColor, bakeProgress);
      cheesePuddleMat.roughness = THREE.MathUtils.lerp(0.42, 0.14, bakeProgress);
      cheesePuddleMat.clearcoat = THREE.MathUtils.lerp(0.22, 0.78, bakeProgress);
      shredMat.color.lerpColors(rawCheeseColor, meltedCheeseColor, bakeProgress);
      shredMat.roughness = THREE.MathUtils.lerp(0.36, 0.14, bakeProgress);

      if (t >= 3.45) {
        shredInst.visible = true;
        for (let i = 0; i < shredCount; i++) {
          const s = shredSeeds[i];
          const localT = t - s.delay;
          if (localT <= 0) {
            dummyObj.scale.setScalar(0.0001);
          } else {
            const drop = THREE.MathUtils.clamp(localT / 0.34, 0, 1);
            const ease = 1 - Math.pow(1 - drop, 2);
            dummyObj.position.set(s.x, THREE.MathUtils.lerp(3.2, 0.148, ease), s.z);
            dummyObj.rotation.set(0, s.rotY, (1 - ease) * 0.65);
            dummyObj.scale.set(
              s.scale * meltSpread,
              s.scale * meltSquash,
              s.scale * meltSpread
            );
          }
          dummyObj.updateMatrix();
          shredInst.setMatrixAt(i, dummyObj.matrix);
        }
        shredInst.instanceMatrix.needsUpdate = true;
      } else {
        shredInst.visible = false;
      }

      cheesePuddles.forEach(({ mesh, spec }) => {
        const localT = t - spec.delay;
        if (localT <= 0) {
          mesh.visible = false;
          return;
        }
        mesh.visible = true;
        const dropT = THREE.MathUtils.clamp(localT / 0.36, 0, 1);
        const bounce = dropT < 1 ? 1 - Math.pow(1 - dropT, 2) : 1;
        const impactBounce =
          dropT >= 1
            ? Math.exp(-(localT - 0.36) * 10) * Math.abs(Math.sin((localT - 0.36) * 16)) * 0.08
            : 0;
        mesh.position.y = THREE.MathUtils.lerp(3.2, 0.138, bounce) + impactBounce;
        mesh.scale.set(meltSpread, meltSquash, meltSpread);
      });

      cheeseBubbleInst.visible = bakeProgress > 0.25;
      if (cheeseBubbleInst.visible) {
        const bubbleGrow = THREE.MathUtils.clamp((bakeProgress - 0.25) / 0.65, 0, 1);
        for (let i = 0; i < cheeseBubbleCount; i++) {
          const b = cheeseBubbleSpecs[i];
          dummyObj.position.set(b.x, 0.155, b.z);
          dummyObj.rotation.set(0, 0, 0);
          dummyObj.scale.set(b.size * bubbleGrow, b.size * 0.45 * bubbleGrow, b.size * bubbleGrow);
          dummyObj.updateMatrix();
          cheeseBubbleInst.setMatrixAt(i, dummyObj.matrix);
        }
        cheeseBubbleInst.instanceMatrix.needsUpdate = true;
      }

      // STAGE 5 (4.55s - 6.00s): Slide Into Wood-Fired Oven & Bake
      let peelZ = 0;
      let peelY = 0;
      if (t >= 4.55 && t < 5.05) {
        const inT = THREE.MathUtils.clamp((t - 4.55) / 0.5, 0, 1);
        const ease = 1 - Math.pow(1 - inT, 3);
        peelZ = THREE.MathUtils.lerp(0, -3.15, ease);
        peelY = Math.sin(ease * Math.PI) * 0.22;
      } else if (t >= 5.05 && t < 5.75) {
        peelZ = -3.15;
        peelY = 0.04;
      } else if (t >= 5.75) {
        const outT = THREE.MathUtils.clamp((t - 5.75) / 0.55, 0, 1);
        const ease = 1 - Math.pow(1 - outT, 3);
        peelZ = THREE.MathUtils.lerp(-3.15, 0.28, ease);
        peelY = Math.sin(ease * Math.PI) * 0.18;
      }
      peelCarrier.position.set(0, peelY, peelZ);

      doughMat.color.lerpColors(rawCrustColor, bakedCrustColor, bakeProgress);
      doughMat.roughness = THREE.MathUtils.lerp(0.8, 0.52, bakeProgress);

      blisterInst.visible = bakeProgress > 0.08;
      if (blisterInst.visible) {
        const bScale = THREE.MathUtils.clamp((bakeProgress - 0.08) / 0.75, 0, 1);
        for (let i = 0; i < blisterCount; i++) {
          const b = blisterSpecs[i];
          dummyObj.position.set(Math.cos(b.angle) * b.radius, b.y, Math.sin(b.angle) * b.radius);
          dummyObj.rotation.set(0, 0, 0);
          dummyObj.scale.set(b.size * bScale, b.size * 0.42 * bScale, b.size * bScale);
          dummyObj.updateMatrix();
          blisterInst.setMatrixAt(i, dummyObj.matrix);
        }
        blisterInst.instanceMatrix.needsUpdate = true;
      }

      // STAGE 6 (6.00s - 7.35s): Perfect Pizza Made (Slice Cuts & Rising Steam)
      const isStage6Plus = t >= 6.0;
      sliceCutsGroup.visible = isStage6Plus;
      if (isStage6Plus) {
        pizzaGroup.rotation.y += dt * 0.48;
      }

      steamMat.opacity = isStage6Plus ? THREE.MathUtils.clamp((t - 6.0) / 0.45, 0, 1) * 0.38 : 0;
      const steamArr = steamGeo.attributes.position.array as Float32Array;
      for (let i = 0; i < steamCount; i++) {
        const sm = steamMeta[i];
        const cycle = (sm.phase + t * sm.speed) % 1;
        steamArr[i * 3] = Math.cos(sm.angle + t * 0.6) * (sm.radius + cycle * 0.25);
        steamArr[i * 3 + 1] = cycle * 1.4;
        steamArr[i * 3 + 2] = Math.sin(sm.angle + t * 0.6) * (sm.radius + cycle * 0.25);
      }
      steamGeo.attributes.position.needsUpdate = true;

      // Oven Flames & Sparks
      const fireSurge = t >= 4.55 && t <= 6.0 ? 5.0 : 1.9;
      fireLight.intensity = fireSurge + Math.sin(t * 16) * 0.6;
      flameCones.forEach((cone, idx) => {
        cone.scale.y =
          0.75 + Math.sin(t * 14 + idx * 1.3) * 0.28 + (t >= 4.6 && t <= 6.0 ? 0.35 : 0);
      });

      const posArr = emberGeo.attributes.position.array as Float32Array;
      for (let i = 0; i < emberCount; i++) {
        const m = emberMeta[i];
        const cycle = (m.phase + t * m.speed) % 1;
        posArr[i * 3] = Math.cos(m.angle + t * 0.4) * m.radius;
        posArr[i * 3 + 1] = cycle * 2.4;
        posArr[i * 3 + 2] = Math.sin(m.angle + t * 0.4) * m.radius;
      }
      emberGeo.attributes.position.needsUpdate = true;

      // Smooth 3D Camera Tracking
      if (t < 1.35) {
        targetCamPos.set(0, 2.7, 5.9);
        targetLookAt.set(0, 0.75, 0);
      } else if (t < 4.55) {
        targetCamPos.set(0, 4.35, 4.65);
        targetLookAt.set(0, 0.1, -0.2);
      } else if (t < 5.95) {
        targetCamPos.set(1.85, 2.15, 3.85);
        targetLookAt.set(0, 0.45, -2.15);
      } else if (t < 7.35) {
        targetCamPos.set(0, 3.25, 4.55);
        targetLookAt.set(0, 0.25, 0.25);
      } else {
        targetCamPos.set(0, 3.3, 5.65);
        targetLookAt.set(0, 0.35, -0.45);
      }

      camera.position.x = THREE.MathUtils.damp(camera.position.x, targetCamPos.x, 3.8, dt);
      camera.position.y = THREE.MathUtils.damp(camera.position.y, targetCamPos.y, 3.8, dt);
      camera.position.z = THREE.MathUtils.damp(camera.position.z, targetCamPos.z, 3.8, dt);
      currentLookAt.x = THREE.MathUtils.damp(currentLookAt.x, targetLookAt.x, 3.8, dt);
      currentLookAt.y = THREE.MathUtils.damp(currentLookAt.y, targetLookAt.y, 3.8, dt);
      currentLookAt.z = THREE.MathUtils.damp(currentLookAt.z, targetLookAt.z, 3.8, dt);
      camera.lookAt(currentLookAt);

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        const gl = renderer.getContext();
        gl.finish();
        window.setTimeout(() => {
          if (!disposed) rafId = window.requestAnimationFrame(renderFrame);
        }, 32);
      } else {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    rafId = window.requestAnimationFrame(renderFrame);

    return () => {
      disposed = true;
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(tLogo);
      window.clearTimeout(tDone);
      resizeObserver.disconnect();
      canvas.removeEventListener('webglcontextlost', handleContextLost);

      scene.traverse((obj) => {
        if ((obj as THREE.Mesh).isMesh || (obj as THREE.Points).isPoints) {
          const renderable = obj as THREE.Mesh;
          renderable.geometry?.dispose();
          const mat = renderable.material;
          if (Array.isArray(mat)) {
            mat.forEach((m) => m.dispose());
          } else {
            mat?.dispose();
          }
        }
      });
      woodTex.dispose();
      brickTex.dispose();
      doughTex.dispose();
      sauceTex.dispose();
      cheeseTex.dispose();
      envRT.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div className="relative w-full h-full bg-[#120E0C] overflow-hidden">
      {!webglFallback ? (
        <canvas
          ref={canvasRef}
          className="w-full h-full block"
          aria-label="3D wood-fired pizza crafting opening animation"
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center">
          <div className="w-56 h-56 rounded-full bg-[#B82925] border-8 border-[#E0B45C] flex items-center justify-center shadow-2xl">
            <span className="font-serif italic text-2xl font-bold text-white">Neopolitan</span>
          </div>
        </div>
      )}

      {/* Stage 7: Classic Centered Gold-Framed Emblem Logo Reveal */}
      <AnimatePresence>
        {showLogo && (
          <motion.div
            initial={{ opacity: 0, scale: 0.72, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 1.04 }}
            transition={{ type: 'spring', stiffness: 250, damping: 20 }}
            className="pointer-events-none fixed inset-0 flex items-center justify-center px-4 z-10"
          >
            <div className="rounded-3xl bg-[#120E0C] border-2 border-[#E0B45C] px-8 py-6 shadow-[0_18px_60px_rgba(0,0,0,0.82)]">
              <img
                src={BRAND_ASSETS.logoCrest}
                alt="Neopolitan Pizza wood-fired emblem"
                className="h-24 sm:h-28 w-auto mx-auto object-contain"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
