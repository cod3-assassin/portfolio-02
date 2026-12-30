import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Pause, Play, Cpu } from 'lucide-react';
import type { AvatarMode } from '../data/portfolioData';

interface RobotAvatar3DProps {
  mode: AvatarMode;
  onModeChange: (mode: AvatarMode) => void;
  isDarkTheme: boolean;
}

const MODE_META: Record<
  AvatarMode,
  { label: string; unitTag: string; color: number; secondary: number; accentCss: string }
> = {
  optic: {
    label: 'OPTIC',
    unitTag: 'UNIT W-27 // LIDAR LOCK',
    color: 0x22d3ee,
    secondary: 0x38bdf8,
    accentCss: 'var(--cyan)',
  },
  shell: {
    label: 'SHELL',
    unitTag: 'UNIT W-27 // TTY MATRIX',
    color: 0x34d399,
    secondary: 0x10b981,
    accentCss: 'var(--emerald)',
  },
  mobile: {
    label: 'MOBILE',
    unitTag: 'UNIT W-27 // RN TELEOP',
    color: 0xf59e0b,
    secondary: 0x38bdf8,
    accentCss: 'var(--amber)',
  },
};

export function RobotAvatar3D({ mode, onModeChange, isDarkTheme }: RobotAvatar3DProps) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const yawReadoutRef = useRef<HTMLSpanElement | null>(null);
  const pitchReadoutRef = useRef<HTMLSpanElement | null>(null);
  const modeRef = useRef<AvatarMode>(mode);
  const pausedRef = useRef<boolean>(false);
  const themeRef = useRef<boolean>(isDarkTheme);

  const [webglFailed, setWebglFailed] = useState(false);
  const [isPaused, setIsPaused] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);

  useEffect(() => {
    pausedRef.current = isPaused;
  }, [isPaused]);

  useEffect(() => {
    themeRef.current = isDarkTheme;
  }, [isDarkTheme]);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(dpr);
    renderer.setSize(host.clientWidth || 420, host.clientHeight || 380);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const initialAspect = (host.clientWidth || 420) / (host.clientHeight || 380);
    const camera = new THREE.PerspectiveCamera(36, initialAspect, 0.1, 60);
    camera.position.set(0, 0.25, initialAspect < 1.15 ? 7.6 : 6.45);

    // Lighting rig
    const ambient = new THREE.AmbientLight(0xdbeafe, 0.65);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.85);
    keyLight.position.set(4, 5, 6);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x22d3ee, 2.1);
    rimLight.position.set(-5, 2.5, -3);
    scene.add(rimLight);

    const coreLight = new THREE.PointLight(0x22d3ee, 2.8, 7);
    coreLight.position.set(0, -0.85, 1.6);
    scene.add(coreLight);

    // Shared materials (disposed cleanly on unmount)
    const armorMat = new THREE.MeshStandardMaterial({
      color: 0x131b2b,
      metalness: 0.72,
      roughness: 0.28,
    });
    const darkMetalMat = new THREE.MeshStandardMaterial({
      color: 0x0a0f18,
      metalness: 0.85,
      roughness: 0.34,
    });
    const trimMat = new THREE.MeshStandardMaterial({
      color: 0x263248,
      metalness: 0.78,
      roughness: 0.25,
    });
    const visorMat = new THREE.MeshStandardMaterial({
      color: 0x04070d,
      metalness: 0.96,
      roughness: 0.08,
    });
    const glowMat = new THREE.MeshStandardMaterial({
      color: 0x22d3ee,
      emissive: 0x22d3ee,
      emissiveIntensity: 2.1,
      metalness: 0.2,
      roughness: 0.15,
    });
    const secondaryGlowMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x38bdf8,
      emissiveIntensity: 1.5,
      metalness: 0.2,
      roughness: 0.2,
    });
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0x22d3ee,
      wireframe: true,
      transparent: true,
      opacity: 0.08,
    });

    // Root rig
    const rig = new THREE.Group();
    rig.position.y = -0.15;
    scene.add(rig);

    // ------------------------------------------------------------------
    // Torso & Shoulders
    // ------------------------------------------------------------------
    const torsoGroup = new THREE.Group();
    rig.add(torsoGroup);

    const chestGeo = new THREE.CylinderGeometry(1.18, 0.86, 1.15, 6);
    const chest = new THREE.Mesh(chestGeo, armorMat);
    chest.position.set(0, -1.05, 0);
    chest.rotation.y = Math.PI / 6;
    torsoGroup.add(chest);

    const chestPlate = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.62, 0.42), trimMat);
    chestPlate.position.set(0, -0.96, 0.74);
    chestPlate.rotation.x = -0.16;
    torsoGroup.add(chestPlate);

    // Hex core reactor
    const coreRing = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.036, 12, 6), glowMat);
    coreRing.position.set(0, -0.98, 0.97);
    torsoGroup.add(coreRing);

    const coreCenter = new THREE.Mesh(new THREE.OctahedronGeometry(0.14, 0), secondaryGlowMat);
    coreCenter.position.set(0, -0.98, 0.96);
    torsoGroup.add(coreCenter);

    // Collar + hydraulic neck struts
    const collar = new THREE.Mesh(new THREE.TorusGeometry(0.58, 0.1, 10, 24), darkMetalMat);
    collar.rotation.x = Math.PI / 2;
    collar.position.y = -0.45;
    torsoGroup.add(collar);

    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.34, 0.55, 12), darkMetalMat);
    neck.position.y = -0.18;
    torsoGroup.add(neck);

    [-0.24, 0.24].forEach((xPos) => {
      const strut = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.52, 8), trimMat);
      strut.position.set(xPos, -0.22, 0.12);
      strut.rotation.z = xPos > 0 ? 0.18 : -0.18;
      torsoGroup.add(strut);
    });

    // Shoulder pauldrons
    [-1.18, 1.18].forEach((xPos) => {
      const pauldron = new THREE.Mesh(
        new THREE.BoxGeometry(0.68, 0.44, 0.86),
        armorMat
      );
      pauldron.position.set(xPos, -0.68, 0);
      pauldron.rotation.z = xPos > 0 ? -0.34 : 0.34;
      torsoGroup.add(pauldron);

      const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.05, 0.88), glowMat);
      stripe.position.set(xPos * 1.03, -0.56, 0);
      stripe.rotation.z = xPos > 0 ? -0.34 : 0.34;
      torsoGroup.add(stripe);
    });

    // ------------------------------------------------------------------
    // Articulated Head (tracks cursor smoothly!)
    // ------------------------------------------------------------------
    const headGroup = new THREE.Group();
    headGroup.position.set(0, 0.62, 0);
    rig.add(headGroup);

    // Main cranium
    const cranium = new THREE.Mesh(new THREE.BoxGeometry(1.52, 1.18, 1.32), armorMat);
    headGroup.add(cranium);

    // Wireframe holographic shell overlay (amplified in SHELL mode)
    const holoCage = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.18, 1),
      wireMat
    );
    headGroup.add(holoCage);

    // Top bevel crown & crest
    const crown = new THREE.Mesh(new THREE.BoxGeometry(1.16, 0.24, 1.04), trimMat);
    crown.position.y = 0.66;
    headGroup.add(crown);

    const crest = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.2, 0.92), glowMat);
    crest.position.set(0, 0.81, -0.02);
    headGroup.add(crest);

    // Curved front visor bezel
    const visorFrame = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.56, 0.24), trimMat);
    visorFrame.position.set(0, 0.08, 0.62);
    headGroup.add(visorFrame);

    const visorGlass = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.44, 0.16), visorMat);
    visorGlass.position.set(0, 0.08, 0.7);
    headGroup.add(visorGlass);

    // Optic eyes
    const leftEye = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.11, 0.06), glowMat);
    leftEye.position.set(-0.29, 0.11, 0.78);
    headGroup.add(leftEye);

    const rightEye = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.11, 0.06), glowMat);
    rightEye.position.set(0.29, 0.11, 0.78);
    headGroup.add(rightEye);

    // Scanning LiDAR bar inside visor
    const scanBar = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.035, 0.07), secondaryGlowMat);
    scanBar.position.set(0, -0.04, 0.78);
    headGroup.add(scanBar);

    // Chin / respirator jaw
    const jaw = new THREE.Mesh(new THREE.BoxGeometry(1.06, 0.28, 0.96), darkMetalMat);
    jaw.position.set(0, -0.56, 0.14);
    headGroup.add(jaw);

    [-0.2, 0, 0.2].forEach((xPos) => {
      const vent = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.12, 0.05), glowMat);
      vent.position.set(xPos, -0.56, 0.63);
      headGroup.add(vent);
    });

    // Ear sensor pods
    [-0.86, 0.86].forEach((xPos) => {
      const pod = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.22, 16), trimMat);
      pod.rotation.z = Math.PI / 2;
      pod.position.set(xPos, 0.06, 0);
      headGroup.add(pod);

      const podRing = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.025, 8, 20), glowMat);
      podRing.rotation.y = Math.PI / 2;
      podRing.position.set(xPos + (xPos > 0 ? 0.12 : -0.12), 0.06, 0);
      headGroup.add(podRing);
    });

    // Articulated antennas
    const antPole = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.038, 0.95, 8), trimMat);
    antPole.position.set(0.88, 0.85, -0.12);
    antPole.rotation.z = -0.12;
    headGroup.add(antPole);

    const antTip = new THREE.Mesh(new THREE.SphereGeometry(0.075, 12, 12), glowMat);
    antTip.position.set(0.94, 1.32, -0.12);
    headGroup.add(antTip);

    const leftAnt = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.032, 0.56, 8), trimMat);
    leftAnt.position.set(-0.88, 0.62, -0.18);
    leftAnt.rotation.z = 0.2;
    headGroup.add(leftAnt);

    // ------------------------------------------------------------------
    // Gyroscopic Halo Rings & Orbiting Telemetry Drones
    // ------------------------------------------------------------------
    const outerRing = new THREE.Mesh(
      new THREE.TorusGeometry(2.15, 0.018, 8, 96),
      new THREE.MeshBasicMaterial({ color: 0x22d3ee, transparent: true, opacity: 0.42 })
    );
    outerRing.rotation.x = Math.PI / 2.35;
    rig.add(outerRing);

    const innerRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.72, 0.014, 8, 72),
      new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.3 })
    );
    innerRing.rotation.x = Math.PI / 1.9;
    innerRing.rotation.y = 0.55;
    rig.add(innerRing);

    const droneGroup = new THREE.Group();
    rig.add(droneGroup);

    const droneMeshes: THREE.Mesh[] = [];
    for (let i = 0; i < 3; i += 1) {
      const angle = (i / 3) * Math.PI * 2;
      const drone = new THREE.Mesh(new THREE.OctahedronGeometry(0.11, 0), glowMat);
      drone.position.set(Math.cos(angle) * 2.18, Math.sin(angle) * 0.45, Math.sin(angle) * 1.45);
      droneGroup.add(drone);
      droneMeshes.push(drone);
    }

    // Floor hologram pedestal ring
    const baseRing = new THREE.Mesh(
      new THREE.RingGeometry(1.35, 1.52, 48),
      new THREE.MeshBasicMaterial({
        color: 0x22d3ee,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.22,
      })
    );
    baseRing.rotation.x = -Math.PI / 2;
    baseRing.position.y = -1.78;
    rig.add(baseRing);

    // Ambient particle constellation
    const particleCount = 120;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i += 1) {
      const r = 2.6 + Math.random() * 2.4;
      const theta = Math.random() * Math.PI * 2;
      const y = (Math.random() - 0.5) * 4.2;
      positions[i * 3] = Math.cos(theta) * r;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = Math.sin(theta) * r;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0x22d3ee,
      size: 0.04,
      transparent: true,
      opacity: 0.55,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // Pointer & drag orbit state
    const targetPointer = { x: 0, y: 0 };
    const currentPointer = { x: 0, y: 0 };
    let dragActive = false;
    let lastDragX = 0;
    let userYawOffset = 0;

    const handlePointerMove = (e: PointerEvent) => {
      const rect = host.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      targetPointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      targetPointer.y = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      if (dragActive) {
        userYawOffset += (e.clientX - lastDragX) * 0.008;
        lastDragX = e.clientX;
      }
    };

    const handlePointerDown = (e: PointerEvent) => {
      dragActive = true;
      lastDragX = e.clientX;
    };

    const handlePointerUp = () => {
      dragActive = false;
    };

    const handleWindowMove = (e: PointerEvent) => {
      const w = window.innerWidth || 1;
      const h = window.innerHeight || 1;
      targetPointer.x = THREE.MathUtils.clamp((e.clientX / w) * 2 - 1, -1, 1);
      targetPointer.y = THREE.MathUtils.clamp((e.clientY / h) * 2 - 1, -1, 1);
    };

    host.addEventListener('pointerdown', handlePointerDown);
    host.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);
    window.addEventListener('pointermove', handleWindowMove, { passive: true });

    // Resize observer
    const ro = new ResizeObserver(() => {
      if (!host) return;
      const width = host.clientWidth || 420;
      const height = host.clientHeight || 380;
      const aspect = width / height;
      camera.aspect = aspect;
      camera.position.z = aspect < 1.15 ? 7.6 : 6.45;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    });
    ro.observe(host);

    // Animation loop
    let rafId = 0;
    let elapsed = 0;
    let lastTime = performance.now();
    const targetPrimary = new THREE.Color(MODE_META.optic.color);
    const targetSecondary = new THREE.Color(MODE_META.optic.secondary);
    let lastHudUpdate = 0;

    const tick = (now: number) => {
      rafId = requestAnimationFrame(tick);
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (!pausedRef.current) {
        elapsed += dt;
      }

      const activeMeta = MODE_META[modeRef.current];
      targetPrimary.setHex(activeMeta.color);
      targetSecondary.setHex(activeMeta.secondary);

      // Smooth color transition across avatar emissive elements
      glowMat.color.lerp(targetPrimary, 0.08);
      glowMat.emissive.lerp(targetPrimary, 0.08);
      secondaryGlowMat.color.lerp(targetSecondary, 0.08);
      secondaryGlowMat.emissive.lerp(targetSecondary, 0.08);
      rimLight.color.lerp(targetPrimary, 0.08);
      coreLight.color.lerp(targetPrimary, 0.08);
      (outerRing.material as THREE.MeshBasicMaterial).color.lerp(targetPrimary, 0.08);
      (innerRing.material as THREE.MeshBasicMaterial).color.lerp(targetSecondary, 0.08);
      (baseRing.material as THREE.MeshBasicMaterial).color.lerp(targetPrimary, 0.08);
      wireMat.color.lerp(targetPrimary, 0.08);
      particleMat.color.lerp(targetPrimary, 0.08);

      // Adapt shell opacity for Light Blueprint mode & SHELL avatar mode
      const targetWireOpacity = modeRef.current === 'shell' ? 0.34 : 0.08;
      wireMat.opacity = THREE.MathUtils.lerp(wireMat.opacity, targetWireOpacity, 0.08);

      const targetArmorHex = themeRef.current ? 0x131b2b : 0x1e293b;
      armorMat.color.lerp(new THREE.Color(targetArmorHex), 0.08);
      particleMat.opacity = themeRef.current ? 0.55 : 0.72;
      if (!themeRef.current) {
        particleMat.color.lerp(new THREE.Color(0x0369a1), 0.06);
      }

      // Smooth pointer tracking
      currentPointer.x = THREE.MathUtils.lerp(currentPointer.x, targetPointer.x, 0.06);
      currentPointer.y = THREE.MathUtils.lerp(currentPointer.y, targetPointer.y, 0.06);

      // Subtle hover float + yaw/pitch tracking
      rig.position.y = -0.14 + Math.sin(elapsed * 1.65) * 0.09;
      rig.rotation.y = THREE.MathUtils.lerp(
        rig.rotation.y,
        userYawOffset + Math.sin(elapsed * 0.45) * 0.16,
        0.06
      );

      headGroup.rotation.y = THREE.MathUtils.clamp(currentPointer.x * 0.42, -0.52, 0.52);
      headGroup.rotation.x = THREE.MathUtils.clamp(currentPointer.y * 0.24, -0.28, 0.3);

      // Visor scan bar sweep + blinking eyes
      scanBar.position.x = Math.sin(elapsed * 2.9) * 0.46;
      const blinkWave = Math.sin(elapsed * 0.9);
      const eyeScaleY = blinkWave > 0.992 ? 0.18 : 1;
      leftEye.scale.y = eyeScaleY;
      rightEye.scale.y = eyeScaleY;

      // Gyroscopic rings & satellites
      outerRing.rotation.z = elapsed * 0.35;
      innerRing.rotation.z = -elapsed * 0.52;
      holoCage.rotation.y = elapsed * 0.25;
      coreCenter.rotation.y = elapsed * 1.8;
      coreCenter.rotation.x = elapsed * 1.2;
      coreLight.intensity = 2.4 + Math.sin(elapsed * 3.1) * 0.55;
      particles.rotation.y = elapsed * 0.08;

      droneMeshes.forEach((drone, i) => {
        const a = elapsed * (modeRef.current === 'mobile' ? 1.15 : 0.72) + (i / 3) * Math.PI * 2;
        const radius = modeRef.current === 'mobile' ? 2.0 : 2.24;
        drone.position.set(
          Math.cos(a) * radius,
          Math.sin(a * 1.4 + i) * 0.55,
          Math.sin(a) * (radius * 0.65)
        );
        drone.rotation.y = a * 2;
      });

      // Throttled DOM telemetry readout (avoid React re-renders)
      if (now - lastHudUpdate > 110) {
        lastHudUpdate = now;
        const yawDeg = Math.round(THREE.MathUtils.radToDeg(headGroup.rotation.y));
        const pitchDeg = Math.round(THREE.MathUtils.radToDeg(headGroup.rotation.x));
        if (yawReadoutRef.current) yawReadoutRef.current.textContent = `YAW ${yawDeg >= 0 ? '+' : ''}${yawDeg}°`;
        if (pitchReadoutRef.current) pitchReadoutRef.current.textContent = `PITCH ${pitchDeg >= 0 ? '+' : ''}${pitchDeg}°`;
      }

      renderer.render(scene, camera);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      host.removeEventListener('pointerdown', handlePointerDown);
      host.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('pointermove', handleWindowMove);

      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh || obj instanceof THREE.Points) {
          obj.geometry?.dispose();
          const mat = obj.material;
          if (Array.isArray(mat)) {
            mat.forEach((m) => m.dispose());
          } else {
            mat?.dispose();
          }
        }
      });

      renderer.dispose();
      if (renderer.domElement.parentNode === host) {
        host.removeChild(renderer.domElement);
      }
    };
  }, []);

  const meta = MODE_META[mode];

  return (
    <div className="hud-frame avatar-stage" aria-label="Interactive 3D robotics avatar viewport">
      <div className="avatar-topbar">
        <span className="avatar-id">
          <Cpu size={14} style={{ color: meta.accentCss }} />
          <span>{meta.unitTag}</span>
        </span>
        <span style={{ color: meta.accentCss }}>
          {isPaused ? 'STATIC POSE' : 'TRACKING LIVE'}
        </span>
      </div>

      <div className="avatar-viewport">
        {webglFailed ? (
          <div className="avatar-fallback">
            <div>
              <svg width="160" height="160" viewBox="0 0 160 160" fill="none" aria-hidden="true">
                <circle cx="80" cy="80" r="68" stroke="var(--cyan)" strokeOpacity="0.35" strokeDasharray="6 6" />
                <rect x="42" y="42" width="76" height="58" rx="14" stroke="var(--cyan)" strokeWidth="2.5" fill="var(--bg-elev)" />
                <rect x="52" y="58" width="56" height="22" rx="6" fill="#05070B" stroke="var(--emerald)" />
                <circle cx="66" cy="69" r="5" fill="var(--cyan)" />
                <circle cx="94" cy="69" r="5" fill="var(--cyan)" />
                <path d="M60 112H100L110 132H50L60 112Z" stroke="var(--cyan)" strokeWidth="2" fill="var(--bg-elev)" />
              </svg>
              <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
                HOLOGRAPHIC 2D FALLBACK // WEBGL UNAVAILABLE
              </p>
            </div>
          </div>
        ) : (
          <div ref={hostRef} className="avatar-canvas-host" />
        )}

        <div className="avatar-reticle" aria-hidden="true">
          <div className="reticle-row">
            <span className="telemetry-tag" ref={yawReadoutRef}>YAW +0°</span>
            <span className="telemetry-tag" ref={pitchReadoutRef}>PITCH +0°</span>
          </div>
          <div className="reticle-row">
            <span className="telemetry-tag">DRAG TO ORBIT</span>
            <span className="telemetry-tag" style={{ color: meta.accentCss }}>
              MODE // {meta.label}
            </span>
          </div>
        </div>
      </div>

      <div className="avatar-controls">
        <div className="mode-group" role="group" aria-label="Avatar telemetry mode">
          {(['optic', 'shell', 'mobile'] as AvatarMode[]).map((m) => (
            <button
              key={m}
              type="button"
              className="mode-btn"
              data-mode={m}
              aria-pressed={mode === m}
              onClick={() => onModeChange(m)}
            >
              {MODE_META[m].label}
            </button>
          ))}
        </div>

        <button
          type="button"
          className="pause-btn"
          onClick={() => setIsPaused((prev) => !prev)}
          aria-label={isPaused ? 'Play avatar animation' : 'Pause avatar animation'}
        >
          {isPaused ? <Play size={14} /> : <Pause size={14} />}
          <span>{isPaused ? 'Play' : 'Pause'}</span>
        </button>
      </div>
    </div>
  );
}
