/**
 * Drawing canvas: pen tool, stroke capture, image data for 3D scenes.
 */
(function () {
  const canvas = document.getElementById("drawCanvas");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  const overlay = document.querySelector(".canvas-overlay");
  const wrap = document.querySelector(".canvas-wrap");

  let isDrawing = false;
  let currentStroke = [];
  const strokes = [];

  const penColor = "#e8e6e3";
  const lineWidth = 3;
  const lineCap = "round";
  const lineJoin = "round";

  function scalePoint(clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    return {
      x: (clientX - rect.left) * scaleX,
      y: (clientY - rect.top) * scaleY,
    };
  }

  function startDrawing(e) {
    e.preventDefault();
    isDrawing = true;
    const p = scalePoint(e.clientX ?? e.touches?.[0].clientX, e.clientY ?? e.touches?.[0].clientY);
    currentStroke = [p];
    ctx.beginPath();
    ctx.moveTo(p.x, p.y);
    ctx.strokeStyle = penColor;
    ctx.lineWidth = lineWidth;
    ctx.lineCap = lineCap;
    ctx.lineJoin = lineJoin;
    if (overlay) overlay.style.opacity = "0";
    if (wrap) wrap.classList.add("has-drawing");
  }

  function move(e) {
    if (!isDrawing) return;
    e.preventDefault();
    const p = scalePoint(e.clientX ?? e.touches?.[0].clientX, e.clientY ?? e.touches?.[0].clientY);
    currentStroke.push(p);
    ctx.lineTo(p.x, p.y);
    ctx.stroke();
  }

  function endDrawing(e) {
    if (!isDrawing) return;
    e.preventDefault();
    isDrawing = false;
    if (currentStroke.length > 0) {
      strokes.push([...currentStroke]);
    }
    currentStroke = [];
  }

  canvas.addEventListener("mousedown", startDrawing);
  canvas.addEventListener("mousemove", move);
  canvas.addEventListener("mouseup", endDrawing);
  canvas.addEventListener("mouseleave", endDrawing);

  canvas.addEventListener("touchstart", startDrawing, { passive: false });
  canvas.addEventListener("touchmove", move, { passive: false });
  canvas.addEventListener("touchend", endDrawing, { passive: false });

  function clear() {
    ctx.fillStyle = "#18181c";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    strokes.length = 0;
    currentStroke = [];
    if (overlay) overlay.style.opacity = "";
    if (wrap) wrap.classList.remove("has-drawing");
  }

  // Initial background
  clear();

  function getStrokes() {
    return strokes.map((stroke) => stroke.map((p) => ({ x: p.x, y: p.y })));
  }

  function getCanvas() {
    return canvas;
  }

  function getImageData() {
    return ctx.getImageData(0, 0, canvas.width, canvas.height);
  }

  function hasDrawing() {
    return strokes.length > 0;
  }

  window.DrawingCanvas = {
    clear,
    getStrokes,
    getCanvas,
    getImageData,
    hasDrawing,
  };
})();
