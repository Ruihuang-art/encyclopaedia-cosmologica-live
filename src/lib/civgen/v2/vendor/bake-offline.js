// @ts-nocheck — verbatim snapshot of 猪's pc29q-jwst16 (2026-10-07). See civgen/v2/README.md
/**
 * Offline GPU bake → RGBA8 volume bytes (for public/volumes/).
 * Uses 2D render targets + readPixels (3D RT readback is unreliable).
 */
import * as THREE from 'three';
import { __NEBULA_SHADERS } from './nebula.js';

const { bakeVert, bakeDensityFrag, bakeLightFrag } = __NEBULA_SHADERS;

function yieldFrame() {
  return new Promise((r) => requestAnimationFrame(r));
}

/**
 * @param {THREE.WebGLRenderer} renderer
 * @param {{ size?: number, structureRadius?: number, seed?: number, onProgress?: (p:number)=>void }} opts
 */
export async function bakeNebulaVolume(renderer, opts = {}) {
  const size = opts.size ?? 128;
  const R = opts.structureRadius ?? 8;
  const halfSize = R * 2.0;
  const seed = opts.seed ?? 3.1;
  const extinction = 1.6 / (R / 8);
  const onProgress = opts.onProgress || (() => {});

  const rtOpts = {
    format: THREE.RGBAFormat,
    type: THREE.UnsignedByteType,
    minFilter: THREE.LinearFilter,
    magFilter: THREE.LinearFilter,
    depthBuffer: false,
    stencilBuffer: false,
  };

  const sliceRT = new THREE.WebGLRenderTarget(size, size, rtOpts);
  const densityData = new Uint8Array(size * size * size * 4);
  const out = new Uint8Array(size * size * size * 4);
  const slice = new Uint8Array(size * size * 4);

  const quadGeo = new THREE.PlaneGeometry(2, 2);
  const cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

  const densityMat = new THREE.ShaderMaterial({
    vertexShader: bakeVert,
    fragmentShader: bakeDensityFrag,
    uniforms: {
      uSliceZ: { value: 0 },
      uHalfSize: { value: halfSize },
      uR: { value: R },
      uSeed: { value: seed },
      uCoverage: { value: 1.12 },
    },
    depthTest: false,
    depthWrite: false,
  });

  const densityTex = new THREE.Data3DTexture(densityData, size, size, size);
  densityTex.format = THREE.RGBAFormat;
  densityTex.type = THREE.UnsignedByteType;
  densityTex.minFilter = THREE.LinearFilter;
  densityTex.magFilter = THREE.LinearFilter;
  densityTex.wrapS = densityTex.wrapT = densityTex.wrapR = THREE.ClampToEdgeWrapping;
  densityTex.flipY = false;
  densityTex.unpackAlignment = 1;
  densityTex.needsUpdate = true;

  const lightMat = new THREE.ShaderMaterial({
    vertexShader: bakeVert,
    fragmentShader: bakeLightFrag,
    uniforms: {
      uSliceZ: { value: 0 },
      uHalfSize: { value: halfSize },
      uDensityTex: { value: densityTex },
      uStarLocal: { value: new THREE.Vector3(0, 0, 0) },
      uExtinction: { value: extinction },
    },
    depthTest: false,
    depthWrite: false,
  });

  const quad = new THREE.Mesh(quadGeo, densityMat);
  quad.frustumCulled = false;
  const bakeScene = new THREE.Scene();
  bakeScene.add(quad);

  const prevXr = renderer.xr.enabled;
  renderer.xr.enabled = false;
  const prevAutoClear = renderer.autoClear;
  renderer.autoClear = true;

  const total = size * 2;
  let done = 0;

  // Pass 1: density → CPU array (via 2D RT)
  quad.material = densityMat;
  for (let z = 0; z < size; z++) {
    densityMat.uniforms.uSliceZ.value = (z + 0.5) / size;
    renderer.setRenderTarget(sliceRT);
    renderer.clear();
    renderer.render(bakeScene, cam);
    renderer.readRenderTargetPixels(sliceRT, 0, 0, size, size, slice);
    densityData.set(slice, z * size * size * 4);
    done += 1;
    if ((z & 3) === 0) {
      onProgress(done / total);
      await yieldFrame();
    }
  }

  // sanity: density must not be empty
  let densNonZero = 0;
  for (let i = 0; i < densityData.length; i += 16) {
    if (densityData[i] > 1 || densityData[i + 3] > 1) densNonZero += 1;
  }
  if (densNonZero < 8) {
    throw new Error(`density bake empty (nonzero~${densNonZero}); WebGL bake failed`);
  }
  densityTex.needsUpdate = true;

  // Pass 2: light → out
  quad.material = lightMat;
  for (let z = 0; z < size; z++) {
    lightMat.uniforms.uSliceZ.value = (z + 0.5) / size;
    renderer.setRenderTarget(sliceRT);
    renderer.clear();
    renderer.render(bakeScene, cam);
    renderer.readRenderTargetPixels(sliceRT, 0, 0, size, size, slice);
    out.set(slice, z * size * size * 4);
    done += 1;
    if ((z & 3) === 0) {
      onProgress(done / total);
      await yieldFrame();
    }
  }

  renderer.setRenderTarget(null);
  renderer.autoClear = prevAutoClear;
  renderer.xr.enabled = prevXr;

  let outNonZero = 0;
  for (let i = 0; i < out.length; i += 16) {
    if (out[i] > 1 || out[i + 3] > 1) outNonZero += 1;
  }
  if (outNonZero < 8) {
    throw new Error(`light bake empty (nonzero~${outNonZero})`);
  }

  sliceRT.dispose();
  densityMat.dispose();
  lightMat.dispose();
  densityTex.dispose();
  quadGeo.dispose();

  onProgress(1);
  return {
    data: out,
    meta: {
      size,
      structureRadius: R,
      halfSize,
      seed,
      extinction,
      format: 'rgba8',
      lightSteps: 48,
      bytes: out.byteLength,
      densNonZero,
      outNonZero,
    },
  };
}

export async function runBrowserBake(size = 128) {
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(4, size);
  canvas.height = Math.max(4, size);
  document.body.appendChild(canvas);
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: false,
    alpha: false,
    powerPreference: 'high-performance',
    preserveDrawingBuffer: true,
  });
  if (!renderer.capabilities.isWebGL2) {
    throw new Error('WebGL2 required for 3D volume bake');
  }
  const status = document.getElementById('status');
  const set = (m) => {
    if (status) status.textContent = m;
    console.log('[bake]', m);
  };
  set(`烘焙中 ${size}³…`);
  const { data, meta } = await bakeNebulaVolume(renderer, {
    size,
    onProgress: (p) => set(`烘焙中 ${size}³… ${Math.round(p * 100)}%`),
  });
  window.__NEBULA_BAKE__ = { data, meta, done: false, uploaded: false };
  const params = new URLSearchParams(location.search);
  const upload = params.get('upload');
  if (upload) {
    set(`上传体积贴图… ${(meta.bytes / 1e6).toFixed(1)} MB`);
    await fetch(upload, {
      method: 'POST',
      headers: { 'Content-Type': 'application/octet-stream' },
      body: data,
    }).then((r) => {
      if (!r.ok) throw new Error(`upload ${r.status}`);
    });
    window.__NEBULA_BAKE__.uploaded = true;
  }
  window.__NEBULA_BAKE__.done = true;
  set(`完成 ${size}³ · ${(meta.bytes / 1e6).toFixed(1)} MB · nz=${meta.outNonZero}`);
  renderer.dispose();
  return window.__NEBULA_BAKE__;
}

if (typeof window !== 'undefined' && document?.getElementById?.('bake-root')) {
  const params = new URLSearchParams(location.search);
  const size = Number(params.get('size') || 128);
  runBrowserBake(size).catch((err) => {
    console.error(err);
    window.__NEBULA_BAKE__ = { done: true, error: String(err) };
    const status = document.getElementById('status');
    if (status) status.textContent = `失败: ${err}`;
  });
}
