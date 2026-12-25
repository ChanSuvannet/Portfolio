import {
  AmbientLight, BufferGeometry, Color, DirectionalLight, Float32BufferAttribute, Group, IcosahedronGeometry,
  InstancedMesh, LineBasicMaterial, LineSegments, Mesh, MeshBasicMaterial, MeshLambertMaterial, Object3D, OrthographicCamera, PlaneGeometry,
  Raycaster, Scene, ShadowMaterial, ShapeUtils, SphereGeometry, Vector2, Vector3, WebGLRenderer,
} from "three";
import { LineMaterial } from "three/addons/lines/LineMaterial.js";
import { LineSegments2 } from "three/addons/lines/LineSegments2.js";
import { LineSegmentsGeometry } from "three/addons/lines/LineSegmentsGeometry.js";
import {
  AREAS, FLOOR, HEALTH, PLATE, SCHOOL, bend, boundary, buildings, city, floodLines, greens, pitch, plates, remoteArea, ripples, river, roadLine,
  roadStrip, trees, walkingCircles,
} from "./plan";
import { colours } from "./colours";

const CENTRE = new Vector3(1, 0, -9);
const START_TURN = 0.5; // radians, seen from the river side
const LIFT = 11;
const FOLD_TIME = 3400; // how long each area stays lifted in the Test view

const ease = (t) => (t <= 0 ? 0 : t >= 1 ? 1 : 1 - (1 - t) ** 4);
const clamp = (v, low, high) => Math.min(high, Math.max(low, v));

// ---- shapes ----
// Shapes are written straight into plain number lists. It is much faster than building one geometry per house.

const newShape = () => ({ positions: [], normals: [], edges: [] });

// One wall between two ground points, facing [nx, nz].
const addWall = ({ positions, normals }, p, q, from, to, nx, nz) => {
  positions.push(p.x, from, p.y, q.x, from, q.y, q.x, to, q.y, p.x, from, p.y, q.x, to, q.y, p.x, to, p.y);
  for (let i = 0; i < 6; i++) normals.push(nx, 0, nz);
};

const toPoints = (points) => points.map((p) => { const [x, z] = bend(p); return new Vector2(x, z); });

// A flat top. Positions are [x, z] seen from above.
const addTop = ({ positions, normals }, outer, holes, y) => {
  const all = [outer, ...holes].flat();
  ShapeUtils.triangulateShape(outer, holes).forEach(([a, b, c]) => {
    const [p, q, r] = [all[a], all[b], all[c]];
    const up = (q.x - p.x) * (r.y - p.y) - (q.y - p.y) * (r.x - p.x) < 0;
    (up ? [p, q, r] : [p, r, q]).forEach((v) => { positions.push(v.x, y, v.y); normals.push(0, 1, 0); });
  });
};

const addSolid = (shape, { outline, hole, from, to, roof }) => {
  const outer = toPoints(outline), holes = hole ? [toPoints(hole)] : [];
  if (!roof) addTop(shape, outer, holes, to);
  [outer, ...holes].forEach((ring, h) => {
    const facing = (ShapeUtils.area(ring) > 0 ? 1 : -1) * (h ? -1 : 1);
    ring.forEach((a, i) => {
      const b = ring[(i + 1) % ring.length], length = Math.hypot(b.x - a.x, b.y - a.y) || 1;
      const forward = facing > 0;
      addWall(shape, forward ? b : a, forward ? a : b, from, to, ((b.y - a.y) / length) * facing, (-(b.x - a.x) / length) * facing);
      shape.edges.push(a.x, from, a.y, b.x, from, b.y, a.x, to, a.y, b.x, to, b.y, a.x, from, a.y, a.x, to, a.y);
    });
  });
  if (!roof) return;
  // A pointed roof
  const x = outer.reduce((sum, p) => sum + p.x, 0) / outer.length, z = outer.reduce((sum, p) => sum + p.y, 0) / outer.length, peak = to + roof;
  outer.forEach((a, i) => {
    const b = outer[(i + 1) % outer.length];
    const n = new Vector3(x - a.x, roof, z - a.y).cross(new Vector3(b.x - a.x, 0, b.y - a.y)).normalize();
    const [p, q] = n.y < 0 ? [b, a] : [a, b];
    if (n.y < 0) n.negate();
    shape.positions.push(p.x, to, p.y, x, peak, z, q.x, to, q.y);
    for (let k = 0; k < 3; k++) shape.normals.push(n.x, n.y, n.z);
    shape.edges.push(a.x, to, a.y, x, peak, z);
  });
};

const solids = (parts) => { const shape = newShape(); parts.forEach((part) => addSolid(shape, part)); return shape; };
const flat = (points, y) => { const shape = newShape(); addTop(shape, toPoints(points), [], y); return geometryOf(shape); };
const lineGeometry = (positions) => new BufferGeometry().setAttribute("position", new Float32BufferAttribute(positions, 3));
const geometryOf = ({ positions, normals }) => lineGeometry(positions).setAttribute("normal", new Float32BufferAttribute(normals, 3));

const segments = (points, y) => points.slice(1).flatMap((point, i) => { const [a, b] = [bend(points[i]), bend(point)]; return [a[0], y, a[1], b[0], y, b[1]]; });
const loop = (points, y) => segments([...points, points[0]], y);
const thinLines = (positions, material) => new LineSegments(lineGeometry(positions), material);

const floorsOf = ({ outline, hole, from, to }) => {
  const levels = [];
  for (let y = from + FLOOR; y < to - 0.3; y += FLOOR) levels.push(...loop(outline, y), ...(hole ? loop(hole, y) : []));
  return levels;
};

// Lets the page breathe between two pieces of work, so scrolling never stops.
const pause = () => new Promise((resolve) => setTimeout(resolve));

// ---- the scene ----

export const createTown = async (canvas, { still, onSelect }) => {
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.debug.checkShaderErrors = false; // the check makes the page wait for the graphics card
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.autoUpdate = false; // shadows are drawn again only when something moves
  const scene = new Scene();
  const camera = new OrthographicCamera(-1, 1, 1, -1, 1, 900);

  scene.add(new AmbientLight(0xffffff, Math.PI * 0.62));
  const sun = new DirectionalLight(0xffffff, Math.PI * 0.49);
  sun.position.set(-95, 135, 62);
  sun.castShadow = true;
  const detail = innerWidth < 640 ? 2048 : 4096;
  sun.shadow.mapSize.set(detail, detail);
  Object.assign(sun.shadow.camera, { left: -150, right: 150, top: 150, bottom: -150, near: 1, far: 420 });
  sun.shadow.bias = -0.0008;
  scene.add(sun);

  // Materials that change with the theme are listed here by the colour they use.
  const themed = [];
  const tint = (key, material, opacityKey) => { themed.push([key, material, opacityKey]); return material; };
  const faces = (key, extra) => tint(key, new MeshLambertMaterial({ polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1, ...extra }));
  const line = (key, linewidth, extra) => tint(key, new LineMaterial({ linewidth, ...extra }));
  const add = (object, parent = scene) => { parent.add(object); return object; };
  const wide = (positions, material, parent) => {
    const object = new LineSegments2(new LineSegmentsGeometry().setPositions(positions), material);
    if (material.dashed) object.computeLineDistances();
    return add(object, parent);
  };

  // Ground, river and streets
  const shade = tint("shadow", new ShadowMaterial(), "shadowOpacity");
  const ground = add(new Mesh(new PlaneGeometry(700, 700).rotateX(-Math.PI / 2), shade));
  ground.receiveShadow = true;
  add(new Mesh(flat(river, 0.04), tint("water", new MeshBasicMaterial())));
  add(thinLines(ripples.flatMap((r) => segments(r, 0.08)), tint("ripple", new LineBasicMaterial())));
  const streetLines = tint("cityLine", new LineBasicMaterial());
  add(thinLines([...segments(roadLine, 0.06).filter((_, i) => Math.floor(i / 6) % 2 === 0)], streetLines));
  wide(segments(boundary, 0.1), line("ink", 1.6, { dashed: true, dashSize: 1.9, gapSize: 1.5 }));

  // The city around the town
  const cityShape = newShape();
  for (let i = 0; i < city.length; i++) {
    if (i % 120 === 0) await pause();
    addSolid(cityShape, city[i]);
  }
  await pause();
  const cityFaces = add(new Mesh(geometryOf(cityShape), faces("city")));
  cityFaces.castShadow = cityFaces.receiveShadow = true;
  add(thinLines(cityShape.edges, streetLines));
  await pause();

  // Four areas that can be lifted one by one
  const plateFaces = faces("plate"), plateLines = tint("plateLine", new LineBasicMaterial()), green = faces("green");
  const guides = line("ink", 1, { dashed: true, dashSize: 0.9, gapSize: 0.9 });
  const areas = Object.fromEntries(AREAS.map((area) => {
    const group = add(new Group());
    const own = plates.filter((plate) => plate.area === area);
    const base = solids(own.map(({ outline }) => ({ outline, from: 0, to: PLATE })));
    const mesh = add(new Mesh(geometryOf(base), plateFaces), group);
    mesh.castShadow = mesh.receiveShadow = true;
    add(thinLines(base.edges, plateLines), group);
    const lawns = greens.filter((g) => g.area === area);
    if (lawns.length) add(new Mesh(geometryOf(solids(lawns.map(({ outline }) => ({ outline, from: PLATE, to: PLATE + 0.12 })))), green), group).receiveShadow = true;
    // Dashed lines from a lifted area down to where it belongs
    const xs = own.flatMap(({ outline }) => outline.map(([x]) => x)), zs = own.flatMap(({ outline }) => outline.map(([, z]) => z));
    const corners = [[Math.min(...xs), Math.min(...zs)], [Math.max(...xs), Math.min(...zs)], [Math.max(...xs), Math.max(...zs)], [Math.min(...xs), Math.max(...zs)]];
    const strings = wide([...corners.flatMap((c) => { const [x, z] = bend(c); return [x, 0.1, z, x, LIFT, z]; }), ...loop(corners, 0.12)], guides);
    strings.visible = false;
    return [area, { group, strings, middle: [(Math.min(...xs) + Math.max(...xs)) / 2, 0], height: 0 }];
  }));

  const { outline: field } = pitch;
  const [[fx0, fz0], , [fx1, fz1]] = field;
  const fx = (fx0 + fx1) / 2, fz = (fz0 + fz1) / 2;
  const spot = Array.from({ length: 25 }, (_, i) => [fx + Math.cos((i / 24) * Math.PI * 2) * 1.5, fz + Math.sin((i / 24) * Math.PI * 2) * 1.5]);
  add(thinLines([...loop(field, PLATE + 0.06), ...segments([[fx, fz0], [fx, fz1]], PLATE + 0.06), ...segments(spot, PLATE + 0.06)], tint("floorLine", new LineBasicMaterial())), areas[pitch.area].group);

  // Trees
  const leaf = new IcosahedronGeometry(1, 1), leaves = faces("tree"), dummy = new Object3D();
  [undefined, ...AREAS].forEach((area) => {
    const own = trees.filter((tree) => tree.area === area);
    if (!own.length) return;
    const mesh = add(new InstancedMesh(leaf, leaves, own.length), area ? areas[area].group : scene);
    own.forEach(({ at, size }, i) => {
      const [x, z] = bend(at);
      dummy.position.set(x, (area ? PLATE : 0) + size * 1.25, z);
      dummy.scale.set(size, size * 1.25, size);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    });
    mesh.castShadow = true;
  });

  // Buildings: each has its own colour and grows from the ground
  // All buildings of an area share one drawing, which keeps the town light on phones.
  const outlineInk = line("outline", 1.4), walls = new MeshLambertMaterial({ vertexColors: true, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 });
  await pause();
  const floorLines = tint("floorLine", new LineBasicMaterial());
  const homes = [];
  for (const area of AREAS) {
    await pause();
    const shape = newShape();
    const own = buildings.filter((building) => building.area === area).map((building) => {
      const first = shape.positions.length / 3, firstEdge = shape.edges.length / 6;
      building.parts.forEach((part) => addSolid(shape, part));
      const [x, z] = bend(building.at);
      return {
        ...building, x, z, first, last: shape.positions.length / 3, firstEdge, lastEdge: shape.edges.length / 6,
        far: Math.hypot(x - CENTRE.x, z - CENTRE.z), colour: new Color(), from: new Color(), to: new Color(), since: -1e9, wait: 0, scale: 1,
      };
    });
    const geometry = geometryOf(shape).setAttribute("color", new Float32BufferAttribute(new Float32Array(shape.positions.length), 3));
    geometry.computeBoundingSphere();
    const mesh = add(new Mesh(geometry, walls), areas[area].group);
    mesh.castShadow = mesh.receiveShadow = true;
    mesh.position.y = PLATE;
    const outline = wide(shape.edges, outlineInk, areas[area].group);
    outline.position.y = PLATE;
    const drawing = { mesh, own, full: Float32Array.from(shape.positions), edges: shape.edges, lines: outline.geometry.getAttribute("instanceStart").data, position: geometry.getAttribute("position"), color: geometry.getAttribute("color") };
    mesh.userData.own = own;
    homes.push(...own.map((home) => Object.assign(home, { drawing })));
  }

  const dye = (home) => {
    const { color } = home.drawing, { r, g, b } = home.colour;
    for (let i = home.first; i < home.last; i++) color.setXYZ(i, r, g, b);
    color.needsUpdate = true;
  };
  const growTo = (home, scale) => {
    if (home.scale === scale) return;
    home.scale = scale;
    const { full, edges, lines, position } = home.drawing;
    for (let i = home.first; i < home.last; i++) position.array[i * 3 + 1] = full[i * 3 + 1] * scale;
    for (let i = home.firstEdge; i < home.lastEdge; i++) {
      lines.array[i * 6 + 1] = edges[i * 6 + 1] * scale;
      lines.array[i * 6 + 4] = edges[i * 6 + 4] * scale;
    }
    position.needsUpdate = lines.needsUpdate = true;
  };
  const marker = wide([0, 0, 0, 0, 0, 0], line("ink", 3)); // a bold outline around the building under the mouse
  marker.visible = false;
  // Floor lines are one drawing per area, and appear once the buildings have grown.
  const floors = AREAS.map((area) => {
    const lines = thinLines(homes.filter((h) => h.area === area).flatMap((h) => h.parts.flatMap(floorsOf)), floorLines);
    lines.position.y = PLATE;
    lines.visible = false;
    return add(lines, areas[area].group);
  });
  await pause();
  const cross = (() => { // on the roof of the health centre
    const [x, z] = HEALTH, y = PLATE + homes.find((h) => h.name === "health").height + 0.05, a = 1.9, w = 0.65;
    const mesh = new Mesh(flat([[x - w, z - a], [x + w, z - a], [x + w, z - w], [x + a, z - w], [x + a, z + w], [x + w, z + w], [x + w, z + a], [x - w, z + a], [x - w, z + w], [x - a, z + w], [x - a, z - w], [x - w, z - w]], y), tint("ink", new MeshBasicMaterial()));
    return add(mesh, areas.A.group);
  })();
  cross.renderOrder = 1;

  // Extra marks for single views
  const only = (step, object) => { object.visible = false; object.userData.step = step; return object; };
  const marks = [
    only("Explain", add(new Mesh(flat(roadStrip, 0.1), tint("strong", new MeshBasicMaterial())))),
    only("Explain", add(thinLines(floodLines.flatMap((l) => segments(l, PLATE + 0.16)), tint("flood", new LineBasicMaterial())))),
    ...walkingCircles.flatMap((circle) => [
      only("Plan", add(new Mesh(flat(circle, PLATE + 0.14), tint("public", new MeshBasicMaterial({ transparent: true, depthWrite: false }), "circleOpacity")))),
      only("Plan", wide(segments(circle, PLATE + 0.18), line("public", 1.6))),
    ]),
    only("Plan", wide(segments(remoteArea, PLATE + 0.18), line("ink", 2.2, { dashed: true, dashSize: 1.2, gapSize: 0.9 }))),
  ];

  // Lines from a building to the things that change its value, each with a travelling dot
  const reasonLines = Array.from({ length: 3 }, () => ({
    halo: only("Explain", wide([0, 0, 0, 0, 0, 0], line("halo", 7))), // keeps the line readable over the buildings
    solid: only("Explain", wide([0, 0, 0, 0, 0, 0], line("ink", 2.6))),
    dot: only("Explain", add(new Mesh(new SphereGeometry(0.95, 16, 12), tint("ink", new MeshBasicMaterial())))),
  }));
  reasonLines.forEach((reason) => [reason.halo, reason.solid, reason.dot].forEach((object, i) => { object.renderOrder = 3 + i; object.material.depthTest = false; object.material.transparent = true; }));

  // Cars on the main road
  const car = geometryOf(solids([{ outline: [[-0.95, -0.42], [0.95, -0.42], [0.95, 0.42], [-0.95, 0.42]], from: 0.1, to: 0.75 }]));
  const cars = Array.from({ length: 9 }, (_, i) => ({ mesh: add(new Mesh(car, tint("ink", new MeshBasicMaterial()))), lane: i % 2 ? 1.35 : -1.35, speed: (i % 2 ? -1 : 1) * (7 + (i * 3) % 5), start: i * 31 }));

  // ---- state ----

  let palette, step = "Estimate", selected = homes.find((h) => h.use === "home" && h.reasons.road > 0.1 && h.reasons.school > 0.06 && h.reasons.flood < -0.03 && h.area === "B");
  let hovered = null, fold = 0, foldSince = 0, turn = START_TURN, tilt = 0.74, turnTo = START_TURN, tiltTo = 0.74, touched = false;
  let width = 1, height = 1, born = null, stepSince = 0, frame = 0, running = false, curves = [], labels = [];

  const colourOf = (home) => {
    const value = home.level === null ? palette.blank : palette.value[home.level];
    if (step === "Estimate") return value;
    if (step === "Explain") return home === selected ? value : home.name === "school" ? palette.strong : palette.blank;
    if (step === "Test") return home.area === AREAS[fold] ? value : palette.learn;
    return palette[home.use];
  };

  const paint = (now, instant) => homes.forEach((home) => {
    const next = colourOf(home);
    if (!instant && home.goal === next) return;
    home.goal = next;
    home.from.copy(home.colour);
    home.to.set(next);
    home.since = now;
    home.wait = instant || still ? 0 : home.far * 7;
    if (instant || still) { home.colour.copy(home.to); home.since = -1e9; dye(home); }
  });

  const top = (home) => new Vector3(home.x, PLATE + home.height + areas[home.area].height, home.z);
  const onGround = (point, y = PLATE) => { const [x, z] = bend(point); return new Vector3(x, y, z); };
  const roadX = () => clamp(selected.at[0] + (selected.at[0] < 0 ? 50 : -50), -58, 60);
  const riverX = () => clamp(selected.at[0] + (selected.at[0] < 0 ? 34 : -34), -56, 58);
  const highest = homes.reduce((a, b) => ((b.level ?? -1) > (a.level ?? -1) || (b.level === a.level && b.height > a.height) ? b : a));
  const lowest = homes.filter((h) => h.level === 0).reduce((a, b) => (Math.hypot(b.x - 48, b.z + 30) < Math.hypot(a.x - 48, a.z + 30) ? b : a));
  const places = {
    highest: () => top(highest),
    lowest: () => top(lowest),
    selected: () => top(selected),
    school: () => onGround([SCHOOL[0], SCHOOL[1] - 2.6], PLATE + 3 * FLOOR),
    health: () => onGround(HEALTH, PLATE + 3 * FLOOR),
    road: () => onGround([roadX(), 0], 0.2),
    river: () => onGround([riverX(), 43], PLATE),
    tested: () => onGround([areas[AREAS[fold]].middle[0], -12], PLATE + areas[AREAS[fold]].height + 9),
    learning: () => onGround([areas[AREAS[(fold + 2) % 4]].middle[0], -12], PLATE + areas[AREAS[(fold + 2) % 4]].height + 9),
    remote: () => onGround([51, 23], PLATE + 4),
  };

  const connect = () => {
    const end = top(selected);
    curves = [["school", selected.reasons.school], ["road", selected.reasons.road], ["river", selected.reasons.flood]].map(([name, weight], i) => {
      const start = places[name](), high = start.clone().lerp(end, 0.5);
      high.y = Math.max(start.y, end.y) + 7 + start.distanceTo(end) * 0.16;
      const at = (t) => new Vector3().addScaledVector(start, (1 - t) ** 2).addScaledVector(high, 2 * t * (1 - t)).addScaledVector(end, t * t);
      const points = Array.from({ length: 41 }, (_, k) => at(k / 40));
      const falls = weight < 0;
      const positions = points.slice(1).flatMap((p, k) => (falls && k % 2 ? [] : [...points[k].toArray(), ...p.toArray()]));
      [reasonLines[i].halo, reasonLines[i].solid].forEach((object) => {
        object.geometry.dispose();
        object.geometry = new LineSegmentsGeometry().setPositions(positions);
      });
      return { at, count: positions.length / 6, matters: Math.abs(weight) > 0.03 };
    });
  };

  const showStep = (now) => {
    stepSince = now;
    marks.forEach((mark) => { mark.visible = mark.userData.step === step; });
    reasonLines.forEach(({ halo, solid: s, dot }, i) => { halo.visible = s.visible = step === "Explain" && curves[i].matters; dot.visible = s.visible && !still; });
  };

  const setTheme = () => {
    palette = colours[document.documentElement.classList.contains("dark") ? "dark" : "light"];
    themed.forEach(([key, material, opacityKey]) => {
      material.color.set(palette[key]);
      if (opacityKey) material.opacity = palette[opacityKey];
    });
    paint(performance.now(), true);
  };

  // ---- drawing ----

  const aim = () => {
    const away = 320;
    camera.position.set(CENTRE.x + Math.sin(turn) * Math.cos(tilt) * away, Math.sin(tilt) * away, CENTRE.z + Math.cos(turn) * Math.cos(tilt) * away);
    camera.lookAt(CENTRE);
    camera.updateMatrixWorld();
  };

  // Labels float above their place. When two would overlap, the one further back floats higher.
  const moveLabels = (instant) => {
    const placed = [];
    labels.map((label) => {
      const spotOn = places[label.name]().project(camera);
      return { label, x: ((spotOn.x + 1) / 2) * width, y: ((1 - spotOn.y) / 2) * height };
    }).sort((a, b) => b.y - a.y).forEach(({ label, x, y }) => {
      const half = label.width / 2 + 4;
      const boxX = clamp(x, half, width - half);
      let rise = label.rise;
      placed.forEach((other) => {
        const apart = Math.abs(other.x - boxX) >= other.half + half;
        const bottom = y - rise;
        if (!apart && bottom > other.top - 6 && bottom - label.height < other.bottom + 6) rise = y - other.top + 6;
      });
      label.now = instant || still ? rise : label.now + (rise - label.now) * 0.14;
      placed.push({ x: boxX, half, top: y - rise - label.height, bottom: y - rise });
      label.element.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
      label.leader.style.height = `${label.now.toFixed(1)}px`;
      label.box.style.transform = `translateX(${(boxX - x).toFixed(1)}px)`;
    });
  };

  let last = 0, shadowsOld = false, count = 0;
  const draw = (now) => {
    const gap = Math.min(60, now - last);
    last = now;
    born ??= now;
    const grown = still || now - born > 2500; // every building has reached its full height

    if (step === "Test" && !still && now - foldSince > FOLD_TIME) { fold = (fold + 1) % AREAS.length; foldSince = now; paint(now); }
    const settle = 1 - Math.exp(-gap / 190);
    AREAS.forEach((area, i) => {
      const it = areas[area], goal = step === "Test" && i === fold ? LIFT : 0;
      it.height = still ? goal : it.height + (goal - it.height) * settle;
      it.group.position.y = it.height;
      it.strings.visible = it.height > 0.4;
      it.strings.scale.y = Math.max(0.01, it.height / LIFT);
    });

    homes.forEach((home) => {
      growTo(home, grown ? 1 : Math.max(0.001, ease((now - born - 150 - home.far * 11) / 1100)));
      const t = (now - home.since - home.wait) / 500;
      if (t > 0 && t < 1.2) { home.colour.lerpColors(home.from, home.to, ease(t)); dye(home); }
    });
    cars.forEach(({ mesh, lane, speed, start }) => {
      const x = ((((start + (still ? 0 : (now / 1000) * speed)) % 280) + 280) % 280) - 140;
      const [px, pz] = bend([x, lane]), [qx, qz] = bend([x + 1, lane]);
      mesh.position.set(px, 0, pz);
      mesh.rotation.y = -Math.atan2(qz - pz, qx - px);
    });
    if (step === "Explain") {
      curves.forEach((curve, i) => {
        const { halo, solid: s, dot } = reasonLines[i], age = now - stepSince - 250 - i * 160;
        halo.geometry.instanceCount = s.geometry.instanceCount = still ? curve.count : Math.round(curve.count * ease(age / 900));
        const t = ((age - 700) / 1900) % 1;
        dot.visible = curve.matters && !still && age > 700;
        if (dot.visible) dot.position.copy(curve.at(t));
      });
    }

    const sway = still || touched ? 0 : Math.sin(now / 5200) * 0.07;
    turn += (turnTo + sway - turn) * (still ? 1 : 1 - Math.exp(-gap / 110));
    tilt += (tiltTo - tilt) * (still ? 1 : 1 - Math.exp(-gap / 110));
    aim();
    floors.forEach((lines) => { lines.visible = grown; });
    cross.visible = grown;
    if (hovered) marker.position.y = PLATE + areas[hovered.area].height;
    const growing = now - born < 3200, lifting = AREAS.some((area, i) => Math.abs(areas[area].height - (step === "Test" && i === fold ? LIFT : 0)) > 0.01);
    // Shadows cost the most, so they follow every third frame while things move.
    count += 1;
    if (still || (shadowsOld && !growing && !lifting) || ((growing || lifting) && count % 3 === 2)) renderer.shadowMap.needsUpdate = true;
    shadowsOld = growing || lifting;
    renderer.render(scene, camera);
    moveLabels();
  };
  // On slower devices every second frame is skipped, which leaves time for scrolling.
  let cost = 0, odd = false;
  const tick = (now) => {
    frame = requestAnimationFrame(tick);
    odd = !odd;
    if (cost > 7 && odd) return;
    draw(now);
    cost += (performance.now() - now - cost) * 0.08;
  };

  // ---- visitors ----

  const ray = new Raycaster(), pointer = new Vector2();
  const homeAt = (event) => {
    const box = canvas.getBoundingClientRect();
    pointer.set(((event.clientX - box.left) / box.width) * 2 - 1, 1 - ((event.clientY - box.top) / box.height) * 2);
    ray.setFromCamera(pointer, camera);
    const hit = ray.intersectObjects([...new Set(homes.map((h) => h.drawing.mesh))], false)[0];
    const home = hit?.object.userData.own.find((h) => hit.face.a >= h.first && hit.face.a < h.last);
    return home && home.level !== null ? home : null;
  };
  const hover = (home) => {
    if (home === hovered) return;
    hovered = home;
    marker.visible = Boolean(home);
    if (home) {
      marker.geometry.dispose();
      marker.geometry = new LineSegmentsGeometry().setPositions(home.drawing.edges.slice(home.firstEdge * 6, home.lastEdge * 6));
    }
    canvas.style.cursor = home ? "pointer" : "grab";
  };
  let drag = null;
  const events = {
    pointerdown: (e) => { if (e.isPrimary && e.button === 0) { drag = { x: e.clientX, y: e.clientY, turn: turnTo, tilt: tiltTo, moved: false }; } },
    pointermove: (e) => {
      if (!drag) { if (e.pointerType === "mouse") hover(homeAt(e)); return; }
      const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      if (!drag.moved && Math.hypot(dx, dy) > 5) { drag.moved = touched = true; canvas.setPointerCapture(e.pointerId); hover(null); canvas.style.cursor = "grabbing"; }
      if (!drag.moved) return;
      turnTo = drag.turn - dx * 0.0065;
      if (e.pointerType === "mouse") tiltTo = clamp(drag.tilt + dy * 0.004, 0.42, 1.25);
      if (!running) draw(performance.now());
    },
    pointerup: (e) => {
      if (drag && !drag.moved) { const home = homeAt(e); if (home) { selected = home; onSelect(home); } }
      drag = null;
      canvas.style.cursor = "grab";
    },
    pointercancel: () => { drag = null; },
    pointerleave: () => { if (!drag) hover(null); },
  };
  Object.entries(events).forEach(([name, handler]) => canvas.addEventListener(name, handler));

  const resize = () => {
    const box = canvas.parentElement.getBoundingClientRect();
    if (!box.width) return;
    ({ width, height } = box);
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
    renderer.setSize(width, height, false);
    // Wide enough for the whole town, and tall enough on narrow screens.
    const half = Math.max(width < 640 ? 76 : 96, (60 * width) / height);
    outlineInk.linewidth = clamp((width / half) * 0.15, 0.7, 1.5);
    Object.assign(camera, { left: -half, right: half, top: (half * height) / width, bottom: (-half * height) / width });
    camera.updateProjectionMatrix();
    if (!running) draw(performance.now());
  };

  const themeWatcher = new MutationObserver(() => { setTheme(); draw(performance.now()); });
  themeWatcher.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  const sizeWatcher = new ResizeObserver(resize);

  setTheme();
  connect();
  showStep(0);
  canvas.style.cursor = "grab";
  // Prepare the graphics card a little at a time, then make the first two drawings apart from each other.
  const ready = new Set();
  const kinds = [];
  scene.traverse((object) => { if (object.material && !ready.has(object.material)) { ready.add(object.material); kinds.push(object); } });
  for (const object of kinds) {
    await pause();
    renderer.compile(object, camera, scene);
  }
  sizeWatcher.observe(canvas.parentElement);

  return {
    selected: () => selected,
    setStep: (next) => {
      const now = performance.now();
      if (next === "Test" && step !== "Test") { fold = still ? 1 : 0; foldSince = now; }
      step = next;
      if (step === "Explain") connect();
      showStep(now);
      paint(now);
      if (!running) draw(now);
    },
    setLabels: (next) => {
      labels = next.map(({ name, element }) => {
        const box = element.querySelector("[data-box]"), leader = element.querySelector("[data-leader]");
        const rise = Number(leader.dataset.leader);
        return { name, element, box, leader, rise, now: rise, width: box.offsetWidth, height: box.offsetHeight };
      });
      aim();
      moveLabels(true);
    },
    turnBy: (amount) => { touched = true; turnTo += amount; if (!running) draw(performance.now()); },
    run: (on) => {
      if (on === running) return;
      running = on && !still;
      cancelAnimationFrame(frame);
      if (running) { last = performance.now(); frame = requestAnimationFrame(tick); } else draw(performance.now());
    },
    dispose: () => {
      cancelAnimationFrame(frame);
      themeWatcher.disconnect();
      sizeWatcher.disconnect();
      Object.entries(events).forEach(([name, handler]) => canvas.removeEventListener(name, handler));
      scene.traverse((object) => { object.geometry?.dispose(); object.material?.dispose?.(); });
      renderer.dispose();
    },
  };
};
