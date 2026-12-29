/* =========================================================
   一园洋浦 · 简化立体校园沙盘
   - 以官方数字孪生地图的公开平面参数为依据
   - 立面、屋顶细节、材质与场景布置为本原型重新设计
   ========================================================= */

import * as THREE from "three";
import { OrbitControls } from "../vendor/controls/OrbitControls.js";

const DEG = Math.PI / 180;
const HEIGHT_SCALE = 1.4;
const BASE_Y = 0.86;
const HOME_THETA = -0.57;
const HOME_PHI = 0.94;
const CAMERA_RADIUS = 2700;

const WALL_BY_CATEGORY = {
  academic: "#ede6d8",
  culture: "#eee6d8",
  sports: "#e5e8e0",
  living: "#efe4d1",
  service: "#e9e3d6",
  landmark: "#e9e4d6",
};

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

function hashString(input) {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function mulberry32(seed) {
  let a = seed >>> 0;
  return function random() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shapeFromXZ(points) {
  const shape = new THREE.Shape();
  points.forEach(([x, z], i) => {
    if (i === 0) shape.moveTo(x, -z);
    else shape.lineTo(x, -z);
  });
  shape.closePath();
  return shape;
}

function flatGeometryFromXZ(points, y = 0) {
  const geometry = new THREE.ShapeGeometry(shapeFromXZ(points));
  geometry.rotateX(-Math.PI / 2);
  if (y) geometry.translate(0, y, 0);
  return geometry;
}

function roundedRectPath(ctx, x, y, w, h, r) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

function parseHex(hex) {
  return new THREE.Color(hex);
}

function median(array) {
  const sorted = [...array].sort((a, b) => a - b);
  return sorted[Math.floor(sorted.length / 2)];
}

export class CampusScene {
  constructor({ container, labelLayer, data, labels = [], onSelect, onHover }) {
    this.container = container;
    this.labelLayer = labelLayer;
    this.data = data;
    this.onSelect = onSelect || (() => {});
    this.onHover = onHover || (() => {});
    this.labelConfig = labels;
    this.labelEls = [];
    this.labelLayerKey = new Map();
    this.objectIndex = new Map();
    this.pickables = [];
    this.highlightMaterials = new Map();
    this.highlightState = new Map();
    this.layerVisibility = {
      buildings: true,
      water: true,
      sports: true,
      roads: true,
      greens: true,
    };
    this.selectedId = null;
    this.hoveredId = null;
    this.active = false;
    this.ready = false;
    this.raf = 0;
    this.viewTween = null;
    this.clock = new THREE.Clock();
    this.reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
    this._tmpColor = new THREE.Color();
    this._tmpVector = new THREE.Vector3();
    this._raycaster = new THREE.Raycaster();
    this._pointerNdc = new THREE.Vector2();
    this._hoverRaf = 0;
    this._pointer = null;
    this._pointerDown = null;
    this._waterUniforms = [];
    this._tick = this._tick.bind(this);

    this._initRenderer();
    this._initScene();
    this._buildWorld();
    this._initCamera();
    this._initControls();
    this._initLabels();
    this._bindEvents();
    this._completeFirstFrame = true;
    this._refreshSelectionVisuals();
    this._renderOnce();
    // The diorama is static apart from camera, water shader and selection
    // overlays, so the sun shadow map only needs one render until a layer is
    // toggled. This cuts per-frame draw calls roughly in half.
    this.renderer.shadowMap.autoUpdate = false;
    this.ready = true;
  }

  /* ---------------------------------------------------------
     initialization
     --------------------------------------------------------- */

  _initRenderer() {
    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    this.renderer.setClearColor(0x000000, 0);
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.04;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.domElement.setAttribute("aria-hidden", "true");
    this.renderer.domElement.className = "campus-webgl";
    this.container.appendChild(this.renderer.domElement);
    this.maxAnisotropy = Math.min(8, this.renderer.capabilities.getMaxAnisotropy());
  }

  _initScene() {
    this.scene = new THREE.Scene();
    this.layers = {};
    for (const key of ["buildings", "water", "sports", "roads", "greens"]) {
      const group = new THREE.Group();
      group.name = `layer-${key}`;
      this.scene.add(group);
      this.layers[key] = group;
    }

    const hemi = new THREE.HemisphereLight(0xfff5e3, 0x6b7c65, 2.05);
    this.scene.add(hemi);
    const ambient = new THREE.AmbientLight(0xffffff, 0.34);
    this.scene.add(ambient);

    this.sun = new THREE.DirectionalLight(0xfff0d5, 3.1);
    this.sun.position.set(-640, 1250, 780);
    this.sun.target.position.set(0, 0, 30);
    this.sun.castShadow = true;
    this.sun.shadow.mapSize.set(2048, 2048);
    this.sun.shadow.camera.left = -850;
    this.sun.shadow.camera.right = 850;
    this.sun.shadow.camera.top = 850;
    this.sun.shadow.camera.bottom = -850;
    this.sun.shadow.camera.near = 200;
    this.sun.shadow.camera.far = 3100;
    this.sun.shadow.bias = -0.00035;
    this.sun.shadow.normalBias = 1.2;
    this.scene.add(this.sun);
    this.scene.add(this.sun.target);

    const fill = new THREE.DirectionalLight(0xcfe6ff, 0.9);
    fill.position.set(650, 520, -650);
    this.scene.add(fill);

    this.facadeTextures = new Map();
    this.shared = {
      roofEquipMat: new THREE.MeshStandardMaterial({
        color: 0xc4bfae,
        roughness: 0.9,
      }),
      roofEquipDarkMat: new THREE.MeshStandardMaterial({
        color: 0x9ca8a4,
        roughness: 0.86,
      }),
      plinthMat: new THREE.MeshStandardMaterial({
        color: 0xd2c8b5,
        roughness: 0.94,
      }),
      trunkMat: new THREE.MeshStandardMaterial({
        color: 0x7a6048,
        roughness: 1,
        flatShading: true,
      }),
      leafMat: new THREE.MeshStandardMaterial({
        color: 0xffffff,
        roughness: 0.95,
        flatShading: true,
      }),
      stoneMat: new THREE.MeshStandardMaterial({
        color: 0xb7b5a6,
        roughness: 0.95,
        flatShading: true,
      }),
    };
  }

  _initCamera() {
    const width = Math.max(320, this.container.clientWidth || 900);
    const height = Math.max(320, this.container.clientHeight || 700);
    this.width = width;
    this.height = height;
    this.aspect = width / height;
    this.renderer.setSize(width, height, false);
    this.camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 1, 7000);
    this.homeTarget = new THREE.Vector3(0, 10, 38);
    this.camera.position
      .setFromSphericalCoords(CAMERA_RADIUS, HOME_PHI, HOME_THETA)
      .add(this.homeTarget);
    this.camera.lookAt(this.homeTarget);
    this.camera.zoom = 1;
    this.camera.updateProjectionMatrix();
    this.camera.updateMatrixWorld(true);
    this.camera.matrixWorldInverse.copy(this.camera.matrixWorld).invert();
    this._measureProjectedBounds();
    this._refreshFrustum();
  }

  _measureProjectedBounds() {
    // Use the campus boundary + plausible roof height to derive a comfortable
    // fit independent of the final viewport aspect. This is orientation-specific
    // to the home camera and is only used for fitting.
    let minX = Infinity;
    let maxX = -Infinity;
    let minY = Infinity;
    let maxY = -Infinity;
    const points = this.data.boundary.map(([x, z]) => [x, z]);
    for (const [x, z] of points) {
      for (const y of [0, 34]) {
        this._tmpVector.set(x, y, z).applyMatrix4(this.camera.matrixWorldInverse);
        minX = Math.min(minX, this._tmpVector.x);
        maxX = Math.max(maxX, this._tmpVector.x);
        minY = Math.min(minY, this._tmpVector.y);
        maxY = Math.max(maxY, this._tmpVector.y);
      }
    }
    this.spanX = maxX - minX;
    this.spanY = maxY - minY;
  }

  _refreshFrustum() {
    const aspect = Math.max(0.35, this.width / this.height);
    this.aspect = aspect;
    this.fitH = Math.max(this.spanY / 0.74, this.spanX / aspect / 0.86);
    this.camera.left = (-this.fitH * aspect) / 2;
    this.camera.right = (this.fitH * aspect) / 2;
    this.camera.top = this.fitH / 2;
    this.camera.bottom = -this.fitH / 2;
    this.camera.updateProjectionMatrix();
  }

  _initControls() {
    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.target.copy(this.homeTarget);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.085;
    this.controls.rotateSpeed = 0.55;
    this.controls.zoomSpeed = 0.9;
    this.controls.panSpeed = 0.82;
    this.controls.screenSpacePanning = false;
    this.controls.minZoom = 0.72;
    this.controls.maxZoom = 8;
    this.controls.minPolarAngle = 0.34;
    this.controls.maxPolarAngle = 1.26;
    this.controls.enablePan = true;
    this.controls.update();
    this.controls.addEventListener("start", () => {
      this.viewTween = null;
      this.renderer.domElement.classList.add("is-interacting");
    });
    this.controls.addEventListener("end", () => {
      this.renderer.domElement.classList.remove("is-interacting");
      this._syncLabelPositions(true);
    });
    this.controls.addEventListener("change", () => {
      this._syncLabelPositions();
    });
  }

  _initLabels() {
    this.labelLayer.innerHTML = "";
    this.labelEls = [];
    this.labelLayerKey.clear();
    this.labelConfig.forEach((item, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "map-label";
      button.dataset.id = item.id;
      button.dataset.priority = String(item.priority ?? index);
      button.innerHTML = `<span class="map-label__dot" aria-hidden="true"></span><span class="map-label__text">${item.text}</span>`;
      if (item.warn) button.classList.add("map-label--guess");
      button.setAttribute("aria-label", `查看${item.text.replace("（位置示意）", "")}`);
      button.addEventListener("pointerdown", (event) => event.stopPropagation());
      button.addEventListener("click", (event) => {
        event.stopPropagation();
        this.onSelect(item.id, "label");
      });
      this.labelLayer.appendChild(button);
      const entry = {
        ...item,
        el: button,
        x: item.x,
        y: item.y,
        z: item.z,
        priority: item.priority ?? index,
        minZoom: item.minZoom ?? 0,
        w: 0,
        h: 0,
        visible: false,
      };
      this.labelEls.push(entry);
      if (!this.labelLayerKey.has(item.id)) this.labelLayerKey.set(item.id, entry.layer || null);
    });
    // getBoundingClientRect-based collision sizes are measured once the
    // element is attached; opacity zero still contributes a real box.
    requestAnimationFrame(() => {
      for (const entry of this.labelEls) {
        const rect = entry.el.getBoundingClientRect();
        entry.w = rect.width || entry.text.length * 14 + 24;
        entry.h = rect.height || 28;
      }
      this._syncLabelPositions(true);
    });
  }

  setLabels(items) {
    this.labelConfig = items;
    this._initLabels();
    if (this.ready) this._syncLabelPositions(true);
  }

  setLabelLayerResolver(resolver) {
    this.labelLayerKey.clear();
    this.labelConfig.forEach((item) => {
      const layer = resolver(item);
      this.labelLayerKey.set(item.id, layer);
      if (item.layer === undefined) item.layer = layer;
    });
  }

  /* ---------------------------------------------------------
     build world
     --------------------------------------------------------- */

  _buildWorld() {
    this._buildBase();
    this._buildGreens();
    this._buildWater();
    this._buildRoads();
    this._buildSports();
    this._buildBuildings();
    this._buildLandmarks();
    this._buildTrees();
  }

  _buildBase() {
    const depth = 48;
    const shape = shapeFromXZ(this.data.boundary);
    const geometry = new THREE.ExtrudeGeometry(shape, {
      depth,
      bevelEnabled: true,
      bevelThickness: 1.5,
      bevelSize: 2.4,
      bevelSegments: 2,
      curveSegments: 2,
      steps: 1,
    });
    geometry.rotateX(-Math.PI / 2);
    geometry.computeBoundingBox();
    // With bevelEnabled, ExtrudeGeometry's caps extend slightly past `depth`.
    // Anchor the actual top surface at y=0 so ground overlays are not hidden.
    geometry.translate(0, -geometry.boundingBox.max.y, 0);
    const topMat = new THREE.MeshStandardMaterial({
      color: 0xcad7b7,
      roughness: 0.97,
      metalness: 0,
    });
    const sideMat = new THREE.MeshStandardMaterial({
      color: 0x6d604b,
      roughness: 0.95,
      metalness: 0,
    });
    const slab = new THREE.Mesh(geometry, [topMat, sideMat]);
    slab.receiveShadow = true;
    slab.castShadow = true;
    this.scene.add(slab);
    this.baseSlab = slab;

    // Thin brass-like rim on the cut edge.
    const points = this.data.boundary.map(
      ([x, z]) => new THREE.Vector3(x, 0.45, z),
    );
    const rim = new THREE.LineLoop(
      new THREE.BufferGeometry().setFromPoints(points),
      new THREE.LineBasicMaterial({
        color: 0xe8d6a2,
        transparent: true,
        opacity: 0.52,
      }),
    );
    this.scene.add(rim);

    // The slab floats above a transparent shadow-catcher so the shadow remains
    // visible against the warm paper background.
    const shadowPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(6000, 6000),
      new THREE.ShadowMaterial({ color: 0x21382d, opacity: 0.19 }),
    );
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = -49;
    shadowPlane.receiveShadow = true;
    this.scene.add(shadowPlane);

    // Subtle terrain stepping near the hill gives the board a little relief.
    const terraces = [
      { x: -75, z: 324.5, rx: 86, rz: 74, y: 0.12, h: 3.4, c: 0x9eb38a },
      { x: -75, z: 324.5, rx: 61, rz: 53, y: 3.1, h: 3.4, c: 0xa9bc91 },
    ];
    for (const t of terraces) {
      const geo = new THREE.CylinderGeometry(1, 1.08, t.h, 48);
      const mesh = new THREE.Mesh(
        geo,
        new THREE.MeshStandardMaterial({ color: t.c, roughness: 1 }),
      );
      mesh.scale.set(t.rx, 1, t.rz);
      mesh.position.set(t.x, t.y + t.h / 2, t.z);
      mesh.receiveShadow = true;
      mesh.castShadow = true;
      this.layers.greens.add(mesh);
    }
  }

  _buildGreens() {
    const greenPalette = [0x9cb486, 0x9db88b, 0x8eab7d, 0xa5ba8e, 0x93af83];
    const greenPositions = [];
    const greenColors = [];
    this.data.greens.forEach((green, index) => {
      if (green.pts.length < 3) return;
      const geom = flatGeometryFromXZ(green.pts, 0.11).toNonIndexed();
      const pos = geom.attributes.position.array;
      const color = new THREE.Color(greenPalette[index % greenPalette.length]);
      greenPositions.push(...pos);
      for (let i = 0; i < pos.length / 3; i++) {
        greenColors.push(color.r, color.g, color.b);
      }
      geom.dispose();
    });
    if (greenPositions.length) {
      const geom = new THREE.BufferGeometry();
      geom.setAttribute(
        "position",
        new THREE.Float32BufferAttribute(greenPositions, 3),
      );
      geom.setAttribute(
        "color",
        new THREE.Float32BufferAttribute(greenColors, 3),
      );
      geom.computeVertexNormals();
      const mesh = new THREE.Mesh(
        geom,
        new THREE.MeshStandardMaterial({
          vertexColors: true,
          roughness: 1,
          side: THREE.DoubleSide,
          polygonOffset: true,
          polygonOffsetFactor: -1,
          polygonOffsetUnits: -1,
        }),
      );
      mesh.receiveShadow = true;
      this.layers.greens.add(mesh);
    }

    this.data.beds.forEach((bed, index) => {
      const radius = Math.max(5, Math.min(bed.len, bed.wid) * 0.5);
      const geo = new THREE.CylinderGeometry(radius, radius, Math.max(0.5, bed.h), 20);
      const mesh = new THREE.Mesh(
        geo,
        new THREE.MeshStandardMaterial({
          color: index % 2 ? 0x7e9c69 : 0xa6b77e,
          roughness: 1,
        }),
      );
      mesh.scale.x = Math.max(1, bed.len / Math.max(1, bed.wid));
      mesh.position.set(bed.x, 0.16 + bed.h / 2, bed.z);
      mesh.receiveShadow = true;
      this.layers.greens.add(mesh);
    });
  }

  _waterMaterial() {
    return new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uDeep: { value: new THREE.Color(0x2d7b75) },
        uLight: { value: new THREE.Color(0x8fcabc) },
      },
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform float uTime;
        uniform vec3 uDeep;
        uniform vec3 uLight;
        varying vec2 vUv;
        void main() {
          float a = sin(vUv.x * 21.0 + vUv.y * 13.0 + uTime * 0.55);
          float b = sin(vUv.x * 39.0 - vUv.y * 24.0 - uTime * 0.34);
          float flow = a * 0.55 + b * 0.45;
          vec3 col = mix(uDeep, uLight, smoothstep(-0.7, 0.85, flow) * 0.55 + 0.16);
          float glint = pow(
            max(0.0, sin(vUv.x * 175.0 + uTime * 0.4) * sin(vUv.y * 128.0 - uTime * 0.3)),
            24.0
          );
          col += vec3(0.83, 0.86, 0.65) * glint * 0.42;
          gl_FragColor = vec4(col, 1.0);
          #include <colorspace_fragment>
        }
      `,
      side: THREE.DoubleSide,
      toneMapped: false,
    });
  }

  _buildWater() {
    const outlineMat = new THREE.LineBasicMaterial({
      color: 0xe6efd9,
      transparent: true,
      opacity: 0.66,
    });
    this.data.lakes.forEach((lake) => {
      const average = lake.pts.reduce(
        (acc, p) => {
          acc[0] += p[0] / lake.pts.length;
          acc[1] += p[1] / lake.pts.length;
          return acc;
        },
        [0, 0],
      );
      const bankPts = lake.pts.map(([x, z]) => [
        average[0] + (x - average[0]) * 1.045,
        average[1] + (z - average[1]) * 1.045,
      ]);
      const bank = new THREE.Mesh(
        flatGeometryFromXZ(bankPts, 0.14),
        new THREE.MeshStandardMaterial({
          color: 0xd7d7bd,
          roughness: 1,
        }),
      );
      bank.receiveShadow = true;
      this.layers.water.add(bank);

      const geom = flatGeometryFromXZ(lake.pts, 0);
      geom.computeBoundingBox();
      const bb = geom.boundingBox;
      const pos = geom.attributes.position;
      const uv = geom.attributes.uv;
      for (let i = 0; i < pos.count; i++) {
        const x = pos.getX(i);
        const z = pos.getZ(i);
        uv.setXY(
          i,
          (x - bb.min.x) / Math.max(0.01, bb.max.x - bb.min.x),
          (z - bb.min.z) / Math.max(0.01, bb.max.z - bb.min.z),
        );
      }
      uv.needsUpdate = true;

      const mat = this._waterMaterial();
      this._waterUniforms.push(mat.uniforms.uTime);
      const mesh = new THREE.Mesh(geom, mat);
      mesh.position.y = 0.24;
      mesh.receiveShadow = false;
      this.layers.water.add(mesh);
      if (lake.named) {
        mesh.userData.selectId = lake.id;
        this.pickables.push(mesh);
      }

      const pts = lake.pts.map(
        ([x, z]) => new THREE.Vector3(x, 0.34, z),
      );
      const outline = new THREE.LineLoop(
        new THREE.BufferGeometry().setFromPoints(pts),
        outlineMat,
      );
      this.layers.water.add(outline);

      if (lake.named) {
        const xs = lake.pts.map((p) => p[0]);
        const zs = lake.pts.map((p) => p[1]);
        const width = Math.max(...xs) - Math.min(...xs);
        const depth = Math.max(...zs) - Math.min(...zs);
        this._register(lake.id, "water", {
          anchor: new THREE.Vector3(average[0], 12, average[1]),
          focusCenter: new THREE.Vector3(average[0], 8, average[1]),
          focusSize: Math.max(width, depth) * 1.2,
          type: "facility",
        });
      }
    });
  }

  _ribbonGeometry(points, width, y) {
    const pts = points;
    if (pts.length < 2) return null;
    const positions = [];
    const uvs = [];
    const indices = [];
    const miter = [];
    for (let i = 0; i < pts.length; i++) {
      const prev = pts[Math.max(0, i - 1)];
      const next = pts[Math.min(pts.length - 1, i + 1)];
      let dx = next[0] - prev[0];
      let dz = next[1] - prev[1];
      const l = Math.hypot(dx, dz) || 1;
      dx /= l;
      dz /= l;
      // 2D normal in the ground plane.
      miter.push([-dz, dx]);
    }
    for (let i = 0; i < pts.length; i++) {
      const [x, z] = pts[i];
      const [nx, nz] = miter[i];
      const hw = width / 2;
      positions.push(x + nx * hw, y, z + nz * hw);
      positions.push(x - nx * hw, y, z - nz * hw);
      const along = i / Math.max(1, pts.length - 1);
      uvs.push(along, 0, along, 1);
      if (i < pts.length - 1) {
        const a = i * 2;
        const b = a + 1;
        const c = a + 2;
        const d = a + 3;
        // Both windings cover the double-sided mesh; the camera is always
        // above the ground plane.
        indices.push(a, b, c, b, d, c);
      }
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(positions, 3),
    );
    geometry.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
    geometry.setIndex(indices);
    geometry.computeVertexNormals();
    return geometry;
  }

  _buildRoads() {
    const mats = {
      main: new THREE.MeshStandardMaterial({
        color: 0x68766e,
        roughness: 0.98,
        side: THREE.DoubleSide,
      }),
      path: new THREE.MeshStandardMaterial({
        color: 0xc4bca9,
        roughness: 1,
        side: THREE.DoubleSide,
      }),
      lane: new THREE.MeshStandardMaterial({
        color: 0xd1c7b4,
        roughness: 1,
        side: THREE.DoubleSide,
      }),
    };
    const batches = { main: [], path: [], lane: [] };
    const dashBatches = [];
    this.data.roads.forEach((road) => {
      const w = road.w || 8;
      const kind = road.kind || (w >= 8 ? "main" : w >= 6 ? "path" : "lane");
      const y = kind === "main" ? 0.32 : 0.28;
      const geom = this._ribbonGeometry(road.pts, w, y);
      if (!geom) return;
      batches[kind] ? batches[kind].push(geom.toNonIndexed()) : batches.path.push(geom.toNonIndexed());
      geom.dispose();

      // Dashed centerline for main roads using a very light ribbon keeps the
      // look consistent under the orthographic camera.
      if (kind === "main" && road.pts.length >= 2) {
        const dash = this._dashedRibbon(road.pts, 0.36, y + 0.045, 9, 13);
        if (dash) {
          dashBatches.push(dash.toNonIndexed());
          dash.dispose();
        }
      }
    });

    const mergePositions = (geoms) => {
      let total = 0;
      for (const g of geoms) total += g.attributes.position.array.length;
      const merged = new Float32Array(total);
      let offset = 0;
      for (const g of geoms) {
        merged.set(g.attributes.position.array, offset);
        offset += g.attributes.position.array.length;
        g.dispose();
      }
      const geom = new THREE.BufferGeometry();
      geom.setAttribute("position", new THREE.BufferAttribute(merged, 3));
      geom.computeVertexNormals();
      return geom;
    };

    for (const kind of ["main", "path", "lane"]) {
      if (!batches[kind].length) continue;
      const mesh = new THREE.Mesh(mergePositions(batches[kind]), mats[kind]);
      mesh.receiveShadow = true;
      this.layers.roads.add(mesh);
    }
    if (dashBatches.length) {
      const line = new THREE.Mesh(
        mergePositions(dashBatches),
        new THREE.MeshBasicMaterial({
          color: 0xf0e5cc,
          transparent: true,
          opacity: 0.55,
          side: THREE.DoubleSide,
        }),
      );
      line.renderOrder = 1;
      this.layers.roads.add(line);
    }
  }

  _dashedRibbon(points, width, y, dash, gap) {
    const positions = [];
    const indices = [];
    let vertexStart = 0;
    for (let i = 0; i < points.length - 1; i++) {
      const p0 = points[i];
      const p1 = points[i + 1];
      const dx = p1[0] - p0[0];
      const dz = p1[1] - p0[1];
      const len = Math.hypot(dx, dz) || 1;
      const ux = dx / len;
      const uz = dz / len;
      const nx = -uz;
      const nz = ux;
      let s = 0;
      while (s < len) {
        const e = Math.min(len, s + dash);
        const ax = p0[0] + ux * s;
        const az = p0[1] + uz * s;
        const bx = p0[0] + ux * e;
        const bz = p0[1] + uz * e;
        const hw = width / 2;
        positions.push(
          ax + nx * hw, y, az + nz * hw,
          ax - nx * hw, y, az - nz * hw,
          bx + nx * hw, y, bz + nz * hw,
          bx - nx * hw, y, bz - nz * hw,
        );
        indices.push(
          vertexStart, vertexStart + 1, vertexStart + 2,
          vertexStart + 1, vertexStart + 3, vertexStart + 2,
        );
        vertexStart += 4;
        s += dash + gap;
      }
    }
    if (!positions.length) return null;
    const geom = new THREE.BufferGeometry();
    geom.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(positions, 3),
    );
    geom.setIndex(indices);
    geom.computeVertexNormals();
    return geom;
  }

  /* ---------------------------------------------------------
     sports surfaces
     --------------------------------------------------------- */

  _drawStadium(ctx, w, h) {
    ctx.clearRect(0, 0, w, h);
    const bg = ctx.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, "#89aa74");
    bg.addColorStop(1, "#749b6c");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    const pad = w * 0.018;
    const outerR = (h - pad * 2) / 2;
    roundedRectPath(ctx, pad, pad, w - pad * 2, h - pad * 2, outerR);
    ctx.fillStyle = "#b65a4d";
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = "rgba(250,239,216,.8)";
    ctx.stroke();
    // Lane lines.
    const laneCount = 6;
    const laneW = Math.min(w * 0.031, (h * 0.135));
    ctx.strokeStyle = "rgba(250,239,216,.62)";
    ctx.lineWidth = Math.max(1, w * 0.0015);
    for (let i = 1; i < laneCount; i++) {
      const inset = pad + laneW * (i / laneCount);
      roundedRectPath(
        ctx,
        inset,
        inset,
        w - inset * 2,
        h - inset * 2,
        (h - inset * 2) / 2,
      );
      ctx.stroke();
    }
    const trackInset = pad + laneW;
    const innerW = w - trackInset * 2;
    const innerH = h - trackInset * 2;
    roundedRectPath(
      ctx,
      trackInset,
      trackInset,
      innerW,
      innerH,
      innerH / 2,
    );
    const grass = ctx.createLinearGradient(0, trackInset, 0, h - trackInset);
    grass.addColorStop(0, "#7fa36e");
    grass.addColorStop(1, "#6d9565");
    ctx.fillStyle = grass;
    ctx.fill();
    ctx.save();
    roundedRectPath(
      ctx,
      trackInset,
      trackInset,
      innerW,
      innerH,
      innerH / 2,
    );
    ctx.clip();
    // Mown grass bands.
    for (let i = 0; i < 15; i++) {
      if (i % 2 === 0) {
        ctx.fillStyle = "rgba(49,90,56,.09)";
        ctx.fillRect(
          trackInset + (innerW / 15) * i,
          trackInset,
          innerW / 15,
          innerH,
        );
      }
    }
    // Football pitch markings.
    const fx = trackInset + innerW * 0.11;
    const fw = innerW * 0.78;
    const fy = trackInset + innerH * 0.16;
    const fh = innerH * 0.68;
    ctx.strokeStyle = "rgba(249,246,224,.8)";
    ctx.lineWidth = Math.max(1.5, w * 0.0022);
    ctx.strokeRect(fx, fy, fw, fh);
    ctx.beginPath();
    ctx.moveTo(fx + fw / 2, fy);
    ctx.lineTo(fx + fw / 2, fy + fh);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(fx + fw / 2, fy + fh / 2, fh * 0.17, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(fx + fw / 2, fy + fh / 2, 3, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(249,246,224,.85)";
    ctx.fill();
    // Penalty boxes.
    ctx.strokeRect(fx, fy + fh * 0.23, fw * 0.16, fh * 0.54);
    ctx.strokeRect(fx + fw * 0.84, fy + fh * 0.23, fw * 0.16, fh * 0.54);
    ctx.strokeRect(fx, fy + fh * 0.37, fw * 0.065, fh * 0.26);
    ctx.strokeRect(fx + fw * 0.935, fy + fh * 0.37, fw * 0.065, fh * 0.26);
    ctx.restore();
    // A subtle inner oval footprint.
    ctx.strokeStyle = "rgba(250,239,216,.3)";
    ctx.lineWidth = 2;
    roundedRectPath(
      ctx,
      trackInset,
      trackInset,
      innerW,
      innerH,
      innerH / 2,
    );
    ctx.stroke();
  }

  _drawBasketball(ctx, w, h) {
    ctx.clearRect(0, 0, w, h);
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, "#427f87");
    grad.addColorStop(1, "#356f7a");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);
    roundedRectPath(ctx, 8, 8, w - 16, h - 16, 12);
    ctx.strokeStyle = "rgba(245,240,220,.9)";
    ctx.lineWidth = 5;
    ctx.stroke();
    ctx.strokeStyle = "rgba(245,240,220,.88)";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(w / 2, 8);
    ctx.lineTo(w / 2, h - 8);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(w / 2, h / 2, h * 0.18, 0, Math.PI * 2);
    ctx.stroke();
    // Key areas.
    ctx.fillStyle = "rgba(184,91,72,.88)";
    ctx.fillRect(8, h * 0.3, w * 0.17, h * 0.4);
    ctx.fillRect(w - 8 - w * 0.17, h * 0.3, w * 0.17, h * 0.4);
    ctx.strokeRect(8, h * 0.3, w * 0.17, h * 0.4);
    ctx.strokeRect(w - 8 - w * 0.17, h * 0.3, w * 0.17, h * 0.4);
    ctx.beginPath();
    ctx.arc(8 + w * 0.17, h / 2, h * 0.14, -Math.PI / 2, Math.PI / 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(w - 8 - w * 0.17, h / 2, h * 0.14, Math.PI / 2, Math.PI * 1.5);
    ctx.stroke();
    // Three point arcs and hoops.
    for (const side of ["left", "right"]) {
      const dir = side === "left" ? 1 : -1;
      const hoopX = side === "left" ? w * 0.055 : w * 0.945;
      const arcCx = side === "left" ? hoopX : hoopX;
      ctx.beginPath();
      if (side === "left") {
        ctx.arc(arcCx, h / 2, w * 0.24, -Math.PI / 2.2, Math.PI / 2.2);
      } else {
        ctx.arc(arcCx, h / 2, w * 0.24, Math.PI - Math.PI / 2.2, Math.PI + Math.PI / 2.2);
      }
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(hoopX + dir * 6, h / 2, 5, 0, Math.PI * 2);
      ctx.fillStyle = "#f2d9a4";
      ctx.fill();
    }
  }

  _drawTennis(ctx, w, h) {
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = "#aa6250";
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "#4c8977";
    ctx.fillRect(w * 0.08, h * 0.16, w * 0.84, h * 0.68);
    ctx.strokeStyle = "rgba(248,239,219,.94)";
    ctx.lineWidth = 4;
    ctx.strokeRect(w * 0.095, h * 0.18, w * 0.81, h * 0.64);
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(w * 0.5, h * 0.18);
    ctx.lineTo(w * 0.5, h * 0.82);
    ctx.moveTo(w * 0.24, h * 0.18);
    ctx.lineTo(w * 0.24, h * 0.82);
    ctx.moveTo(w * 0.76, h * 0.18);
    ctx.lineTo(w * 0.76, h * 0.82);
    ctx.moveTo(w * 0.24, h * 0.5);
    ctx.lineTo(w * 0.76, h * 0.5);
    ctx.stroke();
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(w * 0.5, h * 0.1);
    ctx.lineTo(w * 0.5, h * 0.9);
    ctx.strokeStyle = "rgba(30,46,43,.7)";
    ctx.stroke();
  }

  _drawVolleyball(ctx, w, h) {
    ctx.clearRect(0, 0, w, h);
    const g = ctx.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, "#48958d");
    g.addColorStop(1, "#3f7c81");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "rgba(247,240,217,.92)";
    ctx.lineWidth = 5;
    ctx.strokeRect(w * 0.08, h * 0.16, w * 0.84, h * 0.68);
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(w * 0.5, h * 0.08);
    ctx.lineTo(w * 0.5, h * 0.92);
    ctx.stroke();
    ctx.setLineDash([10, 10]);
    ctx.beginPath();
    ctx.moveTo(w * 0.445, h * 0.05);
    ctx.lineTo(w * 0.445, h * 0.95);
    ctx.moveTo(w * 0.555, h * 0.05);
    ctx.lineTo(w * 0.555, h * 0.95);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(w * 0.08, h * 0.5);
    ctx.lineTo(w * 0.92, h * 0.5);
    ctx.stroke();
    // Dashed outline conveys "position schematic".
    ctx.setLineDash([16, 9]);
    ctx.strokeStyle = "rgba(255,222,153,.95)";
    ctx.lineWidth = 7;
    ctx.strokeRect(3, 3, w - 6, h - 6);
    ctx.setLineDash([]);
  }

  _canvasTexture(canvas) {
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = this.maxAnisotropy;
    texture.minFilter = THREE.LinearMipmapLinearFilter;
    texture.magFilter = THREE.LinearFilter;
    return texture;
  }

  _courtMesh(kind, sizeW, sizeD) {
    const canvas = document.createElement("canvas");
    if (kind === "stadium") {
      canvas.width = 1200;
      canvas.height = 700;
      this._drawStadium(canvas.getContext("2d"), canvas.width, canvas.height);
    } else if (kind === "basket") {
      canvas.width = 640;
      canvas.height = 380;
      this._drawBasketball(canvas.getContext("2d"), canvas.width, canvas.height);
    } else if (kind === "tennis") {
      canvas.width = 640;
      canvas.height = 360;
      this._drawTennis(canvas.getContext("2d"), canvas.width, canvas.height);
    } else {
      canvas.width = 640;
      canvas.height = 360;
      this._drawVolleyball(canvas.getContext("2d"), canvas.width, canvas.height);
    }
    const texture = this._canvasTexture(canvas);
    const mat = new THREE.MeshStandardMaterial({
      map: texture,
      roughness: kind === "stadium" ? 0.95 : 0.84,
      metalness: 0,
      side: THREE.DoubleSide,
    });
    const mesh = new THREE.Mesh(
      new THREE.PlaneGeometry(sizeW, sizeD),
      mat,
    );
    mesh.geometry.rotateX(-Math.PI / 2);
    mesh.receiveShadow = true;
    return mesh;
  }

  _drawPlaza(ctx, w, h) {
    ctx.clearRect(0, 0, w, h);
    const bg = ctx.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0, "#d8ccb5");
    bg.addColorStop(1, "#cfc1a8");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);
    // Paver grid.
    ctx.strokeStyle = "rgba(114,98,77,.17)";
    ctx.lineWidth = 1.2;
    for (let i = 0; i < 16; i++) {
      const p = (i / 16) * w;
      ctx.beginPath();
      ctx.moveTo(p, 0);
      ctx.lineTo(p, h);
      ctx.stroke();
    }
    for (let i = 0; i < 16; i++) {
      const p = (i / 16) * h;
      ctx.beginPath();
      ctx.moveTo(0, p);
      ctx.lineTo(w, p);
      ctx.stroke();
    }
    // Concentric paving rings.
    ctx.strokeStyle = "rgba(122,93,68,.5)";
    const cx = w * 0.5;
    const cy = h * 0.5;
    for (const [r, lw] of [
      [w * 0.31, 5],
      [w * 0.27, 2],
      [w * 0.21, 2],
      [w * 0.145, 6],
    ]) {
      ctx.lineWidth = lw;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.stroke();
    }
    // Eight-point compass star in warm stone.
    ctx.save();
    ctx.translate(cx, cy);
    ctx.fillStyle = "rgba(150,111,80,.43)";
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(Math.cos(a - 0.16) * w * 0.22, Math.sin(a - 0.16) * w * 0.22);
      ctx.lineTo(Math.cos(a) * w * 0.31, Math.sin(a) * w * 0.31);
      ctx.lineTo(Math.cos(a + 0.16) * w * 0.22, Math.sin(a + 0.16) * w * 0.22);
      ctx.closePath();
      ctx.fill();
    }
    ctx.fillStyle = "rgba(228,208,173,.92)";
    ctx.beginPath();
    ctx.arc(0, 0, w * 0.085, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "rgba(128,95,66,.65)";
    ctx.lineWidth = 4;
    ctx.stroke();
    ctx.restore();
    // Border band.
    ctx.strokeStyle = "rgba(110,87,63,.5)";
    ctx.lineWidth = 7;
    ctx.strokeRect(7, 7, w - 14, h - 14);
  }

  _buildSports() {
    const stadiums = this.data.tracks.filter((t) => t.kind === "stadium");
    const basketball = this.data.tracks.filter((t) => t.kind === "basket");
    const tennis = this.data.tracks.filter((t) => t.kind === "tennis");
    const plaza = this.data.tracks.find((t) => t.kind === "plaza");

    for (const track of stadiums) {
      const mesh = this._courtMesh("stadium", track.w, track.d);
      mesh.position.set(track.x, 0.35, track.z);
      mesh.rotation.y = -(track.rot || 0) * DEG;
      mesh.userData.selectId = track.id;
      this.layers.sports.add(mesh);
      this.pickables.push(mesh);
      this._register(track.id, "sports", {
        anchor: new THREE.Vector3(track.x, 12, track.z),
        focusCenter: new THREE.Vector3(track.x, 6, track.z),
        focusSize: Math.max(track.w, track.d) * 0.95,
        type: "facility",
      });
    }

    const addInstancedCourts = (tracks, kind, id, y, schematic = false) => {
      if (!tracks.length) return;
      const sample = this._courtMesh(kind, tracks[0].w, tracks[0].d);
      const instanced = new THREE.InstancedMesh(
        sample.geometry,
        sample.material,
        tracks.length,
      );
      const dummy = new THREE.Object3D();
      tracks.forEach((track, index) => {
        dummy.position.set(track.x, y, track.z);
        dummy.rotation.set(0, -(track.rot || 0) * DEG, 0);
        dummy.scale.set(track.w / tracks[0].w, 1, track.d / tracks[0].d);
        dummy.updateMatrix();
        instanced.setMatrixAt(index, dummy.matrix);
      });
      instanced.instanceMatrix.needsUpdate = true;
      instanced.receiveShadow = true;
      instanced.userData.selectId = id;
      if (schematic) instanced.userData.schematic = true;
      this.layers.sports.add(instanced);
      this.pickables.push(instanced);
    };

    addInstancedCourts(basketball, "basket", "basketball-courts", 0.37);
    if (basketball.length) {
      this._register("basketball-courts", "sports", {
        anchor: new THREE.Vector3(305, 8, 319),
        focusCenter: new THREE.Vector3(309, 5, 335),
        focusSize: 112,
        type: "facility",
      });
    }

    addInstancedCourts(tennis, "tennis", "tennis-courts", 0.37);
    if (tennis.length) {
      this._register("tennis-courts", "sports", {
        anchor: new THREE.Vector3(244, 8, -176),
        focusCenter: new THREE.Vector3(244, 5, -176),
        focusSize: 70,
        type: "facility",
      });
    }

    // Volleyball courts are explicitly schematic and kept in a separate
    // sub-group so their status is also visible in code.
    addInstancedCourts(
      this.data.volleyball,
      "volley",
      "volleyball-courts",
      0.385,
      true,
    );
    if (this.data.volleyball.length) {
      this._register("volleyball-courts", "sports", {
        anchor: new THREE.Vector3(234, 10, 97.5),
        focusCenter: new THREE.Vector3(235, 5, 110),
        focusSize: 100,
        type: "facility",
      });
    }

    if (plaza) {
      const canvas = document.createElement("canvas");
      canvas.width = 1024;
      canvas.height = 1024;
      this._drawPlaza(canvas.getContext("2d"), canvas.width, canvas.height);
      const texture = this._canvasTexture(canvas);
      const mesh = new THREE.Mesh(
        new THREE.PlaneGeometry(plaza.w, plaza.d),
        new THREE.MeshStandardMaterial({
          map: texture,
          roughness: 0.95,
          side: THREE.DoubleSide,
        }),
      );
      mesh.geometry.rotateX(-Math.PI / 2);
      mesh.position.set(plaza.x, 0.31, plaza.z);
      mesh.rotation.y = -(plaza.rot || 0) * DEG;
      mesh.receiveShadow = true;
      mesh.userData.selectId = "nie-ear-square";
      this.layers.sports.add(mesh);
      this.pickables.push(mesh);
      this._register("nie-ear-square", "sports", {
        anchor: new THREE.Vector3(plaza.x, 10, plaza.z),
        focusCenter: new THREE.Vector3(plaza.x, 5, plaza.z),
        focusSize: 105,
        type: "facility",
      });
    }
  }

  /* ---------------------------------------------------------
     buildings
     --------------------------------------------------------- */

  _facadeTexture(wallColor) {
    const key = `tile|${wallColor}`;
    if (this.facadeTextures.has(key)) return this.facadeTextures.get(key);
    const canvas = document.createElement("canvas");
    canvas.width = 256;
    canvas.height = 128;
    const ctx = canvas.getContext("2d");
    const rand = mulberry32(hashString(key));
    const base = new THREE.Color(wallColor);
    const bg = ctx.createLinearGradient(0, 0, 0, 128);
    bg.addColorStop(0, `#${base.clone().offsetHSL(0, 0, 0.025).getHexString()}`);
    bg.addColorStop(1, `#${base.clone().offsetHSL(0, -0.02, -0.03).getHexString()}`);
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 256, 128);

    // One tile = four window bays × one storey. UVs on each building face are
    // scaled to actual bay counts and floor counts, so one material can cover
    // all four elevations with only one draw call.
    const bays = 4;
    const bayW = 256 / bays;
    for (let c = 0; c < bays; c++) {
      const x = c * bayW + bayW * 0.24;
      const y = 25;
      const ww = bayW * 0.52;
      const wh = 63;
      const warm = rand() < 0.08;
      const g = ctx.createLinearGradient(x, y, x, y + wh);
      if (warm) {
        g.addColorStop(0, "#d8b475");
        g.addColorStop(1, "#a67d4c");
      } else {
        g.addColorStop(0, "#547174");
        g.addColorStop(0.55, "#344f55");
        g.addColorStop(1, "#254044");
      }
      ctx.fillStyle = g;
      ctx.fillRect(x, y, ww, wh);
      ctx.strokeStyle = "rgba(250,247,234,.55)";
      ctx.lineWidth = 1.5;
      ctx.strokeRect(x, y, ww, wh);
      ctx.beginPath();
      ctx.moveTo(x + ww / 2, y);
      ctx.lineTo(x + ww / 2, y + wh);
      ctx.strokeStyle = "rgba(250,247,234,.42)";
      ctx.lineWidth = 1.1;
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(x, y + wh * 0.52);
      ctx.lineTo(x + ww, y + wh * 0.52);
      ctx.stroke();
    }
    // Floor slab band, tile-edge pilasters, and ground contact shading.
    ctx.fillStyle = "rgba(72,68,56,.15)";
    ctx.fillRect(0, 121, 256, 7);
    ctx.fillStyle = "rgba(255,252,240,.32)";
    ctx.fillRect(0, 119, 256, 2.5);
    ctx.fillStyle = "rgba(100,91,74,.17)";
    ctx.fillRect(0, 0, 3, 128);
    ctx.fillRect(253, 0, 3, 128);
    const texture = this._canvasTexture(canvas);
    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.RepeatWrapping;
    this.facadeTextures.set(key, texture);
    return texture;
  }

  _facadeMaterial(wallColor) {
    const mat = new THREE.MeshStandardMaterial({
      map: this._facadeTexture(wallColor),
      roughness: 0.88,
      metalness: 0,
    });
    return mat;
  }

  _applyFacadeUVs(geometry, w, d, floors) {
    const uv = geometry.attributes.uv;
    const baysX = Math.max(1, Math.round(d / 3.3));
    const baysZ = Math.max(1, Math.round(w / 3.3));
    for (let face = 0; face < 6; face++) {
      if (face === 2 || face === 3) {
        // top / bottom faces are hidden under roof planes
        for (let k = 0; k < 4; k++) uv.setXY(face * 4 + k, 0, 0);
        continue;
      }
      const bays = face === 0 || face === 1 ? baysX : baysZ;
      for (let k = 0; k < 4; k++) {
        const i = face * 4 + k;
        uv.setXY(i, uv.getX(i) * (bays / 4), uv.getY(i) * floors);
      }
    }
    uv.needsUpdate = true;
  }

  _gableGeometry(w, d, rise, overhang, roofColor, gableColor) {
    let long = Math.max(w, d);
    let short = Math.min(w, d);
    let swap = d > w;
    const W = long + overhang * 2;
    const D = short + overhang * 2;
    const h = rise;
    const positions = [];
    const colors = [];
    const quad = (a, b, c, e, color) => {
      positions.push(...a, ...b, ...c, ...a, ...c, ...e);
      for (let i = 0; i < 6; i++) colors.push(color.r, color.g, color.b);
    };
    const tri = (a, b, c, color) => {
      positions.push(...a, ...b, ...c);
      for (let i = 0; i < 3; i++) colors.push(color.r, color.g, color.b);
    };
    const A = [-W / 2, 0, D / 2];
    const B = [W / 2, 0, D / 2];
    const C = [W / 2, 0, -D / 2];
    const E = [-W / 2, 0, -D / 2];
    const F = [W / 2, h, 0];
    const G = [-W / 2, h, 0];
    // +z and -z roof planes
    quad(A, B, F, G, roofColor);
    quad(C, E, G, F, roofColor);
    // end walls
    tri(B, C, F, gableColor);
    tri(E, A, G, gableColor);
    const geom = new THREE.BufferGeometry();
    geom.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(positions, 3),
    );
    geom.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
    geom.computeVertexNormals();
    if (swap) geom.rotateY(Math.PI / 2);
    return geom;
  }

  _hipGeometry(w, d, rise, overhang = 1.35) {
    const long = Math.max(w, d);
    const short = Math.min(w, d);
    const swap = d > w;
    const W = long + overhang * 2;
    const D = short + overhang * 2;
    const ridge = Math.max(0.5, long - short * 0.78);
    const arr = [];
    const quad = (a, b, c, e) => {
      arr.push(...a, ...b, ...c, ...a, ...c, ...e);
    };
    const tri = (a, b, c) => arr.push(...a, ...b, ...c);
    const A = [-W / 2, 0, D / 2];
    const B = [W / 2, 0, D / 2];
    const C = [W / 2, 0, -D / 2];
    const E = [-W / 2, 0, -D / 2];
    const R1 = [-ridge / 2, rise, 0];
    const R2 = [ridge / 2, rise, 0];
    quad(A, B, R2, R1);
    tri(B, C, R2);
    quad(C, E, R1, R2);
    tri(E, A, R1);
    const geom = new THREE.BufferGeometry();
    geom.setAttribute("position", new THREE.Float32BufferAttribute(arr, 3));
    geom.computeVertexNormals();
    if (swap) geom.rotateY(Math.PI / 2);
    return geom;
  }

  _buildBuilding(b) {
    const group = new THREE.Group();
    group.name = `building-${b.id}`;
    group.position.set(b.x, BASE_Y, b.z);
    group.rotation.y = -(b.rot || 0) * DEG;
    const style = WALL_BY_CATEGORY[b.category] || WALL_BY_CATEGORY.academic;
    const roofColor = parseHex(b.roof || "#6f8fa6");
    const mats = [];

    if (b.id === "boya") {
      return this._buildBoya(b, group, style, roofColor);
    }

    const totalH = Math.max(7.5, b.h * HEIGHT_SCALE);
    const shortSide = Math.min(b.w, b.d);
    let roofRise = 0;
    if (b.roofType === "gable") {
      roofRise = clamp(shortSide * 0.17, 2.8, 7.2);
    } else if (b.roofType === "diag") {
      roofRise = clamp(shortSide * 0.12, 2.4, 5.5);
    }
    const baseH = 1.15;
    const bodyH = Math.max(5, totalH - roofRise * 0.22);
    const topY = baseH + bodyH;

    if (b.shape === "round") {
      // Only the history museum uses a round plan in the public data.
      const floors = clamp(Math.round(b.h / 3.1), 2, 20);
      const wrap = this._facadeTexture(style).clone();
      wrap.needsUpdate = true;
      wrap.repeat.set(8, floors);
      const sideMat = new THREE.MeshStandardMaterial({
        map: wrap,
        roughness: 0.88,
      });
      const body = new THREE.Mesh(
        new THREE.CylinderGeometry(1, 1, bodyH, 28),
        sideMat,
      );
      body.scale.set(b.w / 2, 1, b.d / 2);
      body.position.y = baseH + bodyH / 2;
      group.add(body);
      mats.push(sideMat);
      const cap = new THREE.Mesh(
        new THREE.CylinderGeometry(1, 1, 0.9, 28),
        new THREE.MeshStandardMaterial({ color: roofColor, roughness: 0.78 }),
      );
      cap.scale.set(b.w / 2 + 1.2, 1, b.d / 2 + 1.2);
      cap.position.y = topY + 0.45;
      group.add(cap);
      mats.push(cap.material);
      const plinth = new THREE.Mesh(
        new THREE.CylinderGeometry(1, 1, baseH, 28),
        this.shared.plinthMat,
      );
      plinth.scale.set(b.w / 2 + 1.5, 1, b.d / 2 + 1.5);
      plinth.position.y = baseH / 2;
      group.add(plinth);
      this.layers.buildings.add(group);
      this._finishBuilding(group, b, mats, topY + roofRise, baseH + bodyH + 0.9);
      return { group, topY: topY + 0.9 };
    }

    const floors = clamp(Math.round(b.h / 3.1), 2, 20);
    const bodyGeo = new THREE.BoxGeometry(b.w, bodyH, b.d);
    this._applyFacadeUVs(bodyGeo, b.w, b.d, floors);
    const bodyMat = this._facadeMaterial(style);
    const body = new THREE.Mesh(bodyGeo, bodyMat);
    body.position.y = baseH + bodyH / 2;
    group.add(body);
    mats.push(bodyMat);

    // Plinth boxes are collected and drawn as one InstancedMesh later.
    this._plinthInstances.push({
      x: b.x,
      z: b.z,
      w: b.w + 1.3,
      d: b.d + 1.3,
      h: baseH,
      rot: b.rot || 0,
    });

    let builtTop = topY;

    if (b.roofType === "gable") {
      const gableColor = parseHex(
        b.category === "living" ? "#e9dcc6" : style,
      );
      const roofGeo = this._gableGeometry(
        b.w,
        b.d,
        roofRise,
        1.1,
        roofColor.clone(),
        gableColor,
      );
      const roofMat = new THREE.MeshStandardMaterial({
        vertexColors: true,
        roughness: 0.78,
        metalness: 0.03,
        side: THREE.DoubleSide,
      });
      const roof = new THREE.Mesh(roofGeo, roofMat);
      roof.position.y = topY;
      group.add(roof);
      mats.push(roofMat);
      builtTop = topY + roofRise;
    } else if (b.roofType === "diag") {
      const roofMat = new THREE.MeshStandardMaterial({
        color: roofColor,
        roughness: 0.78,
        metalness: 0.03,
        side: THREE.DoubleSide,
      });
      const roof = new THREE.Mesh(
        this._hipGeometry(b.w, b.d, roofRise, 1.35),
        roofMat,
      );
      roof.position.y = topY;
      group.add(roof);
      mats.push(roofMat);
      builtTop = topY + roofRise;
    } else {
      const slabMat = new THREE.MeshStandardMaterial({
        color: roofColor,
        roughness: 0.86,
        metalness: 0.02,
      });
      const slab = new THREE.Mesh(
        new THREE.BoxGeometry(b.w + 1.1, 0.72, b.d + 1.1),
        slabMat,
      );
      slab.position.y = topY + 0.36;
      group.add(slab);
      mats.push(slabMat);
      builtTop = topY + 0.72;
    }

    this.layers.buildings.add(group);
    this._finishBuilding(group, b, mats, builtTop, builtTop);
    return { group, topY: builtTop };
  }

  _finishBuilding(group, b, mats, _unused, totalTop) {
    group.traverse((obj) => {
      if (!obj.isMesh) return;
      obj.castShadow = true;
      obj.receiveShadow = true;
      obj.userData.selectId = b.id;
      this.pickables.push(obj);
    });
    const anchorHeight = BASE_Y + totalTop + 8;
    const labelAnchor = new THREE.Vector3(b.x, anchorHeight, b.z);
    this._register(b.id, "buildings", {
      anchor: labelAnchor,
      focusCenter: new THREE.Vector3(b.x, Math.min(18, totalTop * 0.34), b.z),
      focusSize: Math.max(18, Math.max(b.w, b.d) * 0.96),
      type: "building",
      footprint: {
        w: b.w,
        d: b.d,
        rot: b.rot || 0,
        x: b.x,
        z: b.z,
      },
    });
    this.highlightMaterials.set(b.id, mats);
  }

  _buildBoya(b, group, style, roofColor) {
    // The official photograph shows a long main teaching building with a
    // large central gateway. We preserve that silhouette with two wings and a
    // bridging top floor instead of a flat slab.
    const wTotal = Math.max(b.w, b.d);
    const dTotal = Math.min(b.w, b.d);
    const baseH = 1.15;
    const totalH = b.h * HEIGHT_SCALE + 3.2;
    const roofRise = clamp(dTotal * 0.17, 2.8, 4.2);
    const bodyH = totalH - roofRise * 0.22;
    const topY = baseH + bodyH;
    const gap = Math.min(15, wTotal * 0.16);
    const wingW = (wTotal - gap) / 2;
    const wingDepth = dTotal - 1.2;
    const floors = clamp(Math.round(b.h / 3.1), 2, 12);
    const styleColor = style;
    const bodyMat = this._facadeMaterial(styleColor);
    const roofGeo = this._gableGeometry(
      wingW,
      wingDepth,
      roofRise,
      1.1,
      roofColor.clone(),
      parseHex(styleColor),
    );
    const roofMat = new THREE.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.78,
      metalness: 0.03,
      side: THREE.DoubleSide,
    });
    const mats = [bodyMat, roofMat];

    const makeWing = (sign) => {
      const wg = new THREE.Group();
      wg.position.x = sign * (gap / 2 + wingW / 2);
      const boxGeo = new THREE.BoxGeometry(wingW, bodyH, wingDepth);
      this._applyFacadeUVs(boxGeo, wingW, wingDepth, floors);
      const box = new THREE.Mesh(boxGeo, bodyMat);
      box.position.y = baseH + bodyH / 2;
      wg.add(box);
      const roof = new THREE.Mesh(roofGeo, roofMat);
      roof.position.y = topY;
      wg.add(roof);
      group.add(wg);
      this._plinthInstances.push({
        x: b.x + sign * (gap / 2 + wingW / 2),
        z: b.z,
        w: wingW + 0.9,
        d: wingDepth + 1.2,
        h: baseH,
        rot: 0,
      });
    };
    makeWing(-1);
    makeWing(1);

    const openingH = bodyH * 0.52;
    const bridgeH = bodyH - openingH;
    const bridgeGeo = new THREE.BoxGeometry(gap + 1.5, bridgeH, wingDepth);
    this._applyFacadeUVs(
      bridgeGeo,
      gap + 1.5,
      wingDepth,
      Math.max(2, Math.round(bridgeH / 3.6)),
    );
    const bridge = new THREE.Mesh(bridgeGeo, bodyMat);
    bridge.position.y = baseH + openingH + bridgeH / 2;
    group.add(bridge);
    const bridgeRoofMat = new THREE.MeshStandardMaterial({
      color: roofColor,
      roughness: 0.78,
      metalness: 0.03,
      side: THREE.DoubleSide,
    });
    mats.push(bridgeRoofMat);
    const bridgeRoof = new THREE.Mesh(
      new THREE.BoxGeometry(gap + 2.6, 0.7, wingDepth + 1.1),
      bridgeRoofMat,
    );
    bridgeRoof.position.y = topY + 0.35;
    group.add(bridgeRoof);

    // A shallow step leads into the central opening.
    for (let i = 0; i < 3; i++) {
      const step = new THREE.Mesh(
        new THREE.BoxGeometry(gap + 7 - i * 1.6, 0.42, 3.2),
        this.shared.plinthMat,
      );
      step.position.set(0, 0.22 + i * 0.38, wingDepth / 2 + 2.6 - i * 0.8);
      group.add(step);
    }
    // Add a pair of slim piers framing the opening.
    for (const sign of [-1, 1]) {
      const pier = new THREE.Mesh(
        new THREE.BoxGeometry(1.2, openingH, 1.2),
        new THREE.MeshStandardMaterial({ color: 0xe5dac4, roughness: 0.88 }),
      );
      pier.position.set(sign * (gap / 2 + 0.2), baseH + openingH / 2, wingDepth / 2 + 0.2);
      group.add(pier);
    }
    this.layers.buildings.add(group);
    this._finishBuilding(group, b, mats, topY + roofRise, topY + roofRise);
    // This building was authored directly in world-axis alignment.
    const entry = this.objectIndex.get(b.id);
    if (entry) {
      entry.footprint = {
        w: wTotal,
        d: dTotal,
        rot: 0,
        x: b.x,
        z: b.z,
      };
    }
    return { group, topY: topY + roofRise };
  }

  _buildBuildings() {
    this._plinthInstances = [];
    for (const b of this.data.buildings) {
      this._buildBuilding(b);
    }
    this._buildPlinthInstances();
  }

  _buildPlinthInstances() {
    if (!this._plinthInstances?.length) return;
    const mesh = new THREE.InstancedMesh(
      new THREE.BoxGeometry(1, 1, 1),
      this.shared.plinthMat,
      this._plinthInstances.length,
    );
    const dummy = new THREE.Object3D();
    this._plinthInstances.forEach((item, index) => {
      dummy.position.set(item.x, BASE_Y + item.h / 2, item.z);
      dummy.rotation.set(0, -(item.rot || 0) * DEG, 0);
      dummy.scale.set(item.w, item.h, item.d);
      dummy.updateMatrix();
      mesh.setMatrixAt(index, dummy.matrix);
    });
    mesh.instanceMatrix.needsUpdate = true;
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    this.layers.buildings.add(mesh);
  }

  /* ---------------------------------------------------------
     landmarks & trees
     --------------------------------------------------------- */

  _makeSignTexture(text) {
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 160;
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#243c33";
    ctx.fillRect(0, 0, 512, 160);
    ctx.strokeStyle = "#b9995d";
    ctx.lineWidth = 6;
    ctx.strokeRect(8, 8, 496, 144);
    ctx.fillStyle = "#f0d597";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = '700 78px "Songti SC", "STSong", "SimSun", serif';
    ctx.fillText(text, 256, 84);
    return this._canvasTexture(canvas);
  }

  _buildGates() {
    const signTex = this._makeSignTexture("昆明学院");
    for (const gate of this.data.gates) {
      const isWest = gate.id === "gate-west";
      const width = gate.id === "gate-south" ? 24 : gate.id === "gate-west" ? 22 : 20;
      const group = new THREE.Group();
      group.position.set(gate.x, 0, gate.z);
      group.rotation.y = isWest ? Math.PI / 2 : 0;
      const stone = new THREE.MeshStandardMaterial({
        color: 0xd7c9ad,
        roughness: 0.91,
      });
      const darkStone = new THREE.MeshStandardMaterial({
        color: 0x9f8a70,
        roughness: 0.95,
      });
      for (const sign of [-1, 1]) {
        const pillar = new THREE.Mesh(
          new THREE.BoxGeometry(3.3, 12, 3.3),
          stone,
        );
        pillar.position.set(sign * (width / 2 - 1.7), 6, 0);
        group.add(pillar);
        const cap = new THREE.Mesh(
          new THREE.BoxGeometry(4.2, 1.3, 4.2),
          darkStone,
        );
        cap.position.set(sign * (width / 2 - 1.7), 12.3, 0);
        group.add(cap);
      }
      const lintel = new THREE.Mesh(
        new THREE.BoxGeometry(width - 3, 1.7, 2.1),
        stone,
      );
      lintel.position.y = 11.5;
      group.add(lintel);
      const roof = new THREE.Mesh(
        new THREE.BoxGeometry(width - 1.2, 0.8, 4.1),
        new THREE.MeshStandardMaterial({ color: 0x637b7c, roughness: 0.8 }),
      );
      roof.position.y = 12.9;
      group.add(roof);
      const signBoard = new THREE.Mesh(
        new THREE.BoxGeometry(13.8, 3.9, 0.45),
        [darkStone, darkStone, darkStone, darkStone,
          new THREE.MeshBasicMaterial({ map: signTex }),
          darkStone],
      );
      signBoard.position.set(0, 9.8, 1.18);
      group.add(signBoard);
      this.layers.buildings.add(group);
      this._finishGate(group, gate.id, new THREE.Vector3(gate.x, 17, gate.z));
    }
  }

  _finishGate(group, id, anchor) {
    group.traverse((obj) => {
      if (!obj.isMesh) return;
      obj.castShadow = true;
      obj.receiveShadow = true;
      obj.userData.selectId = id;
      this.pickables.push(obj);
    });
    this._register(id, "buildings", {
      anchor,
      focusCenter: new THREE.Vector3(anchor.x, 8, anchor.z),
      focusSize: 48,
      type: "facility",
    });
  }

  _buildStatue() {
    const group = new THREE.Group();
    group.position.set(-6, 0.32, -0.8);
    const stone = new THREE.MeshStandardMaterial({
      color: 0x885c58,
      roughness: 0.72,
      metalness: 0.08,
    });
    const bronze = new THREE.MeshStandardMaterial({
      color: 0x815638,
      roughness: 0.45,
      metalness: 0.62,
    });
    const pedestal = new THREE.Mesh(
      new THREE.CylinderGeometry(4.2, 5.2, 8.5, 8),
      stone,
    );
    pedestal.position.y = 4.25;
    group.add(pedestal);
    const collar = new THREE.Mesh(
      new THREE.CylinderGeometry(4.6, 4.6, 0.8, 8),
      new THREE.MeshStandardMaterial({ color: 0xc5a87c, roughness: 0.5, metalness: 0.4 }),
    );
    collar.position.y = 8.7;
    group.add(collar);

    const figure = new THREE.Group();
    figure.position.y = 9.2;
    const legMat = bronze;
    for (const sign of [-1, 1]) {
      const leg = new THREE.Mesh(
        new THREE.CylinderGeometry(0.8, 1.05, 5.3, 10),
        legMat,
      );
      leg.position.set(sign * 1.15, 2.65, 0);
      leg.rotation.z = sign * -0.025;
      figure.add(leg);
    }
    const coat = new THREE.Mesh(
      new THREE.ConeGeometry(2.4, 7.2, 10),
      bronze,
    );
    coat.position.y = 6.8;
    figure.add(coat);
    const torso = new THREE.Mesh(
      new THREE.CylinderGeometry(1.25, 1.9, 4.8, 12),
      bronze,
    );
    torso.position.y = 8.0;
    figure.add(torso);
    const head = new THREE.Mesh(
      new THREE.SphereGeometry(1.35, 16, 12),
      bronze,
    );
    head.position.y = 11.6;
    figure.add(head);
    // Neck and raised arm with a violin-like silhouette.
    const armL = new THREE.Mesh(
      new THREE.CylinderGeometry(0.42, 0.62, 6.0, 8),
      bronze,
    );
    armL.position.set(-2.6, 9.9, 0.6);
    armL.rotation.z = -0.95;
    figure.add(armL);
    const armR = new THREE.Mesh(
      new THREE.CylinderGeometry(0.35, 0.56, 5.4, 8),
      bronze,
    );
    armR.position.set(2.6, 8.6, 0.7);
    armR.rotation.z = 1.3;
    figure.add(armR);
    const violin = new THREE.Mesh(
      new THREE.SphereGeometry(1, 10, 8),
      new THREE.MeshStandardMaterial({ color: 0x693e2d, roughness: 0.4, metalness: 0.4 }),
    );
    violin.scale.set(2.3, 1.05, 0.55);
    violin.position.set(0.6, 10.3, 1.65);
    violin.rotation.z = -0.27;
    figure.add(violin);
    const neck = new THREE.Mesh(
      new THREE.CylinderGeometry(0.18, 0.18, 4.2, 7),
      new THREE.MeshStandardMaterial({ color: 0x693e2d, roughness: 0.45, metalness: 0.35 }),
    );
    neck.position.set(3.4, 11.2, 1.65);
    neck.rotation.z = -0.8;
    figure.add(neck);
    group.add(figure);
    this.layers.buildings.add(group);
    group.traverse((obj) => {
      if (!obj.isMesh) return;
      obj.castShadow = true;
      obj.receiveShadow = true;
      obj.userData.selectId = "statue";
      this.pickables.push(obj);
    });
    this._register("statue", "buildings", {
      anchor: new THREE.Vector3(-6, 26, -0.8),
      focusCenter: new THREE.Vector3(-6, 11, -0.8),
      focusSize: 30,
      type: "facility",
    });
  }

  _buildHill() {
    const x = -75;
    const z = 324.5;
    const rockMat = new THREE.MeshStandardMaterial({
      color: 0x91a37d,
      roughness: 1,
      flatShading: true,
    });
    const dome = new THREE.Mesh(
      new THREE.SphereGeometry(52, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2),
      rockMat,
    );
    dome.scale.y = 0.56;
    dome.position.set(x, 5.5, z);
    this.layers.greens.add(dome);
    dome.userData.selectId = "hill";
    dome.castShadow = true;
    dome.receiveShadow = true;
    this.pickables.push(dome);
    const rocks = [
      [-14, 34, -5, 12],
      [9, 31, 2, 9],
      [-2, 33, 14, 7],
    ];
    for (const [ox, oy, oz, s] of rocks) {
      const rock = new THREE.Mesh(
        new THREE.DodecahedronGeometry(s, 0),
        this.shared.stoneMat,
      );
      rock.position.set(x + ox, oy, z + oz);
      rock.rotation.set(oy * 0.02, ox * 0.09, 0.25);
      rock.scale.y = 0.55;
      rock.castShadow = true;
      rock.receiveShadow = true;
      rock.userData.selectId = "hill";
      this.layers.greens.add(rock);
      this.pickables.push(rock);
    }
    // Low stone observation terrace around the rocks.
    const terrace = new THREE.Mesh(
      new THREE.CylinderGeometry(22, 24, 2.1, 10),
      this.shared.stoneMat,
    );
    terrace.scale.z = 0.78;
    terrace.position.set(x - 2, 30.4, z + 2);
    terrace.castShadow = true;
    terrace.receiveShadow = true;
    terrace.userData.selectId = "hill";
    this.layers.greens.add(terrace);
    this.pickables.push(terrace);
    this._register("hill", "greens", {
      anchor: new THREE.Vector3(x, 45, z),
      focusCenter: new THREE.Vector3(x, 16, z),
      focusSize: 105,
      type: "facility",
    });
  }

  _buildLandmarks() {
    this._buildGates();
    this._buildStatue();
    this._buildHill();
  }

  _buildTrees() {
    const sample = this.data.trees;
    const rand = mulberry32(20261225);
    const round = [];
    const tall = [];
    const cone = [];
    const shrubs = [];
    const lakeCenters = [
      [202, -8],
      [-374, -185],
    ];
    const near = (x, z, px, pz, limit) =>
      Math.hypot(x - px, z - pz) < limit;
    const greens = ["#4f7f55", "#5c8b5b", "#6c9863", "#7ba36a", "#5b8d68", "#80a070"];
    const pinks = ["#cd8fa5", "#dfa7b8", "#e5b2c1", "#c9869e"];
    const golds = ["#c9a24e", "#d2ac5a", "#bb9444"];
    for (let i = 0; i < sample.length; i++) {
      const t = sample[i];
      const px = t.x;
      const pz = t.z;
      const s = clamp(t.s || 1, 0.65, 1.65);
      const lakeAdjacent =
        near(px, pz, lakeCenters[0][0], lakeCenters[0][1], 155) ||
        near(px, pz, lakeCenters[1][0], lakeCenters[1][1], 125);
      const plazaAdjacent = near(px, pz, -54, 5, 105);
      const libraryAdjacent = near(px, pz, -55, 160, 130);
      let color;
      const chance = rand();
      if (lakeAdjacent && chance < 0.23) {
        color = pinks[Math.floor(rand() * pinks.length)];
      } else if ((plazaAdjacent || libraryAdjacent) && chance < 0.16) {
        color = golds[Math.floor(rand() * golds.length)];
      } else {
        color = greens[Math.floor(rand() * greens.length)];
      }
      const kind = t.t === 1 ? "cone" : t.t === 2 ? "shrub" : t.t === 4 ? "tall" : "round";
      const item = { x: px, z: pz, s, color, kind };
      if (kind === "cone") cone.push(item);
      else if (kind === "shrub") shrubs.push(item);
      else if (kind === "tall") tall.push(item);
      else round.push(item);
    }

    const trunkGeo = new THREE.CylinderGeometry(0.33, 0.48, 1, 7);
    trunkGeo.translate(0, 0.5, 0);
    const roundGeo = new THREE.IcosahedronGeometry(1, 1);
    const coneGeo = new THREE.ConeGeometry(1, 1, 8);
    coneGeo.translate(0, 0.5, 0);
    const shrubGeo = new THREE.IcosahedronGeometry(1, 0);
    const dummy = new THREE.Object3D();
    const c = new THREE.Color();

    // Trunks: one instanced mesh for every tree/shrub.
    const allTrees = [...round, ...tall, ...cone, ...shrubs];
    const trunks = new THREE.InstancedMesh(trunkGeo, this.shared.trunkMat, allTrees.length);
    trunks.castShadow = false;
    trunks.receiveShadow = true;
    for (let i = 0; i < allTrees.length; i++) {
      const t = allTrees[i];
      const trunkH = t.kind === "shrub" ? 1.4 * t.s : (t.kind === "cone" ? 4.6 : 5.0) * t.s;
      dummy.position.set(t.x, 0.28, t.z);
      dummy.rotation.set(0, rand() * 6.28, 0);
      dummy.scale.set(t.s, trunkH, t.s);
      dummy.updateMatrix();
      trunks.setMatrixAt(i, dummy.matrix);
    }
    trunks.instanceMatrix.needsUpdate = true;
    this.layers.greens.add(trunks);

    const makeCanopy = (items, geometry, mode) => {
      if (!items.length) return;
      const mesh = new THREE.InstancedMesh(geometry, this.shared.leafMat, items.length);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      for (let i = 0; i < items.length; i++) {
        const t = items[i];
        let radius, height, cy;
        if (mode === "cone") {
          radius = 4.4 * t.s;
          height = 10.5 * t.s;
          cy = 4.4 * t.s;
          dummy.position.set(t.x, cy, t.z);
          dummy.scale.set(radius, height, radius);
        } else if (mode === "shrub") {
          radius = 3.0 * t.s;
          height = 3.5 * t.s;
          dummy.position.set(t.x, 1.35 + radius * 0.72, t.z);
          dummy.scale.set(radius, height, radius);
        } else {
          radius = (mode === "tall" ? 3.5 : 4.6) * t.s;
          height = (mode === "tall" ? 8.6 : 5.2) * t.s;
          cy = (mode === "tall" ? 6.2 : 6.8) * t.s;
          dummy.position.set(t.x, cy, t.z);
          dummy.scale.set(radius, height, radius);
        }
        dummy.rotation.set(0, rand() * 6.28, rand() * 0.16);
        dummy.updateMatrix();
        mesh.setMatrixAt(i, dummy.matrix);
        c.set(t.color);
        mesh.setColorAt(i, c);
      }
      mesh.instanceMatrix.needsUpdate = true;
      if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
      this.layers.greens.add(mesh);
    };
    makeCanopy(round, roundGeo, "round");
    makeCanopy(tall, roundGeo, "tall");
    makeCanopy(cone, coneGeo, "cone");
    makeCanopy(shrubs, shrubGeo, "shrub");
  }

  /* ---------------------------------------------------------
     labels, selection, picking, camera
     --------------------------------------------------------- */

  _register(id, layer, data) {
    this.objectIndex.set(id, {
      id,
      layer,
      ...data,
    });
  }

  _getHighlight(id, level) {
    return level === 2 ? 0.34 : level === 1 ? 0.16 : 0;
  }

  _applyHighlight(id, level) {
    const mats = this.highlightMaterials.get(id);
    if (!mats) return;
    for (const mat of mats) {
      if (!mat || !mat.emissive) continue;
      if (mat.userData.baseEmissive === undefined) {
        mat.userData.baseEmissive = mat.emissive.getHex();
      }
      if (level === 0) {
        mat.emissive.setHex(mat.userData.baseEmissive);
        mat.emissiveIntensity = 1;
      } else {
        mat.emissive.setHex(0xffc36a);
        mat.emissiveIntensity = level === 2 ? 0.48 : 0.25;
      }
    }
  }

  _refreshSelectionVisuals() {
    for (const [id] of this.highlightMaterials) {
      let level = 0;
      if (id === this.selectedId) level = 2;
      else if (id === this.hoveredId) level = 1;
      this._applyHighlight(id, level);
    }
    this._updateSelectionPad();
  }

  _ensureSelectionPad() {
    if (this.selectionPad) return;
    const geom = new THREE.PlaneGeometry(1, 1);
    geom.rotateX(-Math.PI / 2);
    const mat = new THREE.MeshBasicMaterial({
      color: 0xe4a94e,
      transparent: true,
      opacity: 0.32,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    this.selectionPad = new THREE.Mesh(geom, mat);
    this.selectionPad.renderOrder = 5;
    this.selectionPad.visible = false;
    this.scene.add(this.selectionPad);

    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xffd686,
      transparent: true,
      opacity: 0.8,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    this.selectionRing = new THREE.Mesh(
      new THREE.RingGeometry(0.83, 1, 56),
      ringMat,
    );
    this.selectionRing.rotation.x = -Math.PI / 2;
    this.selectionRing.visible = false;
    this.scene.add(this.selectionRing);

    const pinGroup = new THREE.Group();
    const pin = new THREE.Mesh(
      new THREE.OctahedronGeometry(6.4, 0),
      new THREE.MeshBasicMaterial({ color: 0xffd27a }),
    );
    pin.scale.y = 1.35;
    pinGroup.add(pin);
    this.selectionPin = pinGroup;
    this.selectionPin.visible = false;
    this.scene.add(this.selectionPin);
  }

  _updateSelectionPad() {
    this._ensureSelectionPad();
    this.selectionPad.visible = false;
    this.selectionRing.visible = false;
    this.selectionPin.visible = false;
    if (!this.selectedId) return;
    const entry = this.objectIndex.get(this.selectedId);
    if (!entry) return;
    const fp = entry.footprint;
    if (entry.type === "building" && fp && !this.data.volleyball?.some((v) => this.selectedId === "volleyball-courts")) {
      this.selectionPad.visible = true;
      this.selectionPad.scale.set(fp.w + 9, 1, fp.d + 9);
      this.selectionPad.rotation.y = -(fp.rot || 0) * DEG;
      this.selectionPad.position.set(fp.x, 0.82, fp.z);
    } else {
      // For facilities and non-standard objects a warm ring is enough.
      const focus = entry.focusCenter || entry.anchor;
      const size = clamp((entry.focusSize || 60) * 0.42, 15, 90);
      this.selectionRing.visible = true;
      this.selectionRing.position.set(focus.x, 0.57, focus.z);
      this.selectionRing.scale.setScalar(size);
    }
    const anchor = entry.anchor;
    this.selectionPin.visible = true;
    this.selectionPin.position.set(anchor.x, anchor.y + 8, anchor.z);
  }

  setSelected(id) {
    if (this.selectedId === id) {
      this._refreshSelectionVisuals();
      return;
    }
    this.selectedId = id || null;
    this._refreshSelectionVisuals();
    this._syncLabelPositions(true);
  }

  _focusTween({ target, zoom, theta, phi, duration = 900 }) {
    const targetVec =
      target instanceof THREE.Vector3 ? target.clone() : this.controls.target.clone();
    const currentOffset = this.camera.position.clone().sub(this.controls.target);
    const curSpherical = new THREE.Spherical().setFromVector3(currentOffset);
    const useTheta = Number.isFinite(theta) ? theta : curSpherical.theta;
    const usePhi = Number.isFinite(phi) ? phi : curSpherical.phi;
    const offset = new THREE.Vector3().setFromSphericalCoords(
      CAMERA_RADIUS,
      clamp(usePhi, this.controls.minPolarAngle, this.controls.maxPolarAngle),
      useTheta,
    );
    const desiredZoom =
      Number.isFinite(zoom) && zoom > 0
        ? clamp(zoom, this.controls.minZoom, this.controls.maxZoom)
        : this.camera.zoom;
    this.viewTween = {
      t0: performance.now(),
      duration: this.reducedMotion ? 1 : duration,
      fromPos: this.camera.position.clone(),
      toPos: targetVec.clone().add(offset),
      fromTarget: this.controls.target.clone(),
      toTarget: targetVec,
      fromZoom: this.camera.zoom,
      toZoom: desiredZoom,
    };
  }

  focusObject(id) {
    const entry = this.objectIndex.get(id);
    if (!entry) return;
    const center = entry.focusCenter || entry.anchor;
    const target = new THREE.Vector3(center.x, Math.max(5, center.y), center.z);
    const ppm = this.height / this.fitH; // pixels per world unit at zoom 1
    const desiredPx = Math.min(250, Math.max(140, this.width * 0.4));
    const size = Math.max(16, entry.focusSize || 40);
    const zoom = clamp(desiredPx / (size * ppm), 1.7, 6.6);
    this._focusTween({ target, zoom, duration: 880 });
  }

  setPreset(name) {
    const presets = {
      panorama: {
        target: new THREE.Vector3(0, 10, 38),
        zoom: 1,
        theta: HOME_THETA,
        phi: HOME_PHI,
      },
      academy: {
        target: new THREE.Vector3(-303, 10, 36),
        zoom: 1.8,
        theta: -0.62,
        phi: 0.92,
      },
      lake: {
        target: new THREE.Vector3(70, 8, 62),
        zoom: 2.2,
        theta: -0.47,
        phi: 0.91,
      },
      sports: {
        target: new THREE.Vector3(350, 8, 260),
        zoom: 2.08,
        theta: -0.54,
        phi: 0.93,
      },
    };
    const p = presets[name] || presets.panorama;
    this._focusTween({ ...p, duration: 1100 });
  }

  resetView() {
    this._focusTween({
      target: this.homeTarget,
      zoom: 1,
      theta: HOME_THETA,
      phi: HOME_PHI,
      duration: 1100,
    });
  }

  zoomBy(factor) {
    const next = clamp(
      this.camera.zoom * factor,
      this.controls.minZoom,
      this.controls.maxZoom,
    );
    this._focusTween({
      target: this.controls.target.clone(),
      zoom: next,
      duration: 220,
    });
  }

  getNorthAngle() {
    const t = this.controls.target;
    const a = this._project(t.x, t.y, t.z);
    const b = this._project(t.x, t.y, t.z - 100);
    return (Math.atan2(b.x - a.x, -(b.y - a.y)) * 180) / Math.PI;
  }

  setLayer(name, visible) {
    if (!this.layers[name]) return;
    this.layers[name].visible = !!visible;
    this.layerVisibility[name] = !!visible;
    this.renderer.shadowMap.needsUpdate = true;
    this._syncLabelPositions(true);
    this._renderOnce();
  }

  setLabelsVisible(visible) {
    this.labelLayer.classList.toggle("is-hidden", !visible);
  }

  _pickAt(clientX, clientY) {
    const rect = this.renderer.domElement.getBoundingClientRect();
    if (!rect.width || !rect.height) return null;
    this._pointerNdc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    this._pointerNdc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    this._raycaster.setFromCamera(this._pointerNdc, this.camera);
    const hits = this._raycaster.intersectObjects(this.pickables, false);
    for (const hit of hits) {
      if (!hit.object.visible) continue;
      const id = hit.object.userData.selectId;
      if (!id) continue;
      const entry = this.objectIndex.get(id);
      if (entry && !this.layerVisibility[entry.layer]) continue;
      return id;
    }
    return null;
  }

  _setHover(id) {
    if (this.hoveredId === id) return;
    const previous = this.hoveredId;
    this.hoveredId = id;
    if (previous) this._applyHighlight(previous, previous === this.selectedId ? 2 : 0);
    if (id) this._applyHighlight(id, id === this.selectedId ? 2 : 1);
    this.renderer.domElement.style.cursor = id ? "pointer" : "grab";
    this.onHover(id);
  }

  _bindEvents() {
    const canvas = this.renderer.domElement;
    canvas.addEventListener("pointermove", (event) => {
      if (event.pointerType === "touch") return;
      this._pointer = { x: event.clientX, y: event.clientY };
      if (this._pointerDown) return;
      if (this._hoverRaf) return;
      this._hoverRaf = requestAnimationFrame(() => {
        this._hoverRaf = 0;
        if (!this._pointer) return;
        const id = this._pickAt(this._pointer.x, this._pointer.y);
        this._setHover(id);
      });
    });
    canvas.addEventListener("pointerleave", () => {
      this._pointer = null;
      this._setHover(null);
    });
    canvas.addEventListener("pointerdown", (event) => {
      if (event.button !== 0) return;
      this._pointerDown = { x: event.clientX, y: event.clientY };
      this._setHover(null);
    });
    canvas.addEventListener("pointerup", (event) => {
      if (!this._pointerDown) return;
      const dx = event.clientX - this._pointerDown.x;
      const dy = event.clientY - this._pointerDown.y;
      const moved = Math.hypot(dx, dy);
      this._pointerDown = null;
      if (moved > 6 || event.button !== 0) return;
      const id = this._pickAt(event.clientX, event.clientY);
      this.onSelect(id, "canvas");
    });
    canvas.addEventListener("pointercancel", () => {
      this._pointerDown = null;
    });
    canvas.addEventListener("contextmenu", (event) => event.preventDefault());

    window.addEventListener("resize", () => this.resize());
    if (typeof ResizeObserver !== "undefined") {
      this._resizeObserver = new ResizeObserver(() => this.resize());
      this._resizeObserver.observe(this.container);
    }
  }

  resize() {
    const width = Math.max(280, this.container.clientWidth || 900);
    const height = Math.max(320, this.container.clientHeight || 700);
    if (width === this.width && height === this.height) return;
    this.width = width;
    this.height = height;
    this.renderer.setSize(width, height, false);
    this._refreshFrustum();
    this._renderOnce();
  }

  _project(x, y, z) {
    this._tmpVector.set(x, y, z).project(this.camera);
    return {
      x: (this._tmpVector.x * 0.5 + 0.5) * this.width,
      y: (-this._tmpVector.y * 0.5 + 0.5) * this.height,
      z: this._tmpVector.z,
    };
  }

  _syncLabelPositions(force = false) {
    if (!this.labelEls.length) return;
    const zoom = this.camera.zoom;
    const selectedId = this.selectedId;
    const order = [...this.labelEls].sort(
      (a, b) =>
        Number(b.id === selectedId) - Number(a.id === selectedId) ||
        (a.priority ?? 99) - (b.priority ?? 99),
    );
    const occupied = [];
    for (const entry of this.labelEls) entry._visibleNow = false;
    for (const entry of order) {
      const el = entry.el;
      const layer = entry.layer || this.labelLayerKey.get(entry.id);
      const layerOn = layer ? this.layerVisibility[layer] !== false : true;
      const zoomOk = zoom + 0.02 >= entry.minZoom || entry.id === selectedId;
      if (!layerOn || !zoomOk) continue;
      const p = this._project(entry.x, entry.y, entry.z);
      if (p.z < -1 || p.z > 1) continue;
      if (p.x < -40 || p.y < -20 || p.x > this.width + 40 || p.y > this.height + 20) continue;
      const w = entry.w || Math.max(76, entry.text.length * 14 + 30);
      const h = entry.h || 27;
      // Keep the entire pill inside the stage: it is anchored at its bottom
      // centre via translate(-50%, -100%).
      if (
        p.x - w / 2 < 4 ||
        p.x + w / 2 > this.width - 4 ||
        p.y - h < 4 ||
        p.y > this.height - 6
      ) {
        continue;
      }
      const rect = { x: p.x - w / 2, y: p.y - h / 2, w, h };
      const isSelected = entry.id === selectedId;
      let collides = false;
      if (!isSelected && !entry.always) {
        for (const o of occupied) {
          if (
            rect.x < o.x + o.w + 4 &&
            rect.x + w + 4 > o.x &&
            rect.y < o.y + o.h + 2 &&
            rect.y + h + 2 > o.y
          ) {
            collides = true;
            break;
          }
        }
      }
      if (collides) continue;
      occupied.push(rect);
      entry._visibleNow = true;
      entry._screenX = p.x;
      entry._screenY = p.y;
      entry.el.classList.add("is-visible");
      entry.el.classList.toggle("is-selected", entry.id === selectedId);
      entry.el.style.transform = `translate3d(${p.x.toFixed(1)}px, ${p.y.toFixed(1)}px, 0) translate(-50%, -100%)`;
    }
    for (const entry of this.labelEls) {
      if (!entry._visibleNow) entry.el.classList.remove("is-visible", "is-selected");
    }
  }

  /* ---------------------------------------------------------
     render loop
     --------------------------------------------------------- */

  _renderOnce() {
    if (!this.camera) return;
    this.renderer.render(this.scene, this.camera);
  }

  setActive(active) {
    this.active = !!active;
    if (this.active) {
      if (!this.raf) {
        this.clock.getDelta();
        this.raf = requestAnimationFrame(this._tick);
      }
    } else if (this.raf) {
      cancelAnimationFrame(this.raf);
      this.raf = 0;
    }
  }

  _tick(now) {
    if (!this.active) {
      this.raf = 0;
      return;
    }
    this.raf = requestAnimationFrame(this._tick);
    const dt = Math.min(0.05, this.clock.getDelta());
    if (this.viewTween) {
      const tw = this.viewTween;
      const t = clamp((now - tw.t0) / tw.duration, 0, 1);
      const e = easeOutCubic(t);
      this.camera.position.lerpVectors(tw.fromPos, tw.toPos, e);
      this.controls.target.lerpVectors(tw.fromTarget, tw.toTarget, e);
      this.camera.zoom = tw.fromZoom + (tw.toZoom - tw.fromZoom) * e;
      this.camera.updateProjectionMatrix();
      if (t >= 1) this.viewTween = null;
    }
    const time = now * 0.001;
    if (!this.reducedMotion) {
      for (const u of this._waterUniforms) u.value = time;
    }
    if (this.selectionPin.visible) {
      this.selectionPin.rotation.y = time * 0.9;
      const entry = this.objectIndex.get(this.selectedId);
      if (entry) {
        this.selectionPin.position.y =
          entry.anchor.y + 8 + Math.sin(time * 2.1) * 1.8;
      }
    }
    this.controls.update();
    this.renderer.render(this.scene, this.camera);
    this._syncLabelPositions();
  }

  dispose() {
    this.setActive(false);
    if (this._hoverRaf) cancelAnimationFrame(this._hoverRaf);
    if (this._resizeObserver) this._resizeObserver.disconnect();
    this.controls?.dispose();
    this.renderer?.dispose();
    this.renderer?.domElement?.remove();
  }
}
