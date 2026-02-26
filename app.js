/**
 * Interpret: get 3D model from description, show it in three viewports (different angles).
 */
(function () {
  var btnClear = document.getElementById("btnClear");
  var btnInterpret = document.getElementById("btnInterpret");
  var drawingDetails = document.getElementById("drawingDetails");
  var scenesSection = document.getElementById("scenesSection");
  var scenesCaption = document.getElementById("scenesCaption");
  var scene1Container = document.getElementById("scene1Container");
  var scene2Container = document.getElementById("scene2Container");
  var scene3Container = document.getElementById("scene3Container");

  var scene1Instance = null;
  var scene2Instance = null;
  var scene3Instance = null;

  function destroyScenes() {
    if (scene1Instance) { scene1Instance.dispose(); scene1Instance = null; }
    if (scene2Instance) { scene2Instance.dispose(); scene2Instance = null; }
    if (scene3Instance) { scene3Instance.dispose(); scene3Instance = null; }
    scene1Container.innerHTML = "";
    scene2Container.innerHTML = "";
    scene3Container.innerHTML = "";
  }

  function runInterpret() {
    if (!window.DrawingCanvas || !window.Scenes3D || !window.Models3D) {
      console.error("DrawingCanvas, Scenes3D or Models3D not loaded.");
      return;
    }

    var description = (drawingDetails && drawingDetails.value) ? String(drawingDetails.value).trim() : "";
    if (scenesCaption) {
      scenesCaption.textContent = description ? "Based on: \u201C" + description + "\u201D — Loading models…" : "Describe your drawing to see 3D models.";
    }

    destroyScenes();
    scenesSection.setAttribute("aria-hidden", "false");

    var hints = typeof window.Scenes3D.parseComment === "function" ? window.Scenes3D.parseComment(description) : {};
    var subject = hints.subject || "default";

    var callbackFired = false;
    function createAllThree(variants) {
      if (callbackFired) return;
      callbackFired = true;
      if (safetyId) {
        clearTimeout(safetyId);
        safetyId = null;
      }
      requestAnimationFrame(function () {
        if (scenesCaption && description) {
          scenesCaption.textContent = "Based on: \u201C" + description + "\u201D";
        }
        var arr = Array.isArray(variants) && variants.length >= 3 ? variants : [variants, variants, variants];
        var placeholder = null;
        if (window.Models3D && window.Models3D.createPlaceholder) {
          placeholder = window.Models3D.createPlaceholder();
        }
        if (!arr[0]) {
          arr = placeholder ? [placeholder.clone(true), placeholder.clone(true), placeholder.clone(true)] : [null, null, null];
        }
        function safeView(container, model) {
          var obj = model || (placeholder ? placeholder.clone(true) : null);
          try {
            return window.Scenes3D.createModelView(container, obj);
          } catch (e) {
            console.error("Scene error:", e);
            return null;
          }
        }
        scene1Instance = safeView(scene1Container, arr[0]);
        scene2Instance = safeView(scene2Container, arr[1]);
        scene3Instance = safeView(scene3Container, arr[2]);
        scenesSection.scrollIntoView({ behavior: "smooth", block: "nearest" });
      });
    }

    var safetyId = setTimeout(function () {
      if (!callbackFired) {
        callbackFired = true;
        if (window.Models3D && window.Models3D.createPlaceholder) {
          var p = window.Models3D.createPlaceholder();
          createAllThree([p.clone(true), p.clone(true), p.clone(true)]);
        } else {
          createAllThree(null);
        }
      }
    }, 8000);

    if (typeof window.Models3D.getModelVariantsForSubject === "function") {
      window.Models3D.getModelVariantsForSubject(subject, description, createAllThree);
    } else {
      createAllThree(null);
    }
  }

  function onClear() {
    if (window.DrawingCanvas) window.DrawingCanvas.clear();
    if (drawingDetails) drawingDetails.value = "";
    destroyScenes();
    scenesSection.setAttribute("aria-hidden", "true");
  }

  if (btnClear) btnClear.addEventListener("click", onClear);
  if (btnInterpret) btnInterpret.addEventListener("click", runInterpret);
})();
