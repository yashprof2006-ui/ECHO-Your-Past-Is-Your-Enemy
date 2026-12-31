
import * as THREE from 'three';
import './style.css';

// ============================================
// ECHO PROTOCOL — FOUR LEVELS
// ============================================

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x050914);
scene.fog = new THREE.Fog(0x050914, 18, 48);

const camera = new THREE.PerspectiveCamera(
  65, window.innerWidth / window.innerHeight, 0.1, 100
);


const renderer = new THREE.WebGLRenderer({
  antialias: true,
  powerPreference: 'high-performance'
});

renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.15;
renderer.outputColorSpace = THREE.SRGBColorSpace;

document.body.appendChild(renderer.domElement);


// ============================================
// LIGHTING
// ============================================


// ============================================
// REALISTIC SCI-FI LIGHTING
// ============================================

scene.add(new THREE.AmbientLight(0x8298b8, 1.1));

const blueLight = new THREE.PointLight(0x00ccff, 45, 32);
blueLight.position.set(0, 5, 0);
scene.add(blueLight);

const purpleLight = new THREE.PointLight(0x8833ff, 35, 28);
purpleLight.position.set(-7, 3, -8);
scene.add(purpleLight);

const whiteLight = new THREE.DirectionalLight(0xddeeff, 2.5);
whiteLight.position.set(5, 12, 8);
whiteLight.castShadow = true;
whiteLight.shadow.mapSize.set(1024, 1024);
whiteLight.shadow.camera.left = -18;
whiteLight.shadow.camera.right = 18;
whiteLight.shadow.camera.top = 18;
whiteLight.shadow.camera.bottom = -18;
whiteLight.shadow.bias = -0.0005;
scene.add(whiteLight);

// Extra cyan light near the exit
const exitLight = new THREE.PointLight(0x00eaff, 25, 12);
exitLight.position.set(0, 3, -12);
scene.add(exitLight);

// Soft magenta light on the left side
const accentLight = new THREE.PointLight(0xff36bd, 18, 14);
accentLight.position.set(-9, 2, 2);
scene.add(accentLight);


// ============================================
// FLOOR AND WALLS
// ============================================

const floor = new THREE.Mesh(
  new THREE.PlaneGeometry(30, 30),
  new THREE.MeshStandardMaterial({
    color: 0x172338,
    metalness: 0.85,
    roughness: 0.22,
    envMapIntensity: 1
  })
);
floor.rotation.x = -Math.PI / 2;
floor.receiveShadow = true;
scene.add(floor);

const grid = new THREE.GridHelper(30, 30, 0x00cfff, 0x16436b);
grid.position.y = 0.025;
scene.add(grid);

const wallMaterial = new THREE.MeshStandardMaterial({
  color: 0x17243a,
  metalness: 0.8,
  roughness: 0.3
});

function createWall(x, y, z, w, h, d) {
  const wall = new THREE.Mesh(
    new THREE.BoxGeometry(w, h, d),
    wallMaterial
  );
 wall.position.set(x, y, z);
wall.castShadow = true;
wall.receiveShadow = true;
scene.add(wall);
}

createWall(0, 2, -15, 30, 4, 0.5);
createWall(0, 2, 15, 30, 4, 0.5);
createWall(-15, 2, 0, 0.5, 4, 30);
createWall(15, 2, 0, 0.5, 4, 30);

function neonLine(x, y, z, width, color) {
  const line = new THREE.Mesh(
    new THREE.BoxGeometry(width, 0.06, 0.08),
    new THREE.MeshBasicMaterial({ color })
  );
  line.position.set(x, y, z);
  scene.add(line);
}

neonLine(0, 3.8, -14.7, 29, 0x00dfff);
neonLine(0, 3.8, 14.7, 29, 0x8833ff);

// ============================================
// FUTURISTIC FLOATING PARTICLES
// ============================================

const atmosphere = new THREE.Group();

const particleCount = 180;
const particlePositions = [];

for (let i = 0; i < particleCount; i++) {
  particlePositions.push(
    (Math.random() - 0.5) * 27,
    Math.random() * 4 + 0.3,
    (Math.random() - 0.5) * 27
  );
}

const particleGeometry = new THREE.BufferGeometry();

particleGeometry.setAttribute(
  'position',
  new THREE.Float32BufferAttribute(particlePositions, 3)
);

const particleMaterial = new THREE.PointsMaterial({
  color: 0x00dfff,
  size: 0.055,
  transparent: true,
  opacity: 0.7,
  sizeAttenuation: true
});

const particles = new THREE.Points(
  particleGeometry,
  particleMaterial
);

atmosphere.add(particles);
scene.add(atmosphere);

// ============================================
// FUTURISTIC FACILITY PILLARS
// ============================================

const facilityPillars = new THREE.Group();

function createPillar(x, z) {
  const pillar = new THREE.Group();

  // Main metallic pillar
  const body = new THREE.Mesh(
    new THREE.BoxGeometry(0.65, 4.5, 0.65),
    new THREE.MeshStandardMaterial({
      color: 0x182638,
      metalness: 0.85,
      roughness: 0.3
    })
  );

  body.position.y = 2.25;
  body.castShadow = true;
  body.receiveShadow = true;
  pillar.add(body);

  // Glowing cyan strip
  const strip = new THREE.Mesh(
    new THREE.BoxGeometry(0.07, 3.8, 0.69),
    new THREE.MeshBasicMaterial({
  color: 0x00dfff,
  transparent: true,
  opacity: 0.9
})
  );

  strip.position.set(0, 2.25, 0);
  pillar.add(strip);

  // Top light
  const topLight = new THREE.Mesh(
    new THREE.BoxGeometry(0.85, 0.12, 0.85),
    new THREE.MeshBasicMaterial({
      color: 0x00dfff
    })
  );

  topLight.position.y = 4.45;
  pillar.add(topLight);

  pillar.position.set(x, 0, z);
  facilityPillars.add(pillar);
}

// Pillars along both sides of the facility
[-11, -4, 4, 11].forEach(z => {
  createPillar(-12.5, z);
  createPillar(12.5, z);
});

scene.add(facilityPillars);


// ============================================
// FUTURISTIC CEILING LIGHTS
// ============================================

const ceilingLights = new THREE.Group();

for (let z = -12; z <= 12; z += 8) {
  const lightPanel = new THREE.Mesh(
    new THREE.BoxGeometry(5, 0.12, 0.7),
    new THREE.MeshBasicMaterial({
      color: 0x00dfff
    })
  );

  lightPanel.position.set(0, 5.2, z);
  ceilingLights.add(lightPanel);
}

scene.add(ceilingLights);

// ============================================
// NEON FLOOR GUIDANCE SYSTEM
// ============================================

const floorGuides = new THREE.Group();

const guideMaterial = new THREE.MeshStandardMaterial({
  color: 0x00dfff,
  emissive: 0x00aacc,
  emissiveIntensity: 2,
  metalness: 0.5,
  roughness: 0.3
});

// Long strips along both sides
[-10.5, 10.5].forEach(x => {
  const strip = new THREE.Mesh(
    new THREE.BoxGeometry(0.07, 0.035, 27),
    guideMaterial
  );

  strip.position.set(x, 0.04, 0);
  floorGuides.add(strip);
});

// Small cross markings on the floor
for (let z = -12; z <= 12; z += 4) {
  [-10.5, 10.5].forEach(x => {
    const marker = new THREE.Mesh(
      new THREE.BoxGeometry(0.5, 0.035, 0.07),
      guideMaterial
    );

    marker.position.set(x, 0.045, z);
    floorGuides.add(marker);
  });
}

scene.add(floorGuides);


const ceilingLightMaterials = [];

ceilingLights.children.forEach(light => {
  ceilingLightMaterials.push(light.material);
});





// ============================================
// PLAYER
// ============================================

const player = new THREE.Group();

const suitMaterial = new THREE.MeshStandardMaterial({
  color: 0x183c5c,
  metalness: 0.8,
  roughness: 0.25,
  emissive: 0x003355,
  emissiveIntensity: 1
});

const glowMaterial = new THREE.MeshStandardMaterial({
  color: 0x00dfff,
  emissive: 0x00aaff,
  emissiveIntensity: 3
});

const darkMaterial = new THREE.MeshStandardMaterial({
  color: 0x101c2d,
  metalness: 0.9,
  roughness: 0.2
});

function playerPart(w, h, d, x, y, z, material) {
  const mesh = new THREE.Mesh(
    new THREE.BoxGeometry(w, h, d),
    material
  );
  mesh.position.set(x, y, z);
  player.add(mesh);
}

playerPart(0.75, 0.9, 0.4, 0, 1.15, 0, suitMaterial);
playerPart(0.13, 0.13, 0.13, 0, 1.2, 0.22, glowMaterial);
playerPart(0.56, 0.56, 0.45, 0, 1.85, 0, darkMaterial);
playerPart(0.36, 0.12, 0.08, 0, 1.88, 0.245, glowMaterial);

playerPart(0.25, 0.3, 0.3, -0.5, 1.35, 0, darkMaterial);
playerPart(0.25, 0.3, 0.3, 0.5, 1.35, 0, darkMaterial);
playerPart(0.2, 0.65, 0.22, -0.5, 0.9, 0, suitMaterial);
playerPart(0.2, 0.65, 0.22, 0.5, 0.9, 0, suitMaterial);
playerPart(0.25, 0.55, 0.3, -0.2, 0.38, 0, darkMaterial);
playerPart(0.25, 0.55, 0.3, 0.2, 0.38, 0, darkMaterial);
playerPart(0.28, 0.12, 0.38, -0.2, 0.1, 0.04, glowMaterial);
playerPart(0.28, 0.12, 0.38, 0.2, 0.1, 0.04, glowMaterial);


// ============================================
// ROBOT GLOWING EYES
// ============================================

const robotEyes = [];

[-0.17, 0.17].forEach(x => {
  const eye = new THREE.Mesh(
    new THREE.SphereGeometry(0.055, 12, 12),
    new THREE.MeshBasicMaterial({
      color: 0xffffff
    })
  );

  eye.position.set(x, 2.35, 0.55);
  player.add(eye);
  robotEyes.push(eye);
});

// ============================================
// ROBOT CHEST ENERGY REACTOR
// ============================================

const chestReactor = new THREE.Mesh(
  new THREE.CircleGeometry(0.16, 24),
  new THREE.MeshBasicMaterial({
    color: 0x00ffff,
    side: THREE.DoubleSide
  })
);

chestReactor.position.set(0, 1.65, 0.38);
player.add(chestReactor);

player.position.set(0, 0, 9);
scene.add(player);



// ============================================
// PLAYER VISUAL EFFECTS
// ============================================

// Enable shadows on every robot part
player.traverse(object => {
  if (object.isMesh) {
    object.castShadow = true;
    object.receiveShadow = true;
  }
});

// Soft cyan light underneath the robot
const playerGlow = new THREE.PointLight(0x00dfff, 5, 4);
playerGlow.position.set(0, 0.5, 0);
player.add(playerGlow);

// ============================================
// EXIT DOOR
// ============================================

const door = new THREE.Group();

const doorFrameMaterial = new THREE.MeshStandardMaterial({
  color: 0x182b45,
  metalness: 0.8,
  emissive: 0x001122,
  emissiveIntensity: 0.5
});

const doorFrame = new THREE.Mesh(
  new THREE.BoxGeometry(3, 3.5, 0.35),
  doorFrameMaterial
);
doorFrame.position.y = 1.75;
door.add(doorFrame);

const doorGlow = new THREE.Mesh(
  new THREE.BoxGeometry(2.2, 2.8, 0.08),
  new THREE.MeshBasicMaterial({
    color: 0x00dfff,
    transparent: true,
    opacity: 0.65
  })
);
doorGlow.position.set(0, 1.75, 0.22);
door.add(doorGlow);

// ============================================
// HOLOGRAPHIC EXIT PORTAL
// ============================================

// Outer energy ring
const portalRing = new THREE.Mesh(
  new THREE.TorusGeometry(1.25, 0.045, 12, 64),
  new THREE.MeshBasicMaterial({
    color: 0x00dfff,
    transparent: true,
    opacity: 0.9
  })
);

portalRing.position.set(0, 1.75, 0.32);
door.add(portalRing);

// Inner energy ring
const portalInnerRing = new THREE.Mesh(
  new THREE.TorusGeometry(0.95, 0.025, 10, 64),
  new THREE.MeshBasicMaterial({
    color: 0x8833ff,
    transparent: true,
    opacity: 0.8
  })
);

portalInnerRing.position.set(0, 1.75, 0.34);
door.add(portalInnerRing);

// Portal center glow
const portalCore = new THREE.Mesh(
  new THREE.CircleGeometry(0.78, 48),
  new THREE.MeshBasicMaterial({
    color: 0x00aaff,
    transparent: true,
    opacity: 0.12,
    side: THREE.DoubleSide,
    depthWrite: false
  })
);

portalCore.position.set(0, 1.75, 0.30);
door.add(portalCore);
// Animated energy ripple around the portal
const portalRipple = new THREE.Mesh(
  new THREE.TorusGeometry(1.5, 0.035, 8, 64),
  new THREE.MeshBasicMaterial({
    color: 0x00dfff,
    transparent: true,
    opacity: 0.5
  })
);

portalRipple.position.set(0, 1.75, 0.38);
door.add(portalRipple);

// Flowing energy particles inside the portal
const portalParticleCount = 45;
const portalParticlePositions = new Float32Array(portalParticleCount * 3);
const portalParticleData = [];

for (let i = 0; i < portalParticleCount; i++) {
  const angle = Math.random() * Math.PI * 2;
  const radius = Math.random() * 0.75;

  portalParticleData.push({
    angle,
    radius,
    speed: 0.25 + Math.random() * 0.6
  });

  portalParticlePositions[i * 3] =
    Math.cos(angle) * radius;

  portalParticlePositions[i * 3 + 1] =
    1.75 + Math.sin(angle) * radius;

  portalParticlePositions[i * 3 + 2] = 0.42;
}

const portalParticleGeometry = new THREE.BufferGeometry();

portalParticleGeometry.setAttribute(
  'position',
  new THREE.BufferAttribute(portalParticlePositions, 3)
);

const portalParticleMaterial = new THREE.PointsMaterial({
  color: 0x66eeff,
  size: 0.055,
  transparent: true,
  opacity: 0.9,
  depthWrite: false
});

const portalParticles = new THREE.Points(
  portalParticleGeometry,
  portalParticleMaterial
);

door.add(portalParticles);


door.position.set(0, 0, -14.4);
scene.add(door);

// ============================================
// HUD
// ============================================

const hud = document.createElement('div');
hud.id = 'hud';

hud.innerHTML = `
  <div class="logo">ECHO <span>PROTOCOL</span></div>
  <div class="mission">MISSION 01 — FIRST MEMORY</div>
  <div class="status">SYSTEM STATUS: <span>ONLINE</span></div>

  <div id="game-timer" style="
    position:absolute;top:85px;right:40px;
    color:#00eaff;font-size:16px;letter-spacing:2px;">
    TIME: 00:00
  </div>

  <div id="collision-counter" style="
    position:absolute;top:115px;right:40px;
    color:#ff5577;font-size:13px;letter-spacing:2px;">
    HITS: 0
  </div>

  <div class="instruction">
    WASD — MOVE<br><br>
    E — RECORD / STOP<br><br>
    R — RESET ECHOES<br><br>
    MAX ECHOES: 2
  </div>

  <div class="echo-status">
    ECHO SYSTEM: <span id="echo-state">STANDBY</span>
  </div>
`;

document.body.appendChild(hud);

const missionText = hud.querySelector('.mission');
const instructionText = hud.querySelector('.instruction');
const echoState = document.getElementById('echo-state');

// ============================================
// GAME STATE
// ============================================

const clock = new THREE.Clock();
const keys = {};
const speed = 5;

let gameStarted = false;
let isPaused = false;
let pauseStartTime = 0;
let pauseMenu = null;

let level = 1;
let levelCompleted = false;
let doorUnlocked = false;

let levelStartTime = 0;
let levelElapsed = 0;
let laserHits = 0;
let currentScore = 0;

let totalScore = 0;
let totalTime = 0;
let totalLaserHits = 0;
let levelScores = [];

let isRecording = false;
let recordedPath = [];
let recordStartTime = 0;
let echoes = [];

const MAX_ECHOES = 2;
const MAX_RECORDING_TIME = 12;

let plates = [];
let lasers = [];
let securityCameras = [];

// LEVEL 04
let energyPlatform = null;
let doorOpenTimer = 0;
const DOOR_OPEN_DURATION = 10;

let playerFrozenUntil = 0;
let energyContactActive = false;

// ============================================
// LEVEL 02 DECORATIONS
// ============================================

const levelDecorations = new THREE.Group();
scene.add(levelDecorations);

function createLevelTwoEnvironment() {
  levelDecorations.clear();

  if (level !== 2) return;

  const pillarMaterial = new THREE.MeshStandardMaterial({
    color: 0x182b46,
    metalness: 0.9,
    roughness: 0.25,
    emissive: 0x071a35
  });

  const cyanMaterial = new THREE.MeshBasicMaterial({
    color: 0x00eaff
  });

  const redMaterial = new THREE.MeshBasicMaterial({
    color: 0xff2244
  });

  for (let z = -11; z <= 9; z += 5) {
    for (const x of [-12, 12]) {
      const pillar = new THREE.Mesh(
        new THREE.BoxGeometry(0.8, 3.5, 0.8),
        pillarMaterial
      );

      pillar.position.set(x, 1.75, z);
      levelDecorations.add(pillar);

      const strip = new THREE.Mesh(
        new THREE.BoxGeometry(0.85, 0.08, 0.85),
        cyanMaterial
      );

      strip.position.set(x, 2.8, z);
      levelDecorations.add(strip);
    }
  }

  for (const z of [3, -3, -9]) {
    const warningLight = new THREE.Mesh(
      new THREE.BoxGeometry(3, 0.08, 0.08),
      redMaterial
    );

    warningLight.position.set(0, 3.5, z);
    levelDecorations.add(warningLight);
  }

  for (const z of [-2, -7, -12]) {
    for (const x of [-9, 9]) {
      const marking = new THREE.Mesh(
        new THREE.BoxGeometry(2, 0.035, 0.12),
        cyanMaterial
      );

      marking.position.set(x, 0.05, z);
      levelDecorations.add(marking);
    }
  }

  for (const x of [-14.5, 14.5]) {
    const panel = new THREE.Mesh(
      new THREE.BoxGeometry(0.15, 1.5, 1),
      pillarMaterial
    );

    panel.position.set(x, 1.5, -7);
    levelDecorations.add(panel);

    const screen = new THREE.Mesh(
      new THREE.BoxGeometry(0.18, 0.7, 0.55),
      cyanMaterial
    );

    screen.position.set(x * 0.995, 1.7, -7);
    levelDecorations.add(screen);
  }
}

// ============================================
// SOUND ENGINE
// ============================================

let audioContext = null;
let ambientStarted = false;

function initializeAudio() {
  if (audioContext) return;

  audioContext = new (
    window.AudioContext || window.webkitAudioContext
  )();

  if (audioContext.state === 'suspended') {
    audioContext.resume();
  }
}

function playSound(frequency, duration, type = 'sine', volume = 0.12) {
  if (!audioContext) return;

  const oscillator = audioContext.createOscillator();
  const gain = audioContext.createGain();

  oscillator.type = type;
  oscillator.frequency.setValueAtTime(
    frequency, audioContext.currentTime
  );

  gain.gain.setValueAtTime(volume, audioContext.currentTime);
  gain.gain.exponentialRampToValueAtTime(
    0.001,
    audioContext.currentTime + duration
  );

  oscillator.connect(gain);
  gain.connect(audioContext.destination);

  oscillator.start();
  oscillator.stop(audioContext.currentTime + duration);
}

function startAmbientSound() {
  if (!audioContext || ambientStarted) return;

  ambientStarted = true;

  const oscillator = audioContext.createOscillator();
  const gain = audioContext.createGain();

  oscillator.type = 'sine';
  oscillator.frequency.value = 55;
  gain.gain.value = 0.025;

  oscillator.connect(gain);
  gain.connect(audioContext.destination);
  oscillator.start();
}

function soundRecordStart() {
  playSound(500, 0.12, 'sine', 0.15);
  setTimeout(() => playSound(850, 0.18, 'sine', 0.12), 120);
}

function soundEchoCreated() {
  playSound(650, 0.2, 'sine', 0.15);
  setTimeout(() => playSound(950, 0.3, 'sine', 0.12), 150);
}

function soundLaserHit() {
  playSound(180, 0.35, 'sawtooth', 0.2);
  setTimeout(() => playSound(90, 0.4, 'square', 0.12), 150);
}

function soundDoorUnlocked() {
  playSound(400, 0.2, 'sine', 0.15);
  setTimeout(() => playSound(600, 0.2, 'sine', 0.15), 180);
  setTimeout(() => playSound(900, 0.5, 'sine', 0.15), 360);
}

function soundLevelComplete() {
  playSound(500, 0.25, 'sine', 0.15);
  setTimeout(() => playSound(700, 0.25, 'sine', 0.15), 220);
  setTimeout(() => playSound(1000, 0.5, 'sine', 0.15), 440);
}

// ============================================
// PAUSE MENU
// ============================================

function createPauseMenu() {
  if (pauseMenu) return;

  pauseMenu = document.createElement('div');

  pauseMenu.style.cssText = `
    position:fixed;inset:0;z-index:250;
    display:none;flex-direction:column;
    align-items:center;justify-content:center;
    background:rgba(2,7,20,0.92);
    backdrop-filter:blur(12px);
    color:white;font-family:Arial;text-align:center;
  `;

  pauseMenu.innerHTML = `
    <div style="color:#00eaff;font-size:12px;
      letter-spacing:8px;margin-bottom:15px;">
      ECHO PROTOCOL
    </div>

    <h1 style="font-size:55px;letter-spacing:12px;
      color:#00eaff;text-shadow:0 0 25px #00aaff;">
      PAUSED
    </h1>

    <p style="color:#819dbb;letter-spacing:3px;margin:20px;">
      YOUR EXPERIMENT IS ON HOLD
    </p>

    <div style="display:flex;flex-direction:column;
      gap:15px;margin-top:25px;width:240px;">

      <button class="pause-button" id="resume-game">RESUME GAME</button>
      <button class="pause-button" id="restart-level">RESTART LEVEL</button>
      <button class="pause-button" id="main-menu">MAIN MENU</button>
    </div>
  `;

  document.body.appendChild(pauseMenu);

  pauseMenu.querySelectorAll('.pause-button').forEach(button => {
    button.style.cssText = `
      padding:15px;background:rgba(0,40,70,0.5);
      border:1px solid #00cfff;color:#00eaff;
      font-size:13px;letter-spacing:3px;cursor:pointer;
    `;
  });

  document.getElementById('resume-game').onclick = resumeGame;

  document.getElementById('restart-level').onclick = () => {
    pauseMenu.style.display = 'none';
    isPaused = false;
    setupLevel(level);
  };

  document.getElementById('main-menu').onclick = () => {
    window.location.reload();
  };
}

function pauseGame() {
  if (!gameStarted || levelCompleted || isPaused) return;

  isPaused = true;
  pauseStartTime = clock.elapsedTime;

  createPauseMenu();
  pauseMenu.style.display = 'flex';
}

function resumeGame() {
  if (!isPaused) return;

  const pausedDuration = clock.elapsedTime - pauseStartTime;

  if (isRecording) {
    recordStartTime += pausedDuration;
  }

  echoes.forEach(echo => {
    echo.startTime += pausedDuration;
  });

  levelStartTime += pausedDuration;

  isPaused = false;
  pauseMenu.style.display = 'none';
}

// ============================================
// OPENING SCREEN
// ============================================


// ============================================
// OPENING SCREEN — ECHO PROTOCOL
// ============================================

const startScreen = document.createElement('div');
startScreen.id = 'echo-start-screen';

const menuStyle = document.createElement('style');

menuStyle.textContent = `
  @keyframes echoPulse {
    0%, 100% {
      text-shadow: 0 0 15px #00cfff, 0 0 45px #0077ff;
    }
    50% {
      text-shadow: 0 0 30px #00eaff, 0 0 85px #0077ff;
    }
  }

  @keyframes echoFloat {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-9px); }
  }

  @keyframes echoScan {
    0% { transform: translateY(-100vh); }
    100% { transform: translateY(100vh); }
  }

  @keyframes echoBlink {
    50% { opacity: 0.35; }
  }

  #echo-start-screen button:hover {
    background: rgba(0,220,255,0.15) !important;
    box-shadow: 0 0 30px rgba(0,220,255,0.35);
    transform: scale(1.05);
  }

  #echo-start-screen button {
    transition: all 0.25s ease;
  }
`;

document.head.appendChild(menuStyle);

startScreen.style.cssText = `
  position:fixed;
  inset:0;
  z-index:200;
  overflow:hidden;
  display:flex;
  flex-direction:column;
  align-items:center;
  justify-content:center;
  background:
    radial-gradient(ellipse at center,
    rgba(0,90,140,0.25),transparent 55%),
    linear-gradient(135deg,#020611,#071426,#020611);
  color:white;
  font-family:Arial,sans-serif;
  text-align:center;
`;

startScreen.innerHTML = `
  <div style="
    position:absolute;inset:0;
    background-image:
      linear-gradient(rgba(0,200,255,0.035) 1px,transparent 1px),
      linear-gradient(90deg,rgba(0,200,255,0.035) 1px,transparent 1px);
    background-size:45px 45px;
    pointer-events:none;">
  </div>

  <div style="
    position:absolute;top:0;left:0;width:100%;height:2px;
    background:linear-gradient(90deg,transparent,#00eaff,transparent);
    box-shadow:0 0 15px #00eaff;
    animation:echoScan 7s linear infinite;
    pointer-events:none;">
  </div>

  <div style="
    position:absolute;top:25px;left:35px;
    color:#00dfff;font-size:11px;letter-spacing:4px;">
    ASTRA RESEARCH DIVISION
  </div>

  <div style="
    position:absolute;top:25px;right:35px;
    color:#6f91ae;font-size:10px;letter-spacing:3px;">
    EXPERIMENT 004
  </div>

  <div style="
    color:#00eaff;font-size:12px;letter-spacing:8px;
    margin-bottom:10px;animation:echoFloat 3s ease-in-out infinite;">
    A FUTURISTIC MEMORY EXPERIMENT
  </div>

  <h1 style="
    margin:0;
    font-size:clamp(75px,13vw,145px);
    letter-spacing:22px;
    color:#00eaff;
    animation:echoPulse 3s infinite;
    font-weight:800;">
    ECHO
  </h1>

  <h2 style="
    margin:0;
    font-size:clamp(19px,3vw,29px);
    letter-spacing:13px;
    color:#ffffff;">
    PROTOCOL
  </h2>

  <div style="
    width:100px;height:2px;
    margin:25px auto;
    background:#00eaff;
    box-shadow:0 0 15px #00eaff;">
  </div>

  <h3 style="
    color:#00eaff;
    font-size:15px;
    letter-spacing:5px;
    margin:0 15px 15px;">
    YOUR PAST IS YOUR ENEMY
  </h3>

  <p style="
    max-width:580px;
    padding:0 25px;
    line-height:1.9;
    color:#a8bfd8;
    font-size:14px;">
    Trapped inside an abandoned research facility,
    your only chance of survival is to control your past.
    Record your movements and create holographic echoes
    to solve puzzles, avoid security systems and escape.
  </p>

  <div style="
    display:flex;
    gap:35px;
    flex-wrap:wrap;
    justify-content:center;
    margin:25px 15px;
    color:#00dfff;
    font-size:11px;
    letter-spacing:2px;">
    <span>01 — RECORD</span>
    <span>02 — REPLAY</span>
    <span>03 — SURVIVE</span>
  </div>

  <button id="play-game" style="
    margin-top:15px;
    padding:17px 65px;
    background:rgba(0,30,55,0.65);
    border:1px solid #00eaff;
    color:#00eaff;
    font-size:15px;
    font-weight:bold;
    letter-spacing:6px;
    cursor:pointer;">
    ▶ PLAY GAME
  </button>

  <div style="
    margin-top:30px;
    color:#7793ad;
    font-size:11px;
    letter-spacing:2px;
    line-height:2;">
    WASD — MOVE &nbsp; | &nbsp; E — RECORD ECHO
    <br>
    R — RESET ECHOES &nbsp; | &nbsp; ESC — PAUSE
  </div>

  <div style="
    position:absolute;bottom:20px;
    color:#49657e;font-size:9px;letter-spacing:3px;">
    ECHO PROTOCOL // SYSTEM READY
  </div>

  <div style="
    position:absolute;bottom:20px;right:25px;
    color:#00eaff;font-size:10px;
    animation:echoBlink 2s infinite;">
    ● SYSTEM ONLINE
  </div>
`;

document.body.appendChild(startScreen);

document.getElementById('play-game').onclick = () => {
  gameStarted = true;

  initializeAudio();
  startAmbientSound();

  startScreen.style.transition = 'opacity 0.8s ease';
  startScreen.style.opacity = '0';

  setTimeout(() => {
    startScreen.remove();
  }, 800);
};


// ============================================
// PRESSURE PLATES
// ============================================

function createPlate(x, z, color) {
  const material = new THREE.MeshStandardMaterial({
    color,
    emissive: color,
    emissiveIntensity: 1.5
  });

  const mesh = new THREE.Mesh(
    new THREE.BoxGeometry(2, 0.12, 2),
    material
  );

  
mesh.position.set(x, 0.06, z);

// Glowing animated ring around each plate
const ring = new THREE.Mesh(
  new THREE.TorusGeometry(0.85, 0.035, 8, 48),
  new THREE.MeshBasicMaterial({
    color,
    transparent: true,
    opacity: 0.8
  })
);

ring.rotation.x = -Math.PI / 2;
ring.position.y = 0.09;
mesh.add(ring);

mesh.castShadow = true;
mesh.receiveShadow = true;

scene.add(mesh);


  return mesh;
}

function createLevelPlates() {
  plates.forEach(plate => scene.remove(plate));
  plates = [];

  if (level === 1) {
    plates.push(createPlate(-4, -7, 0x00ffff));
    plates.push(createPlate(0, -7, 0xaa44ff));
    plates.push(createPlate(4, -7, 0x8833ff));
  }

  else if (level === 2) {
    plates.push(createPlate(-6, -4, 0x00ffff));
    plates.push(createPlate(0, -9, 0xaa44ff));
    plates.push(createPlate(6, -4, 0x8833ff));
  }

  else if (level === 3) {
    plates.push(createPlate(-7, -10, 0x00ffff));
    plates.push(createPlate(0, -5, 0xaa44ff));
    plates.push(createPlate(7, -10, 0x8833ff));
  }

  else if (level === 4) {
    plates.push(createPlate(-8, -10, 0x00ffff));
    plates.push(createPlate(0, -5, 0xaa44ff));
    plates.push(createPlate(8, -10, 0x8833ff));
  }
}

// ============================================
// LEVEL 02 — LASER BARRIERS
// ============================================

function createLaser(z, color, phase) {
  const group = new THREE.Group();

  const beam = new THREE.Mesh(
    new THREE.BoxGeometry(11, 0.12, 0.12),
    new THREE.MeshBasicMaterial({
      color,
      transparent: true,
      opacity: 0.9
    })
  );

  group.add(beam);

  const glow = new THREE.PointLight(color, 3, 5);
  glow.position.y = 0.5;
  group.add(glow);

  group.position.set(0, 0.9, z);
  scene.add(group);

  return { group, beam, phase };
}

function createLasers() {
  lasers.forEach(laser => scene.remove(laser.group));
  lasers = [];

  if (level === 2) {
    lasers.push(createLaser(1, 0xff2244, 0));
    lasers.push(createLaser(-5, 0xff2244, 2));
    lasers.push(createLaser(-10, 0xff2244, 4));
  }
}

function updateLasers(t) {
  if (level !== 2 || levelCompleted) return;

  lasers.forEach((laser, index) => {
    laser.group.position.x =
      Math.sin(t * 1.4 + laser.phase) * 2.8;

    laser.beam.material.opacity =
      0.55 + Math.sin(t * 5 + index) * 0.25;
  });
}

function checkLaserCollision() {
  if (level !== 2 || levelCompleted) return;

  for (const laser of lasers) {
    const dx = Math.abs(
      player.position.x - laser.group.position.x
    );

    const dz = Math.abs(
      player.position.z - laser.group.position.z
    );

    if (dx < 5.5 && dz < 0.55) {
      laserHits++;

      document.getElementById('collision-counter').textContent =
        `LASER HITS: ${laserHits}`;

      soundLaserHit();
      player.position.set(0, 0, 9);
      resetEchoes();

      echoState.textContent = 'LASER HIT — TRY AGAIN';
      echoState.style.color = '#ff3355';

      return;
    }
  }
}

// ============================================
// LEVEL 03 — SECURITY CAMERAS
// ============================================

function createSecurityCamera(x, z, phase) {
  const cameraGroup = new THREE.Group();

  const body = new THREE.Mesh(
    new THREE.BoxGeometry(0.2, 0.22, 0.2),
    new THREE.MeshStandardMaterial({
      color: 0x263b55,
      metalness: 0.9,
      roughness: 0.25
    })
  );

  cameraGroup.add(body);

  const lens = new THREE.Mesh(
    new THREE.SphereGeometry(0.18, 16, 16),
    new THREE.MeshBasicMaterial({ color: 0xff1133 })
  );

  lens.position.set(0, -0.05, 0.4);
  cameraGroup.add(lens);

  const beam = new THREE.Mesh(
    new THREE.ConeGeometry(3.5, 5, 32, 1, true),
    new THREE.MeshBasicMaterial({
      color: 0xff1133,
      transparent: true,
      opacity: 0.12,
      side: THREE.DoubleSide,
      depthWrite: false
    })
  );

  beam.rotation.x = Math.PI;
  beam.position.y = -3;
  cameraGroup.add(beam);

  cameraGroup.position.set(x, 3.5, z);
  scene.add(cameraGroup);

  return {
    group: cameraGroup,
    phase
  };
}

function createSecurityCameras() {
  securityCameras.forEach(camera => {
    scene.remove(camera.group);
  });

  securityCameras = [];

  if (level === 3) {
    securityCameras.push(createSecurityCamera(-9, -3, 0));
    securityCameras.push(createSecurityCamera(9, -7, 2));
    securityCameras.push(createSecurityCamera(0, -13, 4));
  }
}

function updateSecurityCameras(t) {
  if (level !== 3 || levelCompleted) return;

  securityCameras.forEach(camera => {
    camera.group.rotation.y =
      Math.sin(t * 0.8 + camera.phase) * 0.8;
  });
}

function distanceXZ(a, b) {
  return Math.hypot(
    a.position.x - b.position.x,
    a.position.z - b.position.z
  );
}

function checkSecurityDetection() {
  if (level !== 3 || levelCompleted || doorUnlocked) return;

  const playerDetected = securityCameras.some(camera => {
    return distanceXZ(player, camera.group) < 3;
  });

  const echoDetected = echoes.some(echo => {
    return securityCameras.some(camera => {
      return distanceXZ(echo.mesh, camera.group) < 3;
    });
  });

  if (playerDetected || echoDetected) {
    laserHits++;

    soundLaserHit();
    player.position.set(0, 0, 9);
    resetEchoes();

    document.getElementById('collision-counter').textContent =
      `SECURITY ALERTS: ${laserHits}`;

    echoState.textContent = 'DETECTED — TRY AGAIN';
    echoState.style.color = '#ff2244';
  }
}

// ============================================
// LEVEL 04 — PARADOX ENERGY PLATFORM
// ============================================

function createEnergyPlatform() {
  if (energyPlatform) {
    scene.remove(energyPlatform);
  }

  energyPlatform = new THREE.Group();

  // White moving energy field
  const platform = new THREE.Mesh(
    new THREE.PlaneGeometry(4, 3),
    new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.55,
      side: THREE.DoubleSide,
      depthWrite: false
    })
  );

  platform.rotation.x = -Math.PI / 2;
  platform.position.y = 0.08;
  energyPlatform.add(platform);

  // Glowing border
  const border = new THREE.Mesh(
    new THREE.BoxGeometry(4.2, 0.06, 3.2),
    new THREE.MeshBasicMaterial({
      color: 0x00eaff
    })
  );

  border.position.y = 0.12;
  energyPlatform.add(border);

  energyPlatform.position.set(0, 0, -2);
  scene.add(energyPlatform);
}

function updateEnergyPlatform(t) {
  if (level !== 4 || !energyPlatform || levelCompleted || isPaused) {
    return;
  }

  // Move the white energy field from left to right
  energyPlatform.position.x = Math.sin(t * 0.8) * 6;

  // Check whether player touches the energy field
  const touching =
    Math.abs(player.position.x - energyPlatform.position.x) < 2.2 &&
    Math.abs(player.position.z + 2) < 1.7;

  if (touching && !energyContactActive) {
    energyContactActive = true;

    // Freeze player for 2 seconds
    playerFrozenUntil = t + 2;

    playSound(250, 0.4, 'sawtooth', 0.18);

    echoState.textContent = 'TIME FROZEN — 2 SECONDS';
    echoState.style.color = '#ffffff';
  }

  // Allow another freeze only after player leaves the field
  if (!touching) {
    energyContactActive = false;
  }
}

// ============================================
// LEVEL 04 — TIMED EXIT
// ============================================

function updateTimedDoor(delta) {
  if (level !== 4 || !doorUnlocked || levelCompleted) return;

  doorOpenTimer -= delta;

  if (doorOpenTimer <= 0) {
    doorOpenTimer = 0;
    doorUnlocked = false;

    // Remove echoes so the puzzle must be solved again.
    resetEchoes();

    doorGlow.material.color.set(0xff2244);
    doorGlow.material.opacity = 0.35;
    doorFrameMaterial.emissive.set(0x330011);

    echoState.textContent = 'DOOR CLOSED — ACTIVATE PLATES AGAIN';
    echoState.style.color = '#ff3355';

    missionText.textContent =
      'TIME EXPIRED — REACTIVATE THE PLATES';
  } else {
    echoState.textContent =
      `EXIT OPEN — ${Math.ceil(doorOpenTimer)} SECONDS`;

    echoState.style.color = '#00ff88';
  }
}

// ============================================
// ECHO SYSTEM
// ============================================


function createEcho(path) {
  const echoColor = echoes.length === 0
    ? 0x00ffff
    : 0xaa44ff;

  const ghost = player.clone(true);

  ghost.traverse(object => {
    if (object.isMesh) {

      // Support both single and multiple materials
      const materials = Array.isArray(object.material)
        ? object.material
        : [object.material];

      const clonedMaterials = materials.map(originalMaterial => {
        const material = originalMaterial.clone();

        material.transparent = true;
        material.opacity = 0.48;
        material.depthWrite = false;

        // Change material color safely
        if (material.color) {
          material.color.set(echoColor);
        }

        // Only change emissive if the material supports it
        if (material.emissive) {
          material.emissive.set(echoColor);
          material.emissiveIntensity = 3;
        }

        return material;
      });

      object.material = Array.isArray(object.material)
        ? clonedMaterials
        : clonedMaterials[0];
    }
  });

  const first = path[0];

  ghost.position.set(first.x, first.y, first.z);
  ghost.rotation.y = first.rotation;

  scene.add(ghost);

  const aura = new THREE.Mesh(
    new THREE.TorusGeometry(0.65, 0.035, 8, 40),
    new THREE.MeshBasicMaterial({ color: echoColor })
  );

  aura.rotation.x = Math.PI / 2;
  aura.position.y = 0.08;
  ghost.add(aura);

  const maxPoints = 30;

  const geometry = new THREE.BufferGeometry();

  geometry.setAttribute(
    'position',
    new THREE.BufferAttribute(new Float32Array(maxPoints * 3), 3)
  );

  geometry.setDrawRange(0, 0);

  const material = new THREE.LineBasicMaterial({
    color: echoColor,
    transparent: true,
    opacity: 0.75
  });

  const trail = new THREE.Line(geometry, material);
  scene.add(trail);

  return {
    mesh: ghost,
    path,
    startTime: clock.elapsedTime,
    duration: path[path.length - 1].time,
    geometry,
    material,
    trail,
    points: [],
    maxPoints,
    lastPosition: new THREE.Vector3(first.x, 0.8, first.z)
  };
}


function updateEchoTrail(item) {
  const pos = new THREE.Vector3(
    item.mesh.position.x,
    item.mesh.position.y + 0.8,
    item.mesh.position.z
  );

  if (pos.distanceTo(item.lastPosition) > 0.12) {
    item.points.push(pos.clone());
    item.lastPosition.copy(pos);
  }

  if (item.points.length > item.maxPoints) {
    item.points.shift();
  }

  const array = item.geometry.attributes.position.array;

  item.points.forEach((point, i) => {
    array[i * 3] = point.x;
    array[i * 3 + 1] = point.y;
    array[i * 3 + 2] = point.z;
  });

  item.geometry.attributes.position.needsUpdate = true;
  item.geometry.setDrawRange(0, item.points.length);

  item.material.opacity =
    0.65 + Math.sin(clock.elapsedTime * 5) * 0.2;
}

function updateEchoes(t) {
  echoes.forEach(item => {
    const elapsed = t - item.startTime;
    const path = item.path;

    if (elapsed >= item.duration) {
      const last = path[path.length - 1];

      item.mesh.position.set(last.x, last.y, last.z);
      item.mesh.rotation.y = last.rotation;

      updateEchoTrail(item);
      return;
    }

    let index = 0;

    while (
      index < path.length - 2 &&
      path[index + 1].time < elapsed
    ) {
      index++;
    }

    const a = path[index];
    const b = path[index + 1];

    const duration = b.time - a.time;

    const p = duration > 0
      ? THREE.MathUtils.clamp((elapsed - a.time) / duration, 0, 1)
      : 0;

    item.mesh.position.set(
      THREE.MathUtils.lerp(a.x, b.x, p),
      THREE.MathUtils.lerp(a.y, b.y, p),
      THREE.MathUtils.lerp(a.z, b.z, p)
    );

    item.mesh.rotation.y =
      a.rotation +
      Math.atan2(
        Math.sin(b.rotation - a.rotation),
        Math.cos(b.rotation - a.rotation)
      ) * p;

    updateEchoTrail(item);
  });
}

function resetEchoes() {
  isRecording = false;

  echoes.forEach(item => {
    scene.remove(item.mesh);
    scene.remove(item.trail);

    item.geometry.dispose();
    item.material.dispose();

    item.mesh.traverse(object => {
      if (object.isMesh) {
        object.material.dispose();
      }
    });
  });

  echoes = [];
  recordedPath = [];

  echoState.textContent = 'STANDBY';
  echoState.style.color = '#00ffff';
}

// ============================================
// RECORDING
// ============================================

function toggleRecording() {
  if (!gameStarted || levelCompleted || doorUnlocked || isPaused) {
    return;
  }

  if (!isRecording) {
    if (echoes.length >= MAX_ECHOES) {
      echoState.textContent = 'MAX ECHOES REACHED';
      return;
    }

    recordedPath = [];
    isRecording = true;

    soundRecordStart();
    recordStartTime = clock.elapsedTime;

    recordedPath.push({
      time: 0,
      x: player.position.x,
      y: player.position.y,
      z: player.position.z,
      rotation: player.rotation.y
    });

    echoState.textContent =
      `RECORDING ECHO ${echoes.length + 1}`;

    echoState.style.color = '#ff4d80';
    missionText.textContent = 'RECORD YOUR MOVEMENT...';

  } else {
    isRecording = false;

    if (recordedPath.length < 2) {
      echoState.textContent = 'RECORDING TOO SHORT';
      return;
    }

    echoes.push(createEcho([...recordedPath]));
    soundEchoCreated();

    recordedPath = [];

    echoState.textContent = `${echoes.length} ECHOES ACTIVE`;
    echoState.style.color = '#00ffff';

    missionText.textContent = 'ECHO CREATED';
  }
}

function recordPlayer(t) {
  if (!isRecording) return;

  const elapsed = t - recordStartTime;

  if (elapsed >= MAX_RECORDING_TIME) {
    toggleRecording();
    return;
  }

  recordedPath.push({
    time: elapsed,
    x: player.position.x,
    y: player.position.y,
    z: player.position.z,
    rotation: player.rotation.y
  });
}

// ============================================
// LEVEL SETUP
// ============================================

function setupLevel(number) {
  level = number;

  levelStartTime = clock.elapsedTime;
  levelElapsed = 0;
  laserHits = 0;
  currentScore = 0;

  document.getElementById('game-timer').textContent = 'TIME: 00:00';
  document.getElementById('collision-counter').textContent = 'HITS: 0';

  levelCompleted = false;
  doorUnlocked = false;
  doorOpenTimer = 0;
  playerFrozenUntil = 0;
  energyContactActive = false;

  resetEchoes();

  player.position.set(0, 0, 9);
  player.rotation.y = 0;

  doorGlow.material.color.set(0x00dfff);
  doorGlow.material.opacity = 0.65;
  doorFrameMaterial.emissive.set(0x001122);

// Reset portal to locked appearance
portalRing.material.color.set(0x00dfff);
portalInnerRing.material.color.set(0x8833ff);
portalCore.material.color.set(0x00aaff);

portalRing.material.opacity = 0.9;
portalInnerRing.material.opacity = 0.8;
portalCore.material.opacity = 0.12;


  createLevelPlates();
  createLasers();
  createSecurityCameras();
  createLevelTwoEnvironment();

  if (energyPlatform) {
    scene.remove(energyPlatform);
    energyPlatform = null;
  }

  if (level === 4) {
    createEnergyPlatform();
  }

  if (level === 1) {
    missionText.textContent = 'MISSION 01 — FIRST MEMORY';
    instructionText.textContent =
      'Record your movement and use echoes to activate all 3 plates.';
  }

  else if (level === 2) {
    missionText.textContent = 'MISSION 02 — DOUBLE TROUBLE';
    instructionText.textContent =
      'Avoid moving laser barriers and use two echoes to unlock the exit.';
  }

  else if (level === 3) {
    missionText.textContent = 'MISSION 03 — SECURITY PROTOCOL';
    instructionText.textContent =
      'Avoid security cameras and use two echoes to activate all 3 plates.';
  }

  else if (level === 4) {
    missionText.textContent = 'MISSION 04 — PARADOX';
    instructionText.textContent =
      'Use two echoes to activate all three plates. The exit stays open for only 10 seconds. Use the moving energy platform to reach the exit!';
  }
}
// Energy ripple animation


// ============================================
// PUZZLE CHECKING
// ============================================

function updatePuzzle() {
  if (levelCompleted || doorUnlocked) return;

  const playerOnPlate = plates.map(
    plate => distanceXZ(player, plate) < 1.25
  );

  const echoOnPlate = plates.map(plate =>
    echoes.some(echo =>
      distanceXZ(echo.mesh, plate) < 1.25
    )
  );

  const playerIndex = playerOnPlate.findIndex(Boolean);

  const allPlatesActive =
    playerIndex !== -1 &&
    plates.every((plate, index) =>
      index === playerIndex
        ? playerOnPlate[index]
        : echoOnPlate[index]
    );

  plates.forEach((plate, index) => {
    const active = playerOnPlate[index] || echoOnPlate[index];

    plate.material.color.set(
      active ? 0x00ff88 :
      index === 0 ? 0x00ffff :
      index === 1 ? 0xaa44ff : 0x8833ff
    );
  });

  if (allPlatesActive) {
    doorUnlocked = true;

    if (level === 4) {
      doorOpenTimer = DOOR_OPEN_DURATION;
    }

    soundDoorUnlocked();

    doorGlow.material.color.set(0x00ff88);
    doorGlow.material.opacity = 1;
    doorFrameMaterial.emissive.set(0x00ff88);
    
 // Turn holographic portal green
portalRing.material.color.set(0x00ff88);
portalInnerRing.material.color.set(0x66ffbb);
portalCore.material.color.set(0x00ff88);

portalRing.material.opacity = 1;
portalInnerRing.material.opacity = 1;
portalCore.material.opacity = 0.35;


    echoState.textContent = level === 4
      ? 'EXIT OPEN — 10 SECONDS!'
      : 'EXIT UNLOCKED';

    echoState.style.color = '#00ff88';

    missionText.textContent = level === 4
      ? 'PARADOX ACTIVATED — REACH THE EXIT!'
      : 'ALL PLATES ACTIVE — ESCAPE!';
  }
}

// ============================================
// LEVEL COMPLETE SCREEN
// ============================================

function showLevelComplete() {
  if (levelCompleted) return;

  levelCompleted = true;
  levelElapsed = clock.elapsedTime - levelStartTime;

  currentScore = Math.max(
    100,
    Math.round(1000 - levelElapsed * 5 - laserHits * 100)
  );

  totalScore += currentScore;
  totalTime += levelElapsed;
  totalLaserHits += laserHits;

  levelScores.push({
    level,
    score: currentScore,
    time: levelElapsed,
    hits: laserHits
  });

  soundLevelComplete();

  const overlay = document.createElement('div');

  overlay.style.cssText = `
    position:fixed;inset:0;z-index:300;
    display:flex;flex-direction:column;
    align-items:center;justify-content:center;
    background:rgba(0,8,20,0.94);
    color:white;font-family:Arial;text-align:center;
  `;

  const finalLevel = level === 4;

  const grade = totalScore >= 3600 ? 'S' :
                totalScore >= 3200 ? 'A' :
                totalScore >= 2800 ? 'B' : 'C';

  const totalMinutes = Math.floor(totalTime / 60);
  const totalSeconds = Math.floor(totalTime % 60);

  overlay.innerHTML = `
    <h1 style="
      color:#00ffff;
      font-size:clamp(35px,6vw,55px);
      letter-spacing:6px;
      text-shadow:0 0 25px #00ffff">
      ${finalLevel ? 'EXPERIMENT COMPLETE' : `LEVEL 0${level} COMPLETE`}
    </h1>

    ${
      finalLevel
      ? `
        <h2 style="color:#00ffff;margin-top:20px">
          FINAL GRADE: ${grade}
        </h2>

        <p style="color:#a8c9e8;letter-spacing:2px;line-height:2">
          TOTAL SCORE: ${totalScore} / 4000
          <br>
          TOTAL TIME: ${totalMinutes.toString().padStart(2, '0')}:${totalSeconds.toString().padStart(2, '0')}
          <br>
          TOTAL HITS: ${totalLaserHits}
          <br><br>
          LEVEL 01 SCORE: ${levelScores[0].score} / 1000
          <br>
          LEVEL 02 SCORE: ${levelScores[1].score} / 1000
          <br>
          LEVEL 03 SCORE: ${levelScores[2].score} / 1000
          <br>
          LEVEL 04 SCORE: ${levelScores[3].score} / 1000
        </p>
      `
      : `
        <p style="margin-top:25px;color:#a8c9e8;
          letter-spacing:3px;line-height:2">
          COMPLETION TIME:
          ${Math.floor(levelElapsed / 60).toString().padStart(2, '0')}:${Math.floor(levelElapsed % 60).toString().padStart(2, '0')}
          <br>
          HITS: ${laserHits}
          <br>
          FINAL SCORE: ${currentScore} / 1000
        </p>
      `
    }

    <button id="continue-game" style="
      margin-top:35px;padding:16px 35px;
      background:transparent;border:1px solid #00ffff;
      color:#00ffff;font-size:15px;
      letter-spacing:3px;cursor:pointer">
      ${finalLevel ? 'PLAY AGAIN' : `ENTER LEVEL 0${level + 1}`}
    </button>
  `;

  document.body.appendChild(overlay);

  document.getElementById('continue-game').onclick = () => {
    overlay.remove();

    if (finalLevel) {
      totalScore = 0;
      totalTime = 0;
      totalLaserHits = 0;
      levelScores = [];

      setupLevel(1);
    } else {
      setupLevel(level + 1);
    }
  };
}

// ============================================
// KEYBOARD CONTROLS
// ============================================

window.addEventListener('keydown', e => {
  const key = e.key.toLowerCase();

  if ([
    'w', 'a', 's', 'd',
    'arrowup', 'arrowdown',
    'arrowleft', 'arrowright'
  ].includes(key)) {
    e.preventDefault();
  }

  if (key === 'escape') {
    if (isPaused) {
      resumeGame();
    } else {
      pauseGame();
    }
    return;
  }

  if (!gameStarted || levelCompleted || isPaused) return;

  if (key === 'e' && !e.repeat) toggleRecording();
  if (key === 'r' && !e.repeat) resetEchoes();

  keys[key] = true;
});

window.addEventListener('keyup', e => {
  keys[e.key.toLowerCase()] = false;
});

window.addEventListener('blur', () => {
  Object.keys(keys).forEach(key => keys[key] = false);
});

// ============================================
// MAIN ANIMATION
// ============================================

function animate() {
  requestAnimationFrame(animate);

  const delta = Math.min(clock.getDelta(), 0.05);
  const t = clock.elapsedTime;

  if (
  gameStarted &&
  !levelCompleted &&
  !isPaused &&
  clock.elapsedTime >= playerFrozenUntil
) {
    let dx = 0;
    let dz = 0;

    if (keys.w || keys.arrowup) dz -= 1;
    if (keys.s || keys.arrowdown) dz += 1;
    if (keys.a || keys.arrowleft) dx -= 1;
    if (keys.d || keys.arrowright) dx += 1;

    const length = Math.hypot(dx, dz);

    if (length > 0) {
      dx /= length;
      dz /= length;

      player.position.x += dx * speed * delta;
      player.position.z += dz * speed * delta;

      player.rotation.y = Math.atan2(dx, dz);
    }
  }

  player.position.x = THREE.MathUtils.clamp(
    player.position.x, -13.5, 13.5
  );

  player.position.z = THREE.MathUtils.clamp(
    player.position.z, -13.5, 13.5
  );

  if (gameStarted && !isPaused) {
    if (!levelCompleted) {
      const seconds = Math.floor(clock.elapsedTime - levelStartTime);

      const minutesText = Math.floor(seconds / 60)
        .toString().padStart(2, '0');

      const secondsText = (seconds % 60)
        .toString().padStart(2, '0');

      document.getElementById('game-timer').textContent =
        `TIME: ${minutesText}:${secondsText}`;
    }

    recordPlayer(t);
    updateEchoes(t);
    updatePuzzle();

    updateLasers(t);
    updateSecurityCameras(t);
    updateEnergyPlatform(t);
    updateTimedDoor(delta);

    checkSecurityDetection();
    checkLaserCollision();

    if (
      doorUnlocked &&
      player.position.z < -12.5 &&
      Math.abs(player.position.x) < 2
    ) {
      showLevelComplete();
    }
  }


// ============================================
// ANIMATED PRESSURE PLATES
// ============================================

plates.forEach((plate, index) => {
  const pulse = 1 + Math.sin(t * 3 + index) * 0.08;

  plate.children[0].scale.set(pulse, pulse, 1);

  plate.children[0].material.opacity =
    0.55 + Math.sin(t * 3 + index) * 0.3;
});


  // CAMERA
  const cameraOffset = new THREE.Vector3(0, 5, 8);
  const desiredCamera = player.position.clone().add(cameraOffset);

  camera.position.lerp(desiredCamera, 0.08);

  camera.lookAt(
    player.position.x,
    player.position.y + 1,
    player.position.z - 2
  );

  // LIGHT ANIMATION
  
// ============================================
// ANIMATED LIGHTING AND ROBOT MOVEMENT
// ============================================

blueLight.intensity = 40 + Math.sin(t * 2) * 8;
purpleLight.intensity = 30 + Math.sin(t * 1.5) * 8;

exitLight.intensity = 22 + Math.sin(t * 3) * 7;
accentLight.intensity = 15 + Math.sin(t * 2.2) * 5;

// Robot walking animation
const walking =
  gameStarted &&
  !isPaused &&
  !levelCompleted &&
  (
    keys.w || keys.a || keys.s || keys.d ||
    keys.arrowup || keys.arrowdown ||
    keys.arrowleft || keys.arrowright
  );

if (walking) {
  const walkCycle = Math.sin(t * 10);

  // Arms swing in opposite directions
  player.children[6].rotation.x = walkCycle * 0.45;
  player.children[7].rotation.x = -walkCycle * 0.45;

  // Legs move in opposite directions
  player.children[8].rotation.x = -walkCycle * 0.5;
  player.children[9].rotation.x = walkCycle * 0.5;
} else {
  // Return robot limbs to resting position
  player.children[6].rotation.x *= 0.85;
  player.children[7].rotation.x *= 0.85;
  player.children[8].rotation.x *= 0.85;
  player.children[9].rotation.x *= 0.85;
}

// Gentle breathing glow
playerGlow.intensity = 4 + Math.sin(t * 3) * 1.5;

// Holographic portal animation

// Holographic portal animation
const portalSpeed = doorUnlocked ? 1.8 : 0.25;

portalRing.rotation.z = t * portalSpeed;
portalInnerRing.rotation.z = -t * portalSpeed * 1.6;


portalRing.material.opacity =
  0.65 + Math.sin(t * 3) * 0.25;

portalInnerRing.material.opacity =
  0.55 + Math.sin(t * 4) * 0.3;

portalCore.material.opacity =
  0.08 + Math.sin(t * 2) * 0.06;
  // ============================================
// PORTAL ENERGY EFFECTS
// ============================================

// Energy ripple animation
const rippleScale = 1 + Math.sin(t * 3) * 0.12;

portalRipple.scale.set(rippleScale, rippleScale, 1);

portalRipple.material.opacity =
  0.25 + Math.sin(t * 4) * 0.2;

// Flow particles toward the portal centre
const particlePositions =
  portalParticleGeometry.attributes.position.array;

for (let i = 0; i < portalParticleCount; i++) {
  const particle = portalParticleData[i];

  particle.radius -= particle.speed * delta;

  if (particle.radius <= 0.05) {
    particle.radius = 0.75;
    particle.angle = Math.random() * Math.PI * 2;
  }

  particlePositions[i * 3] =
    Math.cos(particle.angle) * particle.radius;

  particlePositions[i * 3 + 1] =
    1.75 + Math.sin(particle.angle) * particle.radius;
}

portalParticleGeometry.attributes.position.needsUpdate = true;

// Green energy effect when the exit is unlocked
portalParticles.material.color.set(
  doorUnlocked ? 0x66ffbb : 0x66eeff
);

portalRipple.material.color.set(
  doorUnlocked ? 0x00ff88 : 0x00dfff
);



// Robot energy animation
const robotPulse = 0.7 + Math.sin(t * 5) * 0.3;

chestReactor.scale.setScalar(robotPulse);

robotEyes.forEach(eye => {
  eye.material.opacity = 0.6 + Math.sin(t * 4) * 0.4;
});


// Animate ceiling lights
ceilingLightMaterials.forEach((material, index) => {
  material.opacity = 0.65 + Math.sin(t * 2 + index) * 0.25;
});


// Floating particle movement
atmosphere.rotation.y = t * 0.015;
particles.position.y = Math.sin(t * 0.5) * 0.12;

renderer.render(scene, camera);

}

// ============================================
// START GAME
// ============================================

setupLevel(1);

camera.position.set(0, 5, 17);

animate();

// ============================================
// RESIZE
// ============================================

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();

  renderer.setSize(window.innerWidth, window.innerHeight);

  renderer.setPixelRatio(
    Math.min(window.devicePixelRatio, 2)
  );
});
