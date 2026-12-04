import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { computeMorphWeights, dampValue } from '../utils/scrollTimeline';

interface LiquidChromeStageProps {
  progressRef: React.MutableRefObject<number>;
  reducedMotion: boolean;
}

function detectSoftwareWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

/**
 * Builds a dark luxury photographic studio environment for PMREM reflections:
 * jet-black enclosure with elongated Cerulean Blue (#007BA7), Neon Rose (#FF2D95),
 * and cool architectural white studio softbox panels so liquid chrome reflects
 * crisp luxury highlights instead of grey walls.
 */
function createLuxuryDarkStudioScene(): THREE.Scene {
  const studio = new THREE.Scene();
  studio.background = new THREE.Color(0x050507);

  const panelGeo = new THREE.PlaneGeometry(1, 1);

  const addSoftbox = (
    color: number,
    intensity: number,
    pos: [number, number, number],
    rot: [number, number, number],
    scale: [number, number, number],
  ) => {
    const mat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(color).multiplyScalar(intensity),
      side: THREE.DoubleSide,
    });
    const mesh = new THREE.Mesh(panelGeo, mat);
    mesh.position.set(...pos);
    mesh.rotation.set(...rot);
    mesh.scale.set(...scale);
    studio.add(mesh);
  };

  // Elongated Cerulean Blue left key softbox
  addSoftbox(0x007ba7, 5.5, [-9, 2.5, 5], [0, Math.PI / 3, 0], [3.2, 11, 1]);
  // Crisp bright cerulean-white specular ribbon overhead
  addSoftbox(0xc7ecff, 3.8, [-1.5, 9.5, 2], [Math.PI / 2, 0, 0.25], [10, 2.2, 1]);
  // Elongated Neon Rose right rim softbox
  addSoftbox(0xff2d95, 5.2, [9.5, -1.2, 4.5], [0, -Math.PI / 2.8, 0], [3.0, 10.5, 1]);
  // Subtle lower rose reflection strip
  addSoftbox(0xff2d95, 2.2, [3, -8.5, 3], [-Math.PI / 2.2, 0, -0.2], [8, 1.8, 1]);
  // Deep architectural backlight rim bar
  addSoftbox(0xf5f5f7, 2.8, [0, 2.5, -10], [0, 0, 0], [11, 1.4, 1]);

  return studio;
}

/**
 * Scroll-controlled Three.js iridescent liquid-chrome & cybernetic monolith sculpture.
 * Mounts once, reads scroll progress from progressRef without React re-renders,
 * uses a custom luxury dark-studio PMREM environment, and paces frames safely via
 * afterDraw on software WebGL.
 */
export function LiquidChromeStage({ progressRef, reducedMotion }: LiquidChromeStageProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const reducedMotionRef = useRef(reducedMotion);
  reducedMotionRef.current = reducedMotion;
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareWebGL();
    let renderer: THREE.WebGLRenderer;

    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    const width = Math.max(container.clientWidth, 320);
    const height = Math.max(container.clientHeight, 320);
    const aspect = width / height;

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = false;
    renderer.setClearColor(0x0a0a0a, 1);

    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0a0a0a);
    scene.fog = new THREE.FogExp2(0x0a0a0a, 0.058);

    const camera = new THREE.PerspectiveCamera(40, aspect, 0.1, 100);
    camera.position.set(0, 0.1, 6.4);

    // Custom dark-studio PMREM environment so liquid chrome reflects crisp cerulean & neon rose softboxes
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const studioScene = createLuxuryDarkStudioScene();
    const envTarget = pmremGenerator.fromScene(studioScene, 0.035);
    scene.environment = envTarget.texture;
    pmremGenerator.dispose();
    studioScene.traverse((obj) => {
      if ((obj as THREE.Mesh).isMesh) {
        const mesh = obj as THREE.Mesh;
        mesh.geometry.dispose();
        if (Array.isArray(mesh.material)) mesh.material.forEach((m) => m.dispose());
        else mesh.material.dispose();
      }
    });

    // Controlled Dual-Colour Studio Lighting Rig
    const hemiLight = new THREE.HemisphereLight(0x7cc7e6, 0x0a0a0a, 0.45);
    scene.add(hemiLight);

    const ceruleanKey = new THREE.DirectionalLight(0x007ba7, 3.8);
    ceruleanKey.position.set(-4.2, 3.4, 4.4);
    scene.add(ceruleanKey);

    const roseRim = new THREE.DirectionalLight(0xff2d95, 3.2);
    roseRim.position.set(4.8, -1.6, 3.5);
    scene.add(roseRim);

    const overheadSpec = new THREE.PointLight(0xf5f5f7, 5.5, 16);
    overheadSpec.position.set(0.8, 4.4, 3.2);
    scene.add(overheadSpec);

    const ceruleanFillPoint = new THREE.PointLight(0x007ba7, 8.5, 14);
    ceruleanFillPoint.position.set(-2.6, -1.8, 2.8);
    scene.add(ceruleanFillPoint);

    const roseFillPoint = new THREE.PointLight(0xff2d95, 7.2, 14);
    roseFillPoint.position.set(3.8, 1.6, 2.4);
    scene.add(roseFillPoint);

    // Composite 7-part Procedural Sculpture Group (offset to right half on wide screens so left copy stays clear)
    const sculptureGroup = new THREE.Group();
    const getEditorialOffsetX = (w: number, h: number) => (w / h >= 1.22 ? 1.38 : 0);
    sculptureGroup.position.x = getEditorialOffsetX(width, height);
    scene.add(sculptureGroup);

    // Part 1: Primary Silhouette — Molten Liquid Chrome Core with organic GLSL wave displacement
    const chromeUniforms = {
      uTime: { value: 0 },
      uRipple: { value: 0.25 },
      uPointer: { value: new THREE.Vector2(0, 0) },
    };

    const liquidCoreGeo = new THREE.IcosahedronGeometry(1.16, 36);
    const liquidCoreMat = new THREE.MeshPhysicalMaterial({
      color: 0xcbd5df,
      metalness: 0.98,
      roughness: 0.08,
      clearcoat: 1.0,
      clearcoatRoughness: 0.06,
      iridescence: 0.9,
      iridescenceIOR: 1.5,
      envMapIntensity: 1.75,
    });

    liquidCoreMat.onBeforeCompile = (shader) => {
      shader.uniforms.uTime = chromeUniforms.uTime;
      shader.uniforms.uRipple = chromeUniforms.uRipple;
      shader.uniforms.uPointer = chromeUniforms.uPointer;

      shader.vertexShader =
        `
        uniform float uTime;
        uniform float uRipple;
        uniform vec2 uPointer;
        ` + shader.vertexShader;

      shader.vertexShader = shader.vertexShader.replace(
        '#include <begin_vertex>',
        `
        #include <begin_vertex>
        float waveA = sin(position.x * 2.6 + position.y * 1.4 + uTime * 1.1 + uPointer.x * 1.2);
        float waveB = cos(position.y * 3.2 - position.z * 1.6 - uTime * 0.9 + uPointer.y * 1.1);
        float waveC = sin((position.z * 2.4 - position.x * 2.1) + uTime * 0.75);
        float disp = (waveA * waveB * 0.62 + waveC * 0.38) * (0.12 + uRipple * 0.24);
        transformed += normal * disp;
        `,
      );
    };

    const liquidCoreMesh = new THREE.Mesh(liquidCoreGeo, liquidCoreMat);
    sculptureGroup.add(liquidCoreMesh);

    // Part 2 & 3: Upper & Lower Matte-Anodized Obsidian Cybernetic Armor Arcs (roughness delta >= 0.32)
    const obsidianShellMat = new THREE.MeshStandardMaterial({
      color: 0x13141a,
      metalness: 0.78,
      roughness: 0.42,
      envMapIntensity: 1.25,
    });

    const upperShellGeo = new THREE.CylinderGeometry(1.36, 1.54, 0.3, 48, 1, false, 0, Math.PI * 1.36);
    const upperShell = new THREE.Mesh(upperShellGeo, obsidianShellMat);
    upperShell.position.y = 0.84;
    upperShell.rotation.z = 0.14;
    sculptureGroup.add(upperShell);

    const lowerShellGeo = new THREE.CylinderGeometry(1.54, 1.32, 0.3, 48, 1, false, Math.PI * 0.64, Math.PI * 1.36);
    const lowerShell = new THREE.Mesh(lowerShellGeo, obsidianShellMat);
    lowerShell.position.y = -0.84;
    lowerShell.rotation.z = -0.14;
    sculptureGroup.add(lowerShell);

    // Part 4: Precision Cerulean Architectural Ring
    const ceruleanRingGeo = new THREE.TorusGeometry(1.82, 0.024, 18, 96);
    const ceruleanRingMat = new THREE.MeshPhysicalMaterial({
      color: 0x007ba7,
      emissive: 0x005878,
      emissiveIntensity: 0.95,
      metalness: 0.94,
      roughness: 0.14,
      clearcoat: 0.9,
    });
    const ceruleanRing = new THREE.Mesh(ceruleanRingGeo, ceruleanRingMat);
    ceruleanRing.rotation.x = Math.PI * 0.36;
    ceruleanRing.rotation.y = 0.28;
    sculptureGroup.add(ceruleanRing);

    // Part 5: Precision Neon Rose Counter-Orbital Ring
    const roseRingGeo = new THREE.TorusGeometry(2.14, 0.018, 16, 96);
    const roseRingMat = new THREE.MeshPhysicalMaterial({
      color: 0xff2d95,
      emissive: 0xa6155d,
      emissiveIntensity: 0.95,
      metalness: 0.92,
      roughness: 0.16,
      clearcoat: 0.9,
    });
    const roseRing = new THREE.Mesh(roseRingGeo, roseRingMat);
    roseRing.rotation.x = -Math.PI * 0.28;
    roseRing.rotation.z = 0.42;
    sculptureGroup.add(roseRing);

    // Part 6: Grounded Contact Halo Plane beneath sculpture
    const groundRingGeo = new THREE.RingGeometry(1.15, 2.45, 64);
    const groundRingMat = new THREE.MeshBasicMaterial({
      color: 0x007ba7,
      transparent: true,
      opacity: 0.12,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const groundDisc = new THREE.Mesh(groundRingGeo, groundRingMat);
    groundDisc.rotation.x = -Math.PI / 2;
    groundDisc.position.set(sculptureGroup.position.x, -2.14, 0);
    scene.add(groundDisc);

    // Part 7: Instanced Floating Liquid Chrome Droplets (36 instances)
    const dropletCount = 36;
    const dropletGeo = new THREE.OctahedronGeometry(0.048, 2);
    const dropletMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      metalness: 0.96,
      roughness: 0.12,
      envMapIntensity: 1.7,
    });
    const droplets = new THREE.InstancedMesh(dropletGeo, dropletMat, dropletCount);
    droplets.frustumCulled = false;

    const dropletSeeds: Array<{ radius: number; angle: number; y: number; speed: number; scale: number }> = [];
    const _dummy = new THREE.Object3D();
    const _tint = new THREE.Color();

    for (let i = 0; i < dropletCount; i++) {
      const seed = {
        radius: 1.65 + (i % 6) * 0.22,
        angle: (i / dropletCount) * Math.PI * 2,
        y: ((i % 9) - 4) * 0.34,
        speed: 0.18 + (i % 5) * 0.05,
        scale: 0.62 + (i % 4) * 0.28,
      };
      dropletSeeds.push(seed);
      _dummy.position.set(
        Math.cos(seed.angle) * seed.radius,
        seed.y,
        Math.sin(seed.angle) * seed.radius,
      );
      _dummy.scale.setScalar(seed.scale);
      _dummy.updateMatrix();
      droplets.setMatrixAt(i, _dummy.matrix);

      if (i % 3 === 0) _tint.setHex(0x52b6dc);
      else if (i % 3 === 1) _tint.setHex(0xff6ab5);
      else _tint.setHex(0xdbe2ea);
      droplets.setColorAt(i, _tint);
    }
    droplets.instanceMatrix.needsUpdate = true;
    if (droplets.instanceColor) droplets.instanceColor.needsUpdate = true;
    droplets.computeBoundingSphere();
    sculptureGroup.add(droplets);

    const pointerTarget = { x: 0, y: 0 };
    const pointerCurrent = { x: 0, y: 0 };
    let smoothedProgress = progressRef.current;
    let frameId = 0;
    let disposed = false;
    let lastNow = performance.now();
    let elapsed = 0;
    let isVisible = true;

    const handlePointerMove = (e: PointerEvent) => {
      pointerTarget.x = (e.clientX / window.innerWidth - 0.5) * 2;
      pointerTarget.y = -(e.clientY / window.innerHeight - 0.5) * 2;
      if (isSoftwareGl) requestRender();
    };

    const handleResize = () => {
      if (!container || disposed) return;
      const w = Math.max(container.clientWidth, 320);
      const h = Math.max(container.clientHeight, 320);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      const offsetX = getEditorialOffsetX(w, h);
      sculptureGroup.position.x = offsetX;
      groundDisc.position.x = offsetX;
      if (isSoftwareGl) requestRender();
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible && isSoftwareGl) {
          requestRender();
        }
      },
      { threshold: 0.05 },
    );
    observer.observe(container);

    let renderBusy = false;
    let renderDirty = false;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function updateScene(dt: number) {
      const targetProgress = progressRef.current;
      smoothedProgress = reducedMotionRef.current
        ? targetProgress
        : dampValue(smoothedProgress, targetProgress, 9.0, dt);

      pointerCurrent.x = dampValue(pointerCurrent.x, pointerTarget.x, 5.5, dt);
      pointerCurrent.y = dampValue(pointerCurrent.y, pointerTarget.y, 5.5, dt);

      if (!reducedMotionRef.current) {
        elapsed += dt;
      }

      const morph = computeMorphWeights(smoothedProgress);

      chromeUniforms.uTime.value = elapsed + smoothedProgress * 4.8;
      chromeUniforms.uRipple.value = morph.chromeRipples;
      chromeUniforms.uPointer.value.set(pointerCurrent.x, pointerCurrent.y);

      sculptureGroup.rotation.y = morph.rotationY + pointerCurrent.x * 0.25;
      sculptureGroup.rotation.x = pointerCurrent.y * 0.16 + morph.monolithSplit * 0.14;

      const splitOffset = 0.84 + morph.monolithSplit * 0.92;
      upperShell.position.y = splitOffset;
      upperShell.rotation.y = smoothedProgress * Math.PI * 1.4;
      lowerShell.position.y = -splitOffset;
      lowerShell.rotation.y = -smoothedProgress * Math.PI * 1.4;

      ceruleanRing.rotation.z = elapsed * 0.25 + smoothedProgress * Math.PI * 1.6;
      ceruleanRing.position.y = (morph.ringElevation - 0.5) * 0.35;

      roseRing.rotation.y = -elapsed * 0.22 - smoothedProgress * Math.PI * 1.9;
      roseRing.scale.setScalar(0.92 + morph.monolithSplit * 0.2);

      ceruleanKey.intensity = 3.0 * morph.ceruleanIntensity;
      roseRim.intensity = 2.8 * morph.roseIntensity;
      ceruleanFillPoint.intensity = 7.0 * morph.ceruleanIntensity;
      roseFillPoint.intensity = 6.8 * morph.roseIntensity;

      for (let i = 0; i < dropletCount; i++) {
        const s = dropletSeeds[i];
        const a = s.angle + elapsed * s.speed * 0.55 + smoothedProgress * 2.4;
        const r = s.radius + morph.monolithSplit * 0.45;
        _dummy.position.set(
          Math.cos(a) * r,
          s.y + Math.sin(a * 1.4) * 0.18,
          Math.sin(a) * r,
        );
        _dummy.rotation.set(a * 0.7, a, 0);
        _dummy.scale.setScalar(s.scale * (0.85 + morph.chromeRipples * 0.32));
        _dummy.updateMatrix();
        droplets.setMatrixAt(i, _dummy.matrix);
      }
      droplets.instanceMatrix.needsUpdate = true;

      camera.position.z = dampValue(camera.position.z, morph.cameraZ, 6.0, dt);
      camera.lookAt(0, 0, 0);
    }

    function requestRender() {
      if (disposed) return;
      if (renderBusy) {
        renderDirty = true;
        return;
      }
      renderBusy = true;
      frameId = requestAnimationFrame((now) => {
        if (disposed) return;
        const dt = Math.min((now - lastNow) / 1000, 0.05);
        lastNow = now;
        renderDirty = false;
        updateScene(dt);
        renderer.render(scene, camera);
        const done = () => {
          renderBusy = false;
          if (!disposed && (renderDirty || Math.abs(progressRef.current - smoothedProgress) > 0.002)) {
            requestRender();
          }
        };
        if (isSoftwareGl) afterDraw(done);
        else done();
      });
    }

    function gpuLoop(now: number) {
      if (disposed) return;
      const dt = Math.min((now - lastNow) / 1000, 0.05);
      lastNow = now;
      if (isVisible) {
        updateScene(dt);
        renderer.render(scene, camera);
      }
      frameId = requestAnimationFrame(gpuLoop);
    }

    const handleProgressEvent = () => {
      if (isSoftwareGl && isVisible) {
        requestRender();
      }
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('resize', handleResize);
    window.addEventListener('somir-cinematic-progress', handleProgressEvent);

    if (isSoftwareGl) {
      updateScene(0.016);
      renderer.render(scene, camera);
    } else {
      renderer.compile(scene, camera);
      frameId = requestAnimationFrame(gpuLoop);
    }

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      observer.disconnect();
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('somir-cinematic-progress', handleProgressEvent);

      liquidCoreGeo.dispose();
      liquidCoreMat.dispose();
      upperShellGeo.dispose();
      lowerShellGeo.dispose();
      obsidianShellMat.dispose();
      ceruleanRingGeo.dispose();
      ceruleanRingMat.dispose();
      roseRingGeo.dispose();
      roseRingMat.dispose();
      groundRingGeo.dispose();
      groundRingMat.dispose();
      dropletGeo.dispose();
      dropletMat.dispose();
      envTarget.dispose();
      renderer.dispose();
    };
  }, [progressRef]);

  if (webglFailed) {
    return (
      <div
        data-testid="liquid-chrome-fallback"
        className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#0A0A0A]"
      >
        <div
          className="animate-liquid-morph h-64 w-64 sm:h-80 sm:w-80"
          style={{
            background:
              'radial-gradient(circle at 32% 30%, #F5F5F7 0%, #007BA7 36%, #141418 68%, #FF2D95 100%)',
            boxShadow:
              '0 0 80px rgba(0, 123, 167, 0.3), inset 0 0 40px rgba(255, 45, 149, 0.35)',
          }}
        />
      </div>
    );
  }

  return (
    <div
      ref={mountRef}
      data-testid="liquid-chrome-canvas"
      className="h-full w-full"
      aria-label="Interactive three-dimensional liquid chrome monolith driven by scroll progress"
    />
  );
}
