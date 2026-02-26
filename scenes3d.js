/**
 * Three viewports: each shows the same 3D model of the described object
 * from a different camera angle. No terrain, no extruded shapes, no tubes.
 */
(function () {
  function parseComment(text) {
    var t = (text || "").toLowerCase().trim();
    var subject = "default";
    if (!t) return { subject: subject };
    if (/\b(sun|moon|ball|sphere|circle|round|orb|globe|cloud|clouds|sky|bubble|puff)\b/.test(t)) subject = "sphere";
    else if (/\b(house|home|building|roof|cottage)\b/.test(t)) subject = "house";
    else if (/\b(tree|forest|nature|plant|palm|pine)\b/.test(t)) subject = "tree";
    else if (/\b(mountain|hill|peak|landscape|valley|volcano)\b/.test(t)) subject = "mountain";
    else if (/\b(face|person|portrait|head)\b/.test(t)) subject = "face";
    else if (/\b(car|vehicle|truck|auto|sedan|suv)\b/.test(t)) subject = "car";
    else if (/\b(cat|kitten|feline|fox)\b/.test(t)) subject = "cat";
    else if (/\b(dog|puppy|canine)\b/.test(t)) subject = "dog";
    else if (/\b(abstract|shape|geometric)\b/.test(t)) subject = "abstract";
    else if (/\b(duck|bird|avocado|fruit|helmet|armor|camera|boombox|radio|lantern|lamp|suzanne|monkey)\b/.test(t)) subject = "model";
    return { subject: subject };
  }

  function createPlaceholder() {
    var g = new THREE.Group();
    var box = new THREE.Mesh(
      new THREE.BoxGeometry(4, 4, 4),
      new THREE.MeshPhongMaterial({ color: 0x3a3a42, shininess: 10 })
    );
    g.add(box);
    return g;
  }

  function createModelView(container, modelObject3D) {
    var width = Math.max(container.clientWidth || 0, 320);
    var height = Math.max(container.clientHeight || 0, 240);
    var scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0f0f12);

    var camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 1000);
    camera.position.set(0, 2, 16);
    camera.lookAt(0, 0, 0);

    var mainLight = new THREE.DirectionalLight(0xffffff, 1.2);
    mainLight.position.set(10, 12, 10);
    scene.add(mainLight);
    var fillLight = new THREE.DirectionalLight(0xc0d0ff, 0.6);
    fillLight.position.set(-8, 6, -6);
    scene.add(fillLight);
    var backLight = new THREE.DirectionalLight(0xffffff, 0.4);
    backLight.position.set(0, 4, -10);
    scene.add(backLight);
    scene.add(new THREE.AmbientLight(0x606080, 0.7));

    var mesh = modelObject3D ? modelObject3D.clone(true) : createPlaceholder();
    scene.add(mesh);

    var renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    var raf;
    function animate() {
      raf = requestAnimationFrame(animate);
      mesh.rotation.y += 0.006;
      renderer.render(scene, camera);
    }
    animate();

    function resize() {
      var w = container.clientWidth;
      var h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    }

    function dispose() {
      cancelAnimationFrame(raf);
      renderer.dispose();
      if (container.contains(renderer.domElement)) container.removeChild(renderer.domElement);
    }

    window.addEventListener("resize", resize);
    return { dispose: function () { window.removeEventListener("resize", resize); dispose(); } };
  }

  window.Scenes3D = {
    parseComment: parseComment,
    createModelView: createModelView,
    createPlaceholder: createPlaceholder,
  };
})();
