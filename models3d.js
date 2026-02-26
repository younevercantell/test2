/**
 * Detailed procedural 3D models and optional GLTF loading.
 * Used when the agent interprets the drawing/description.
 */
(function (global) {
  const THREE = global.THREE;
  if (!THREE) return;

  // Use single-file .glb (no separate .bin) to avoid CORS on secondary requests.
  // jsDelivr adds CORS for GitHub repos.
  var CDN_KHRONOS = "https://cdn.jsdelivr.net/gh/KhronosGroup/glTF-Sample-Models@master/2.0";
  var CDN_DEMO = "https://cdn.jsdelivr.net/gh/gkjohnson/3d-demo-data@main/models";

  var MODEL_URLS = {
    duck: CDN_KHRONOS + "/Duck/glTF-Binary/Duck.glb",
    avocado: CDN_KHRONOS + "/Avocado/glTF-Binary/Avocado.glb",
    helmet: CDN_KHRONOS + "/DamagedHelmet/glTF-Binary/DamagedHelmet.glb",
    camera: CDN_KHRONOS + "/AntiqueCamera/glTF-Binary/AntiqueCamera.glb",
    boombox: CDN_KHRONOS + "/BoomBox/glTF-Binary/BoomBox.glb",
    lantern: CDN_KHRONOS + "/Lantern/glTF-Binary/Lantern.glb",
    suzanne: CDN_KHRONOS + "/Suzanne/glTF-Binary/Suzanne.glb",
    toyCar: CDN_KHRONOS + "/ToyCar/glTF-Binary/ToyCar.glb",
    cesiumMilkTruck: CDN_KHRONOS + "/CesiumMilkTruck/glTF-Binary/CesiumMilkTruck.glb",
    buggy: CDN_KHRONOS + "/Buggy/glTF-Binary/Buggy.glb",
    fox: CDN_KHRONOS + "/Fox/glTF-Binary/Fox.glb",
    // External library models (gkjohnson/3d-demo-data)
    lamborghini: CDN_DEMO + "/lamborghini/scene.glb",
    japaneseGarden: CDN_DEMO + "/japanese-bridge-garden/scene.glb",
  };

  function mat(color, opts) {
    opts = opts || {};
    return new THREE.MeshPhongMaterial({
      color: color,
      emissive: opts.emissive || 0x0,
      shininess: opts.shininess != null ? opts.shininess : 30,
      specular: opts.specular || 0x333333,
    });
  }

  function buildDetailedHouse() {
    var group = new THREE.Group();
    var wallColor = 0xc4b5a0;
    var roofColor = 0x6b4423;
    var doorColor = 0x4a3728;
    var windowColor = 0x87ceeb;
    var chimneyColor = 0x8b4513;

    var main = new THREE.Mesh(
      new THREE.CylinderGeometry(3.2, 3.5, 5, 12),
      mat(wallColor, { shininess: 20 })
    );
    main.position.y = 2.5;
    main.rotation.x = -Math.PI / 2;
    group.add(main);

    var roof = new THREE.Mesh(
      new THREE.ConeGeometry(5.2, 2.8, 12),
      mat(roofColor, { shininess: 15 })
    );
    roof.position.y = 7.4;
    roof.rotation.x = -Math.PI / 2;
    roof.rotation.z = Math.PI / 4;
    group.add(roof);

    var door = new THREE.Mesh(
      new THREE.CylinderGeometry(0.7, 0.75, 0.15, 16),
      mat(doorColor)
    );
    door.position.set(0, 1.1, 2.53);
    door.rotation.x = -Math.PI / 2;
    door.scale.set(1, 2.2 / 1.4, 1);
    group.add(door);

    var w1 = new THREE.Mesh(
      new THREE.CylinderGeometry(0.6, 0.62, 0.1, 16),
      mat(windowColor, { emissive: 0x222244, shininess: 80 })
    );
    w1.position.set(-1.8, 3.5, 2.53);
    w1.rotation.x = -Math.PI / 2;
    group.add(w1);

    var w2 = new THREE.Mesh(
      new THREE.CylinderGeometry(0.6, 0.62, 0.1, 16),
      mat(windowColor, { emissive: 0x222244, shininess: 80 })
    );
    w2.position.set(1.8, 3.5, 2.53);
    w2.rotation.x = -Math.PI / 2;
    group.add(w2);

    var chimney = new THREE.Mesh(
      new THREE.CylinderGeometry(0.65, 0.7, 2.5, 12),
      mat(chimneyColor, { shininess: 10 })
    );
    chimney.position.set(2.5, 8.2, -0.5);
    chimney.rotation.x = -Math.PI / 2;
    group.add(chimney);

    var step1 = new THREE.Mesh(
      new THREE.CylinderGeometry(1.1, 1.15, 0.2, 16),
      mat(0x5c4033)
    );
    step1.position.set(0, 0.1, 3.1);
    step1.rotation.x = -Math.PI / 2;
    group.add(step1);

    return group;
  }

  function buildDetailedTree() {
    var group = new THREE.Group();
    var trunkGeom = new THREE.CylinderGeometry(0.5, 1, 3.5, 10);
    var trunk = new THREE.Mesh(trunkGeom, mat(0x5d4037, { shininess: 10 }));
    trunk.position.y = 1.75;
    trunk.rotation.x = -Math.PI / 2;
    group.add(trunk);

    var foliageColor = 0x2e7d32;
    var foliageGeom = new THREE.SphereGeometry(1.8, 32, 24);
    var foliageMat = mat(foliageColor, { shininess: 12 });
    var f1 = new THREE.Mesh(foliageGeom, foliageMat);
    f1.position.set(0, 4.2, 0);
    f1.rotation.x = -Math.PI / 2;
    f1.scale.set(1, 1, 1);
    group.add(f1);

    var f2 = new THREE.Mesh(new THREE.SphereGeometry(1.4, 28, 20), foliageMat);
    f2.position.set(0.9, 5.2, 0.4);
    f2.rotation.x = -Math.PI / 2;
    group.add(f2);

    var f3 = new THREE.Mesh(new THREE.SphereGeometry(1.2, 24, 20), foliageMat);
    f3.position.set(-0.7, 5.5, -0.2);
    f3.rotation.x = -Math.PI / 2;
    group.add(f3);

    var f4 = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 16), foliageMat);
    f4.position.set(0.3, 6, 0.6);
    f4.rotation.x = -Math.PI / 2;
    group.add(f4);

    return group;
  }

  function buildDetailedSphere() {
    var group = new THREE.Group();
    var core = new THREE.Mesh(
      new THREE.SphereGeometry(4.5, 64, 48),
      mat(0xf5d76e, { emissive: 0x332200, shininess: 60, specular: 0x554433 })
    );
    group.add(core);

    var innerGlow = new THREE.Mesh(
      new THREE.SphereGeometry(4.2, 32, 24),
      mat(0xffaa33, { emissive: 0x663300, shininess: 20 })
    );
    group.add(innerGlow);

    var ring = new THREE.Mesh(
      new THREE.RingGeometry(5.5, 7, 64),
      mat(0xf5d76e, { emissive: 0x221100 })
    );
    ring.rotation.x = -Math.PI / 2;
    group.add(ring);

    return group;
  }

  var CORS_PROXIES = [
    "https://corsproxy.io/?",
    "https://api.allorigins.win/raw?url=",
  ];

  function loadGLTF(url, done) {
    if (typeof THREE.GLTFLoader === "undefined") {
      if (typeof console !== "undefined") console.warn("Models3D: THREE.GLTFLoader not found. Load the loader script after Three.js.");
      done(null);
      return;
    }
    var loader = new THREE.GLTFLoader();
    var timeoutId;
    var finished = false;

    function finish(gltfScene) {
      if (finished) return;
      finished = true;
      if (timeoutId) clearTimeout(timeoutId);
      done(gltfScene || null);
    }

    function onSuccess(gltf) {
      if (gltf && gltf.scene) finish(gltf.scene);
      else finish(null);
    }
    function onError(err) {
      if (typeof console !== "undefined") console.warn("Models3D: Load failed", url, err);
      finish(null);
    }

    timeoutId = setTimeout(function () {
      if (typeof console !== "undefined") console.warn("Models3D: Load timeout for " + url);
      finish(null);
    }, 12000);

    function tryProxy(proxyIndex) {
      if (proxyIndex >= CORS_PROXIES.length) {
        onError(new Error("All proxy attempts failed"));
        return;
      }
      var base = CORS_PROXIES[proxyIndex];
      var proxyUrl = base + (base.indexOf("?") >= 0 ? "" : "?") + encodeURIComponent(url);
      fetch(proxyUrl, { mode: "cors" })
        .then(function (r) {
          if (!r.ok) throw new Error(r.status);
          return r.arrayBuffer();
        })
        .then(function (arrayBuffer) {
          if (!arrayBuffer || arrayBuffer.byteLength === 0) throw new Error("Empty response");
          loader.parse(arrayBuffer, "", onSuccess, onError);
        })
        .catch(function (err) {
          if (typeof console !== "undefined") console.warn("Models3D: Proxy " + proxyIndex + " failed", err);
          tryProxy(proxyIndex + 1);
        });
    }

    var isRemote = /^https?:\/\//i.test(url);
    if (isRemote) {
      loader.load(url, onSuccess, undefined, function (err) {
        if (typeof console !== "undefined") console.warn("Models3D: Direct load failed, trying proxy", url, err);
        tryProxy(0);
      });
    } else {
      loader.load(url, onSuccess, undefined, function (err) {
        onError(err);
      });
    }
  }

  function getModelUrlForSubject(subject, description) {
    var t = (description || "").toLowerCase();
    if (/\b(duck|bird)\b/.test(t)) return MODEL_URLS.duck;
    if (/\b(avocado|fruit)\b/.test(t)) return MODEL_URLS.avocado;
    if (/\b(helmet|armor)\b/.test(t)) return MODEL_URLS.helmet;
    if (/\b(camera|photo)\b/.test(t)) return MODEL_URLS.camera;
    if (/\b(boombox|radio|music)\b/.test(t)) return MODEL_URLS.boombox;
    if (/\b(lantern|lamp|light)\b/.test(t)) return MODEL_URLS.lantern;
    if (/\b(suzanne|monkey|character)\b/.test(t)) return MODEL_URLS.suzanne;
    return null;
  }

  /** Try URLs in order; callback with first loaded scene or null if all fail. */
  function loadFirstOf(urls, callback) {
    if (!urls.length) {
      callback(null);
      return;
    }
    var index = 0;
    function tryNext() {
      if (index >= urls.length) {
        callback(null);
        return;
      }
      loadGLTF(urls[index], function (scene) {
        if (scene) {
          callback(scene);
          return;
        }
        index++;
        tryNext();
      });
    }
    tryNext();
  }

  function boxSize(obj) {
    var b = new THREE.Box3().setFromObject(obj);
    var s = new THREE.Vector3();
    b.getSize(s);
    return s;
  }

  function centerAndScale(mesh, maxDim) {
    var b = new THREE.Box3().setFromObject(mesh);
    var center = new THREE.Vector3();
    b.getCenter(center);
    mesh.position.sub(center);
    var s = new THREE.Vector3();
    b.getSize(s);
    var m = Math.max(s.x, s.y, s.z);
    if (m > 0 && maxDim > 0) mesh.scale.multiplyScalar(maxDim / m);
  }

  function buildMountain() {
    var g = new THREE.Group();
    var cone = new THREE.Mesh(
      new THREE.ConeGeometry(6, 10, 20),
      mat(0x6b7b8a, { shininess: 15 })
    );
    cone.rotation.x = -Math.PI / 2;
    g.add(cone);
    var peak = new THREE.Mesh(
      new THREE.ConeGeometry(2, 4, 16),
      mat(0x8b9a9e)
    );
    peak.position.set(2, 3, 1);
    peak.rotation.x = -Math.PI / 2;
    g.add(peak);
    return g;
  }

  function buildFace() {
    var g = new THREE.Group();
    var head = new THREE.Mesh(
      new THREE.SphereGeometry(3, 32, 24),
      mat(0xe8c4a0, { shininess: 25 })
    );
    g.add(head);
    var eye1 = new THREE.Mesh(new THREE.SphereGeometry(0.35, 12, 8), mat(0x2a2a2a));
    eye1.position.set(-0.5, 0.4, 2.6);
    g.add(eye1);
    var eye2 = new THREE.Mesh(new THREE.SphereGeometry(0.35, 12, 8), mat(0x2a2a2a));
    eye2.position.set(0.5, 0.4, 2.6);
    g.add(eye2);
    return g;
  }

  function wheelAt(g, x, z, wheelMat, rimMat) {
    var tire = new THREE.Mesh(new THREE.TorusGeometry(0.38, 0.14, 24, 24), wheelMat);
    tire.position.set(x, 0.38, z);
    tire.rotation.x = Math.PI / 2;
    g.add(tire);
    var rim = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.12, 24), rimMat);
    rim.position.set(x, 0.38, z);
    rim.rotation.z = Math.PI / 2;
    g.add(rim);
  }

  function smoothBody(g, x, y, z, sx, sy, sz, bodyMat) {
    var m = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 24), bodyMat);
    m.position.set(x, y, z);
    m.rotation.x = -Math.PI / 2;
    m.scale.set(sx, sy, sz);
    g.add(m);
  }

  function buildCarSedan() {
    var g = new THREE.Group();
    var bodyColor = 0x1a1a2e;
    var windowColor = 0x87ceeb;
    var wheelColor = 0x0d0d0d;
    var rimColor = 0x444455;
    smoothBody(g, 1.4, 0.55, 0, 1.1, 0.45, 0.95, mat(bodyColor, { shininess: 50 }));
    smoothBody(g, -0.8, 0.75, 0, 0.9, 0.5, 0.92, mat(bodyColor, { shininess: 50 }));
    var glass = new THREE.Mesh(
      new THREE.CylinderGeometry(0.85, 0.9, 0.06, 28),
      mat(windowColor, { emissive: 0x0a1520, shininess: 90 })
    );
    glass.position.set(-0.8, 1.15, 0.88);
    glass.rotation.x = -Math.PI / 2 + 0.15;
    glass.scale.set(1, 1, 0.95);
    g.add(glass);
    var headlightL = new THREE.Mesh(new THREE.SphereGeometry(0.12, 20, 16), mat(0xffeedd, { emissive: 0x332200 }));
    headlightL.position.set(1.55, 0.5, 0.55);
    g.add(headlightL);
    var headlightR = new THREE.Mesh(new THREE.SphereGeometry(0.12, 20, 16), mat(0xffeedd, { emissive: 0x332200 }));
    headlightR.position.set(1.55, 0.5, -0.55);
    g.add(headlightR);
    var grille = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.32, 0.04, 24), mat(0x222222));
    grille.position.set(1.55, 0.35, 0);
    grille.rotation.z = Math.PI / 2;
    g.add(grille);
    wheelAt(g, -1, 1.02, mat(wheelColor), mat(rimColor));
    wheelAt(g, -1, -1.02, mat(wheelColor), mat(rimColor));
    wheelAt(g, 1, 1.02, mat(wheelColor), mat(rimColor));
    wheelAt(g, 1, -1.02, mat(wheelColor), mat(rimColor));
    return g;
  }

  function buildCarSUV() {
    var g = new THREE.Group();
    var bodyColor = 0x2d5016;
    var wheelMat = mat(0x0d0d0d);
    var rimMat = mat(0x333333);
    smoothBody(g, 0, 0.95, 0, 1.4, 0.75, 1.05, mat(bodyColor, { shininess: 35 }));
    smoothBody(g, -0.5, 1.6, 0, 0.8, 0.6, 1, mat(bodyColor, { shininess: 35 }));
    var glass = new THREE.Mesh(
      new THREE.CylinderGeometry(0.75, 0.78, 0.06, 28),
      mat(0x4488aa, { emissive: 0x0a1520, shininess: 80 })
    );
    glass.position.set(-0.5, 1.95, 0.98);
    glass.rotation.x = -Math.PI / 2;
    g.add(glass);
    wheelAt(g, -1.1, 1.15, wheelMat, rimMat);
    wheelAt(g, -1.1, -1.15, wheelMat, rimMat);
    wheelAt(g, 1.1, 1.15, wheelMat, rimMat);
    wheelAt(g, 1.1, -1.15, wheelMat, rimMat);
    return g;
  }

  function buildCarSports() {
    var g = new THREE.Group();
    var bodyColor = 0xc0392b;
    var wheelMat = mat(0x0d0d0d);
    var rimMat = mat(0xcc0000);
    smoothBody(g, 1.2, 0.4, 0, 1.25, 0.3, 0.85, mat(bodyColor, { shininess: 55 }));
    smoothBody(g, -0.9, 0.55, 0, 0.7, 0.35, 0.8, mat(bodyColor, { shininess: 55 }));
    var glass = new THREE.Mesh(
      new THREE.CylinderGeometry(0.65, 0.68, 0.05, 28),
      mat(0x223344, { emissive: 0x0a1520, shininess: 95 })
    );
    glass.position.set(-0.9, 0.8, 0.78);
    glass.rotation.x = -Math.PI / 2 + 0.25;
    g.add(glass);
    wheelAt(g, -1.05, 0.88, wheelMat, rimMat);
    wheelAt(g, -1.05, -0.88, wheelMat, rimMat);
    wheelAt(g, 1.05, 0.88, wheelMat, rimMat);
    wheelAt(g, 1.05, -0.88, wheelMat, rimMat);
    return g;
  }

  function buildCat() {
    var g = new THREE.Group();
    var fur = mat(0xd4a574, { shininess: 15 });
    var body = new THREE.Mesh(new THREE.SphereGeometry(0.9, 32, 24), fur);
    body.position.set(0, 0.5, 0);
    body.rotation.x = -Math.PI / 2;
    body.scale.set(1.2, 1, 0.8);
    g.add(body);
    var head = new THREE.Mesh(new THREE.SphereGeometry(0.5, 28, 20), fur);
    head.position.set(0, 0.75, 0.95);
    head.rotation.x = -Math.PI / 2;
    g.add(head);
    var earL = new THREE.Mesh(new THREE.ConeGeometry(0.15, 0.35, 16), fur);
    earL.position.set(-0.2, 1.05, 1.1);
    earL.rotation.x = 0.3;
    earL.rotation.z = 0.2;
    g.add(earL);
    var earR = new THREE.Mesh(new THREE.ConeGeometry(0.15, 0.35, 16), fur);
    earR.position.set(0.2, 1.05, 1.1);
    earR.rotation.x = 0.3;
    earR.rotation.z = -0.2;
    g.add(earR);
    var eyeL = new THREE.Mesh(new THREE.SphereGeometry(0.06, 16, 12), mat(0x2a2a2a));
    eyeL.position.set(-0.12, 0.78, 1.38);
    g.add(eyeL);
    var eyeR = new THREE.Mesh(new THREE.SphereGeometry(0.06, 16, 12), mat(0x2a2a2a));
    eyeR.position.set(0.12, 0.78, 1.38);
    g.add(eyeR);
    var tail = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.12, 0.7, 24), fur);
    tail.position.set(0, 0.4, -0.95);
    tail.rotation.x = Math.PI / 2 + 0.4;
    g.add(tail);
    return g;
  }

  function buildCat2() {
    var g = new THREE.Group();
    var fur = mat(0x8b6914, { shininess: 12 });
    var body = new THREE.Mesh(new THREE.SphereGeometry(0.85, 32, 24), fur);
    body.position.set(0, 0.9, 0);
    body.rotation.x = -Math.PI / 2;
    body.scale.set(1.1, 1.2, 0.7);
    g.add(body);
    var head = new THREE.Mesh(new THREE.SphereGeometry(0.48, 28, 20), fur);
    head.position.set(0, 1.15, 0.85);
    head.rotation.x = -Math.PI / 2;
    g.add(head);
    var earL = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.32, 16), fur);
    earL.position.set(-0.18, 1.38, 1.05);
    earL.rotation.x = 0.4;
    g.add(earL);
    var earR = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.32, 16), fur);
    earR.position.set(0.18, 1.38, 1.05);
    earR.rotation.x = 0.4;
    g.add(earR);
    var eyeL = new THREE.Mesh(new THREE.SphereGeometry(0.055, 16, 12), mat(0x1a1a1a));
    eyeL.position.set(-0.1, 1.18, 1.28);
    g.add(eyeL);
    var eyeR = new THREE.Mesh(new THREE.SphereGeometry(0.055, 16, 12), mat(0x1a1a1a));
    eyeR.position.set(0.1, 1.18, 1.28);
    g.add(eyeR);
    var tail = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.1, 0.6, 24), fur);
    tail.position.set(0, 0.85, -0.9);
    tail.rotation.x = Math.PI / 2;
    tail.rotation.z = 0.3;
    g.add(tail);
    return g;
  }

  function buildCat3() {
    var g = new THREE.Group();
    var fur = mat(0x654321, { shininess: 10 });
    var body = new THREE.Mesh(new THREE.SphereGeometry(0.95, 32, 24), fur);
    body.position.set(0, 0.45, 0);
    body.rotation.x = -Math.PI / 2;
    body.scale.set(1.3, 1, 0.9);
    g.add(body);
    var head = new THREE.Mesh(new THREE.SphereGeometry(0.45, 28, 20), fur);
    head.position.set(0.55, 0.5, 0.5);
    head.rotation.x = -Math.PI / 2;
    g.add(head);
    var earL = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.28, 16), fur);
    earL.position.set(0.5, 0.68, 0.68);
    earL.rotation.x = 0.2;
    earL.rotation.z = -0.3;
    g.add(earL);
    var earR = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.28, 16), fur);
    earR.position.set(0.6, 0.68, 0.68);
    earR.rotation.x = 0.2;
    earR.rotation.z = 0.3;
    g.add(earR);
    var eyeL = new THREE.Mesh(new THREE.SphereGeometry(0.05, 16, 12), mat(0x222222));
    eyeL.position.set(0.52, 0.52, 0.88);
    g.add(eyeL);
    var eyeR = new THREE.Mesh(new THREE.SphereGeometry(0.05, 16, 12), mat(0x222222));
    eyeR.position.set(0.58, 0.52, 0.88);
    g.add(eyeR);
    var tail = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 0.5, 24), fur);
    tail.position.set(-0.7, 0.35, -0.2);
    tail.rotation.x = Math.PI / 2 + 0.2;
    tail.rotation.z = 0.5;
    g.add(tail);
    return g;
  }

  function buildDog() {
    var g = new THREE.Group();
    var fur = mat(0x8b6914, { shininess: 12 });
    var body = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 24), fur);
    body.position.set(0, 0.6, 0);
    body.rotation.x = -Math.PI / 2;
    body.scale.set(1.4, 1, 0.9);
    g.add(body);
    var head = new THREE.Mesh(new THREE.SphereGeometry(0.55, 28, 20), fur);
    head.position.set(0, 0.85, 1.05);
    head.rotation.x = -Math.PI / 2;
    g.add(head);
    var snout = new THREE.Mesh(new THREE.SphereGeometry(0.25, 24, 16), mat(0xd4a574));
    snout.position.set(0, 0.8, 1.5);
    g.add(snout);
    var earL = new THREE.Mesh(new THREE.SphereGeometry(0.2, 24, 16), fur);
    earL.position.set(-0.35, 1.05, 0.95);
    earL.scale.set(1, 2, 0.3);
    g.add(earL);
    var earR = new THREE.Mesh(new THREE.SphereGeometry(0.2, 24, 16), fur);
    earR.position.set(0.35, 1.05, 0.95);
    earR.scale.set(1, 2, 0.3);
    g.add(earR);
    var eyeL = new THREE.Mesh(new THREE.SphereGeometry(0.07, 16, 12), mat(0x2a2a2a));
    eyeL.position.set(-0.15, 0.9, 1.35);
    g.add(eyeL);
    var eyeR = new THREE.Mesh(new THREE.SphereGeometry(0.07, 16, 12), mat(0x2a2a2a));
    eyeR.position.set(0.15, 0.9, 1.35);
    g.add(eyeR);
    var tail = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.06, 0.5, 24), fur);
    tail.position.set(0, 0.5, -1.1);
    tail.rotation.x = Math.PI / 2 + 0.5;
    g.add(tail);
    return g;
  }

  function buildDog2() {
    var g = new THREE.Group();
    var fur = mat(0x2c1810, { shininess: 10 });
    var body = new THREE.Mesh(new THREE.SphereGeometry(0.95, 32, 24), fur);
    body.position.set(0, 0.55, 0);
    body.rotation.x = -Math.PI / 2;
    body.scale.set(1.3, 1.1, 0.85);
    g.add(body);
    var head = new THREE.Mesh(new THREE.SphereGeometry(0.5, 28, 20), fur);
    head.position.set(0, 0.8, 0.98);
    head.rotation.x = -Math.PI / 2;
    g.add(head);
    var snout = new THREE.Mesh(new THREE.SphereGeometry(0.22, 24, 16), mat(0xc4956a));
    snout.position.set(0, 0.75, 1.4);
    g.add(snout);
    var earL = new THREE.Mesh(new THREE.SphereGeometry(0.18, 24, 16), fur);
    earL.position.set(-0.3, 0.98, 0.9);
    earL.scale.set(1, 2.2, 0.25);
    g.add(earL);
    var earR = new THREE.Mesh(new THREE.SphereGeometry(0.18, 24, 16), fur);
    earR.position.set(0.3, 0.98, 0.9);
    earR.scale.set(1, 2.2, 0.25);
    g.add(earR);
    var eyeL = new THREE.Mesh(new THREE.SphereGeometry(0.06, 16, 12), mat(0x1a1a1a));
    eyeL.position.set(-0.12, 0.84, 1.32);
    g.add(eyeL);
    var eyeR = new THREE.Mesh(new THREE.SphereGeometry(0.06, 16, 12), mat(0x1a1a1a));
    eyeR.position.set(0.12, 0.84, 1.32);
    g.add(eyeR);
    var tail = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.05, 0.45, 24), fur);
    tail.position.set(0, 0.45, -1.02);
    tail.rotation.x = Math.PI / 2 + 0.3;
    tail.rotation.z = 0.2;
    g.add(tail);
    return g;
  }

  function buildDog3() {
    var g = new THREE.Group();
    var fur = mat(0xe8e0d5, { shininess: 15 });
    var body = new THREE.Mesh(new THREE.SphereGeometry(1.05, 32, 24), fur);
    body.position.set(0, 0.65, 0);
    body.rotation.x = -Math.PI / 2;
    body.scale.set(1.35, 1.05, 0.88);
    g.add(body);
    var head = new THREE.Mesh(new THREE.SphereGeometry(0.52, 28, 20), fur);
    head.position.set(0, 0.9, 1.02);
    head.rotation.x = -Math.PI / 2;
    g.add(head);
    var snout = new THREE.Mesh(new THREE.SphereGeometry(0.24, 24, 16), mat(0xddaa77));
    snout.position.set(0, 0.85, 1.48);
    g.add(snout);
    var earL = new THREE.Mesh(new THREE.SphereGeometry(0.22, 24, 16), fur);
    earL.position.set(-0.32, 1.02, 0.92);
    earL.scale.set(1, 1.8, 0.35);
    g.add(earL);
    var earR = new THREE.Mesh(new THREE.SphereGeometry(0.22, 24, 16), fur);
    earR.position.set(0.32, 1.02, 0.92);
    earR.scale.set(1, 1.8, 0.35);
    g.add(earR);
    var eyeL = new THREE.Mesh(new THREE.SphereGeometry(0.065, 16, 12), mat(0x2a2a2a));
    eyeL.position.set(-0.14, 0.92, 1.38);
    g.add(eyeL);
    var eyeR = new THREE.Mesh(new THREE.SphereGeometry(0.065, 16, 12), mat(0x2a2a2a));
    eyeR.position.set(0.14, 0.92, 1.38);
    g.add(eyeR);
    var tail = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.055, 0.55, 24), fur);
    tail.position.set(0, 0.55, -1.12);
    tail.rotation.x = Math.PI / 2 + 0.6;
    g.add(tail);
    return g;
  }

  function buildHouseModern() {
    var g = new THREE.Group();
    var main = new THREE.Mesh(
      new THREE.CylinderGeometry(2.8, 3, 4, 14),
      mat(0xe0e0e0, { shininess: 25 })
    );
    main.position.y = 2;
    main.rotation.x = -Math.PI / 2;
    g.add(main);
    var door = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.62, 0.1, 16), mat(0x333333));
    door.position.set(0, 1, 2.53);
    door.rotation.x = -Math.PI / 2;
    door.scale.y = 2;
    g.add(door);
    var w1 = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.52, 0.1, 16), mat(0x88aacc, { shininess: 80 }));
    w1.position.set(-1.5, 2.5, 2.53);
    w1.rotation.x = -Math.PI / 2;
    g.add(w1);
    var w2 = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.52, 0.1, 16), mat(0x88aacc, { shininess: 80 }));
    w2.position.set(1.5, 2.5, 2.53);
    w2.rotation.x = -Math.PI / 2;
    g.add(w2);
    return g;
  }

  function buildHouseCottage() {
    var g = new THREE.Group();
    var base = new THREE.Mesh(
      new THREE.CylinderGeometry(2.5, 2.8, 2.2, 14),
      mat(0x8b7355, { shininess: 15 })
    );
    base.position.y = 1.1;
    base.rotation.x = -Math.PI / 2;
    g.add(base);
    var roof = new THREE.Mesh(
      new THREE.ConeGeometry(3.2, 2.5, 14),
      mat(0x4a3728, { shininess: 10 })
    );
    roof.position.y = 3.2;
    roof.rotation.x = -Math.PI / 2;
    g.add(roof);
    var door = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.42, 0.1, 16), mat(0x3d2914));
    door.position.set(0, 0.7, 2.55);
    door.rotation.x = -Math.PI / 2;
    door.scale.y = 1.75;
    g.add(door);
    return g;
  }

  function buildTreePine() {
    var g = new THREE.Group();
    var trunk = new THREE.Mesh(
      new THREE.CylinderGeometry(0.4, 0.6, 2.5, 24),
      mat(0x5d4037)
    );
    trunk.position.y = 1.25;
    trunk.rotation.x = -Math.PI / 2;
    g.add(trunk);
    var cone1 = new THREE.Mesh(
      new THREE.ConeGeometry(1.8, 2.5, 24),
      mat(0x1b5e20, { shininess: 10 })
    );
    cone1.position.y = 3.2;
    cone1.rotation.x = -Math.PI / 2;
    g.add(cone1);
    var cone2 = new THREE.Mesh(
      new THREE.ConeGeometry(1.2, 2, 24),
      mat(0x2e7d32, { shininess: 10 })
    );
    cone2.position.y = 5;
    cone2.rotation.x = -Math.PI / 2;
    g.add(cone2);
    var cone3 = new THREE.Mesh(
      new THREE.ConeGeometry(0.6, 1.2, 24),
      mat(0x388e3c)
    );
    cone3.position.y = 6.2;
    cone3.rotation.x = -Math.PI / 2;
    g.add(cone3);
    return g;
  }

  function buildTreePalm() {
    var g = new THREE.Group();
    var trunk = new THREE.Mesh(
      new THREE.CylinderGeometry(0.35, 0.5, 3.5, 24),
      mat(0x8d6e63, { shininess: 15 })
    );
    trunk.position.y = 1.75;
    trunk.rotation.x = -Math.PI / 2;
    g.add(trunk);
    var leaf = new THREE.Mesh(
      new THREE.ConeGeometry(0.15, 1.2, 12),
      mat(0x2e7d32)
    );
    for (var i = 0; i < 8; i++) {
      var a = (i / 8) * Math.PI * 2;
      var l = leaf.clone();
      l.position.set(Math.cos(a) * 0.5, 4.2 + Math.sin(a) * 0.2, Math.sin(a) * 0.5);
      l.rotation.x = -Math.PI / 2 + 0.5;
      l.rotation.z = a;
      g.add(l);
    }
    return g;
  }

  function buildSphereMoon() {
    var g = new THREE.Group();
    var moon = new THREE.Mesh(
      new THREE.SphereGeometry(4, 48, 32),
      mat(0x9e9e9e, { shininess: 8, specular: 0x222222 })
    );
    g.add(moon);
    return g;
  }

  function buildSpherePlanet() {
    var g = new THREE.Group();
    var planet = new THREE.Mesh(
      new THREE.SphereGeometry(3.5, 48, 32),
      mat(0x1565c0, { shininess: 25 })
    );
    g.add(planet);
    var ring = new THREE.Mesh(
      new THREE.RingGeometry(4.5, 6, 64),
      mat(0xc4a574, { shininess: 20 })
    );
    ring.rotation.x = -Math.PI / 2;
    g.add(ring);
    return g;
  }

  function buildMountainVolcano() {
    var g = new THREE.Group();
    var cone = new THREE.Mesh(
      new THREE.ConeGeometry(5, 9, 24),
      mat(0x4a4a4a, { shininess: 10 })
    );
    cone.rotation.x = -Math.PI / 2;
    g.add(cone);
    var crater = new THREE.Mesh(
      new THREE.CylinderGeometry(1.2, 1.5, 0.3, 24),
      mat(0x1a1a1a, { emissive: 0x330000 })
    );
    crater.position.y = 0.2;
    crater.rotation.x = -Math.PI / 2;
    g.add(crater);
    return g;
  }

  function buildMountainRange() {
    var g = new THREE.Group();
    for (var i = 0; i < 3; i++) {
      var peak = new THREE.Mesh(
        new THREE.ConeGeometry(2 + i * 0.5, 4 + i, 18),
        mat(0x607d8b, { shininess: 12 })
      );
      peak.position.set((i - 1) * 3, 2 + i * 0.5, (i - 1) * 1.5);
      peak.rotation.x = -Math.PI / 2;
      g.add(peak);
    }
    return g;
  }

  function tintObject(obj, hex) {
    obj.traverse(function (c) {
      if (c.material) {
        var m = c.material;
        if (m.color) m.color.setHex(hex);
      }
    });
    return obj;
  }

  function getModelVariantsForSubject(subject, description, callback) {
    if (typeof callback !== "function") return;
    function fail() {
      var p = createPlaceholder();
      callback([p.clone(true), p.clone(true), p.clone(true)]);
    }
    function ok(arr) {
      if (arr.length >= 3) {
        callback(arr);
        return;
      }
      var ph = createPlaceholder();
      callback([
        arr[0] || ph.clone(true),
        arr[1] || arr[0] || ph.clone(true),
        arr[2] || arr[0] || ph.clone(true)
      ]);
    }

    if (subject === "sphere") {
      ok([buildDetailedSphere(), buildSphereMoon(), buildSpherePlanet()]);
      return;
    }
    if (subject === "house") {
      ok([buildDetailedHouse(), buildHouseModern(), buildHouseCottage()]);
      return;
    }
    if (subject === "tree") {
      ok([buildDetailedTree(), buildTreePine(), buildTreePalm()]);
      return;
    }
    if (subject === "mountain") {
      ok([buildMountain(), buildMountainVolcano(), buildMountainRange()]);
      return;
    }
    if (subject === "face") {
      var f1 = buildFace();
      var f2 = buildFace();
      f2.scale.setScalar(0.9);
      f2.rotation.y = 0.3;
      var f3 = buildFace();
      f3.scale.setScalar(1.1);
      f3.rotation.y = -0.2;
      ok([f1, f2, f3]);
      return;
    }
    if (subject === "car") {
      loadFirstOf([MODEL_URLS.toyCar, MODEL_URLS.cesiumMilkTruck, MODEL_URLS.buggy, MODEL_URLS.lamborghini], function (scene) {
        if (scene) {
          try {
            centerAndScale(scene, 10);
            scene.rotation.x = -Math.PI / 2;
            var s1 = scene;
            var s2 = tintObject(scene.clone(true), 0x88aacc);
            var s3 = tintObject(scene.clone(true), 0xccaa88);
            ok([s1, s2, s3]);
          } catch (e) {
            if (typeof console !== "undefined") console.warn("Models3D: car setup failed", e);
            fail();
          }
        } else {
          fail();
        }
      });
      return;
    }
    if (subject === "cat" || subject === "dog") {
      loadFirstOf([MODEL_URLS.fox, MODEL_URLS.duck], function (scene) {
        if (scene) {
          try {
            centerAndScale(scene, 8);
            scene.rotation.x = -Math.PI / 2;
            var s1 = scene;
            var s2 = tintObject(scene.clone(true), 0xbb9966);
            var s3 = tintObject(scene.clone(true), 0x6688aa);
            ok([s1, s2, s3]);
          } catch (e) {
            if (typeof console !== "undefined") console.warn("Models3D: animal setup failed", e);
            fail();
          }
        } else {
          fail();
        }
      });
      return;
    }
    if (subject === "tree") {
      loadFirstOf([MODEL_URLS.japaneseGarden, MODEL_URLS.avocado], function (scene) {
        if (scene) {
          try {
            centerAndScale(scene, 12);
            scene.rotation.x = -Math.PI / 2;
            var s1 = scene;
            var s2 = tintObject(scene.clone(true), 0x88aa66);
            var s3 = tintObject(scene.clone(true), 0x668844);
            ok([s1, s2, s3]);
          } catch (e) {
            if (typeof console !== "undefined") console.warn("Models3D: tree setup failed", e);
            fail();
          }
        } else {
          fail();
        }
      });
      return;
    }
    if (subject === "abstract") {
      var ap = createPlaceholder();
      ok([ap.clone(true), ap.clone(true), ap.clone(true)]);
      return;
    }

    var url = getModelUrlForSubject(subject, description);
    if (url) {
      loadGLTF(url, function (scene) {
        if (scene) {
          centerAndScale(scene, 12);
          scene.rotation.x = -Math.PI / 2;
          var s1 = scene.clone(true);
          var s2 = tintObject(scene.clone(true), 0x88aacc);
          var s3 = tintObject(scene.clone(true), 0xccaa88);
          ok([s1, s2, s3]);
        } else {
          fail();
        }
      });
      return;
    }

    fail();
  }

  function createPlaceholder() {
    var g = new THREE.Group();
    g.add(new THREE.Mesh(
      new THREE.SphereGeometry(2, 32, 24),
      mat(0x3a3a42, { shininess: 10 })
    ));
    return g;
  }

  global.Models3D = {
    buildDetailedHouse: buildDetailedHouse,
    buildDetailedTree: buildDetailedTree,
    buildDetailedSphere: buildDetailedSphere,
    buildCarSedan: buildCarSedan,
    buildCat: buildCat,
    loadGLTF: loadGLTF,
    getModelUrlForSubject: getModelUrlForSubject,
    getModelVariantsForSubject: getModelVariantsForSubject,
    centerAndScale: centerAndScale,
    createPlaceholder: createPlaceholder,
    MODEL_URLS: MODEL_URLS,
  };
})(this);
