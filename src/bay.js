import SunCalc from "suncalc";
const sfTime = new Intl.DateTimeFormat("en-US", {
  timeZone: "America/Los_Angeles",
  hour: "numeric",
  minute: "2-digit",
});
export function mountBay(root) {
  if (!window.CanvasRenderingContext2D) return;
  const scene = root.querySelector("#scene"),
    motion = root.querySelector("#motion");
  const g = scene.getContext("2d"),
    m = motion.getContext("2d");
  const fogButton = root.querySelector("#fog"),
    timeButton = root.querySelector("#time"),
    pauseButton = root.querySelector("#pause");
  let w,
    h,
    sea,
    scale,
    seed,
    night,
    day,
    drag = false,
    hasFog = false,
    clock = 0;
  let paused = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let sunX = 0.715,
    sunY = 0.427;
  const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
  function random() {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  }
  function mix(a, b, t) {
    return a.map((v, i) => Math.round(v + (b[i] - v) * t));
  }
  function tint(dusk, dark, morning = dusk) {
    return "rgb(" + mix(mix(dusk, dark, night), morning, day) + ")";
  }
  function circle(x, y, r, color) {
    g.fillStyle = color;
    g.beginPath();
    g.arc(x, y, r, 0, Math.PI * 2);
    g.fill();
  }
  function line(x, y, a, b, width, color) {
    g.strokeStyle = color;
    g.lineWidth = width;
    g.beginPath();
    g.moveTo(x, y);
    g.lineTo(a, b);
    g.stroke();
  }
  function shape(points, color) {
    g.fillStyle = color;
    g.beginPath();
    for (const [x, y] of points) g.lineTo(x, y);
    g.closePath();
    g.fill();
  }
  function sky() {
    const grad = g.createLinearGradient(0, 0, 0, sea);
    grad.addColorStop(0, tint([246, 185, 177], [12, 20, 51], [143, 201, 237]));
    grad.addColorStop(
      0.38,
      tint([255, 205, 169], [35, 44, 88], [191, 227, 247]),
    );
    grad.addColorStop(
      0.78,
      tint([255, 163, 117], [96, 78, 143], [255, 236, 206]),
    );
    grad.addColorStop(
      1,
      tint([255, 219, 151], [242, 137, 115], [253, 218, 182]),
    );
    g.fillStyle = grad;
    g.fillRect(0, 0, w, sea + 1);
    for (let i = 0; i < 200; i++)
      circle(
        random() * w,
        random() * sea,
        random() * 1.4,
        "rgba(255,245,210," + night * random() + ")",
      );
    const x = sunX * w,
      y = sunY * h,
      r = Math.min(w * 0.073, h * 0.067);
    g.shadowColor = "#ffe9ad";
    g.shadowBlur = 48;
    circle(x, y, r, "rgba(255,243,189," + (1 - night) + ")");
    g.shadowBlur = 0;
    if (night > 0.2) {
      circle(
        w * 0.84,
        h * (w < 450 ? 0.39 : 0.318),
        r * 0.47,
        "rgba(255,248,214," + night + ")",
      );
    }
    for (let i = 0; i < 18; i++) {
      const a = random() * w,
        b = h * (0.34 + random() * 0.25);
      g.fillStyle = "rgba(255,238,210,.16)";
      g.beginPath();
      g.ellipse(a, b, random() * w * 0.11, random() * 3.6, -0.036, 0, 7);
      g.fill();
    }
    for (let j = 0; j < 3; j++) {
      const points = [[0, sea]];
      for (let a = 0; a < w + 4; a += 3) {
        let t = a / w,
          peak = 0.5 + 0.5 * Math.cos(t * 6.8 + 0.6 * j);
        points.push([
          a,
          sea -
            h *
              (0.034 +
                0.106 * peak +
                0.018 * Math.sin(t * 24 + j) +
                0.007 * Math.cos(t * 44) +
                random() * 0.005 -
                j * 0.018),
        ]);
      }
      points.push([w, sea]);
      shape(
        points,
        [
          tint([200, 122, 132], [68, 62, 117]),
          tint([166, 96, 124], [49, 48, 93]),
          tint([126, 76, 112], [37, 39, 79]),
        ][j],
      );
    }
  }
  function city() {
    const deep = tint([57, 46, 78], [20, 24, 53], [57, 83, 112]);
    function block(x, b, height, color) {
      const top = sea - height;
      g.fillStyle = color;
      g.fillRect(x, top, b, height);
      g.fillStyle = "#ffcb9b34";
      g.fillRect(x + b * 0.71, top, b * 0.29, height);
      for (let j = top + 5; j < sea; j += 6)
        for (let i = x + 2; i < x + b - 2; i += 4) {
          let value = random();
          if (value < 0.17 + night * 0.32) {
            g.fillStyle = value < 0.12 ? "#ffd595" : "#ffebba88";
            g.fillRect(i, j, 1.6, 2.4);
          }
        }
    }
    for (let x = 0; x < w * 0.53;) {
      let b = (0.009 + random() * 0.016) * w;
      block(x, b, (0.04 + random() * 0.1) * scale * (1 - x / w), "#805476");
      x += b + 1;
    }
    const x = 0.307 * w,
      b = 0.042 * w,
      top = sea - 0.277 * scale;
    g.save();
    g.beginPath();
    g.moveTo(x, sea);
    g.quadraticCurveTo(x, top, x + b * 0.5, top);
    g.quadraticCurveTo(x + b, top, x + b, sea);
    g.clip();
    block(x, b, sea - top, deep);
    g.restore();
    for (let i = 0; i < 4; i++)
      line(
        x + 0.28 * b,
        top + 5 + i * 3,
        x + 0.72 * b,
        top + 5 + i * 3,
        1,
        "#ffc792",
      );
    const a = w * 0.205,
      t = sea - 0.24 * scale;
    shape(
      [
        [a - b * 0.49, sea],
        [a, t],
        [a + b * 0.49, sea],
      ],
      deep,
    );
    shape(
      [
        [a, t],
        [a + b * 0.49, sea],
        [a + b * 0.18, sea],
      ],
      "#a76678",
    );
    line(a, t, a, t - 8, 1, deep);
    circle(a, t - 8, 1.4, "#fff1b4");
    for (let side of [-1, 1])
      line(
        a + side * b * 0.16,
        t + 0.08 * scale,
        a + side * b * 0.16,
        t + 0.13 * scale,
        2.4,
        deep,
      );
    for (let x = 0; x < w * 0.48;) {
      let width = w * (0.012 + 0.019 * random());
      block(
        x,
        width,
        (0.042 + random() * 0.149) * scale * (1 - (x / w) * 1.18),
        deep,
      );
      x += width + 1;
    }
    for (let j = 0; j < 120; j++)
      circle(random() * w * 0.52, sea, random() * 10 + 4, deep);
  }
  function bridge() {
    const left = w * 0.56,
      right = w * 0.884,
      deck = sea - 0.077 * scale,
      top = sea - 0.307 * scale;
    const red = tint([180, 56, 42], [100, 46, 65], [199, 66, 39]),
      shade = tint([111, 43, 54], [54, 34, 65]),
      gold = "#ffd19a";
    const size = clamp(w / 1100, 0.57, 1.6);
    function cable(start, end, ya, yb, sag) {
      const height = (t) => ya + (yb - ya) * t + 4 * sag * t * (1 - t);
      for (let i = 0; i < 45; i++) {
        let t = i / 45,
          next = (i + 1) / 45,
          x = start + (end - start) * t;
        line(
          x,
          height(t),
          start + (end - start) * next,
          height(next),
          2 * size,
          red,
        );
        if (i % 2 === 0) line(x, height(t), x, deck, 0.82 * size, red);
      }
    }
    cable(w * 0.355, left, deck, top, 0.041 * scale);
    cable(left, right, top, top, 0.179 * scale);
    cable(right, 1.115 * w, top, deck, 0.045 * scale);
    line(w * 0.351, deck, w, deck, 7 * size, shade);
    line(w * 0.351, deck - 3 * size, w, deck - 3 * size, 2.5 * size, red);
    for (let x = w * 0.36; x < w; x += 12 * size)
      circle(x, deck - 5 * size, 1.1 * size, gold);
    for (const x of [left, right]) {
      const b = 11 * size;
      for (const s of [-1, 1]) {
        const xx = x + s * b;
        line(xx, top - 5 * size, xx, sea, 6 * size, shade);
        line(xx + size, top - 5 * size, xx + size, sea, 4 * size, red);
        circle(xx, top - 6 * size, 1.8 * size, gold);
      }
      for (let j = 0; j <= 4; j++) {
        let y = top + ((deck - top) * j) / 4;
        line(x - b, y, x + b, y, 6 * size, red);
        line(x - b, y + 3 * size, x + b, y + 3 * size, 1.8 * size, shade);
      }
      line(x - b * 1.65, sea - 3, x + b * 1.65, sea - 3, 10 * size, "#41324c");
    }
    shape(
      [
        [w * 0.916, sea],
        [w * 0.956, deck + 8],
        [w, deck - 11],
        [w, sea],
      ],
      "#47334e",
    );
  }
  function draw() {
    seed = 78;
    night = clamp((sunY - 0.48) / 0.24, 0, 1);
    day = clamp((0.425 - sunY) / 0.27, 0, 1);
    root.classList.toggle("night", night > 0.59);
    root.querySelector("#hint").textContent = hasFog
      ? "Brush the fog or tap the bay"
      : "Drag the sky or tap the water";
    timeButton.textContent = live
      ? night > 0.58 || day > 0.3
        ? "Sunset"
        : "Nightfall"
      : "Live time";
    scene.setAttribute(
      "aria-valuenow",
      Math.round(((0.72 - sunY) / 0.6) * 100),
    );
    sky();
    city();
    bridge();
    const water = g.createLinearGradient(0, sea, 0, h);
    water.addColorStop(0, tint([194, 114, 132], [58, 52, 106], [83, 153, 183]));
    water.addColorStop(1, "#20203b");
    g.fillStyle = water;
    g.fillRect(0, sea, w, h - sea);
    for (let i = 0; i < 2600; i++) {
      let x = random() * w,
        y = sea + random() * (h - sea);
      const sun = Math.abs(x - w * sunX) < random() * w * 0.085 && night < 0.84;
      g.fillStyle = sun
        ? "#ffdb9a99"
        : random() < 0.48
          ? "#fadbbd30"
          : "#21163538";
      g.fillRect(x, y, random() * w * 0.025 + 2, random() * 1.8);
    }
    for (let i = 0; i < 5; i++) {
      const x = w * 0.42 + i * scale * 0.021,
        y = h * 0.405 + Math.sin(i * 1.3) * scale * 0.012;
      g.lineWidth = 1.5;
      g.strokeStyle = "#513c58";
      g.beginPath();
      g.moveTo(x - 5, y - 3);
      g.quadraticCurveTo(x - 1, y - 3, x, y);
      g.quadraticCurveTo(x + 1, y - 4, x + 6, y - 4);
      g.stroke();
    }
    animateScene();
  }
  let live = true,
    frame,
    holes = [],
    waves = [],
    lastSplash = 0;
  const fogLayer = document.createElement("canvas"),
    mist = fogLayer.getContext("2d");
  function updateTime() {
    const now = new Date();
    root.querySelector("#clock").textContent = sfTime.format(now);
    if (!live) return;
    const { altitude, azimuth } = SunCalc.getPosition(now, 37.7749, -122.4194);
    const degrees = (altitude * 180) / Math.PI;
    sunY =
      degrees < 0
        ? 0.49 + Math.min(0.23, -degrees * 0.027)
        : 0.49 - Math.min(0.34, degrees * 0.017);
    sunX = 0.72 + Math.sin(azimuth) * 0.13;
    draw();
  }
  function traffic() {
    const deck = sea - 0.077 * scale;
    for (let i = 0; i < 17; i++) {
      const reverse = i % 2,
        phase = (i * 0.381 + clock * (0.033 + i * 0.0006)) % 1;
      const x = w * (0.365 + 0.59 * (reverse ? 1 - phase : phase));
      m.fillStyle = reverse ? "#ff9565" : "#fff3bc";
      m.fillRect(x, deck - (reverse ? 4 : 7), Math.max(2, w / 300), 2);
    }
    const plane = (clock * 0.009 + 0.53) % 1;
    m.fillStyle = "rgba(255,251,222,.66)";
    m.fillRect(w * plane, h * (0.39 - 0.24 * plane), 5, 2);
  }
  function water() {
    const ratio = scene.width / w;
    for (let j = 0; j < 42; j++) {
      const x = ((j * 0.731) % 1) * w,
        y = sea + h * (0.012 + ((j * 0.137) % 1) * 0.17);
      m.fillStyle =
        "rgba(255,225,181," + (0.11 + 0.09 * Math.sin(clock * 2 + j)) + ")";
      m.fillRect(x + 5 * Math.sin(clock + j), y, 6 + (j % 18), 1);
    }
    waves = waves.filter((p) => clock - p.t < 1.65);
    for (const p of waves) {
      const age = clock - p.t,
        radius = age * 78 + 4;
      m.save();
      m.beginPath();
      m.rect(0, sea, w, h - sea);
      m.clip();
      for (let i = 0; i < 3; i++) {
        const radiusNow = radius - i * 14;
        if (radiusNow <= 0) continue;
        m.beginPath();
        m.ellipse(p.x, p.y, radiusNow, radiusNow * 0.31, 0, 0, Math.PI * 2);
        m.globalAlpha = (1 - age / 1.65) * (0.8 - i * 0.18);
        m.strokeStyle = "#ffebc4";
        m.lineWidth = 1.4;
        m.stroke();
        const width = radiusNow * 2;
        const y = p.y + radiusNow * 0.31;
        m.drawImage(
          scene,
          (p.x - radiusNow) * ratio,
          (y - 4) * ratio,
          width * ratio,
          3 * ratio,
          p.x - radiusNow,
          y + 1,
          width,
          3,
        );
      }
      m.restore();
    }
  }
  function animateScene() {
    m.clearRect(0, 0, w, h);
    traffic();
    water();
    if (hasFog) {
      mist.clearRect(0, 0, w, h);
      for (let i = 0; i < 37; i++) {
        const x = ((i * 0.371 + clock * 0.009) % 1) * w * 1.5 - w * 0.25,
          y = sea - scale * (0.105 + 0.047 * Math.sin(i * 15 + clock * 0.1));
        mist.save();
        mist.translate(x, y);
        mist.scale(w * 0.22, scale * (0.05 + 0.045 * (1 + Math.sin(i))));
        let cloud = mist.createRadialGradient(0, 0, 0, 0, 0, 1);
        cloud.addColorStop(0, "rgba(232,229,235,.36)");
        cloud.addColorStop(1, "rgba(232,229,235,0)");
        mist.fillStyle = cloud;
        mist.fillRect(-1, -1, 2, 2);
        mist.restore();
      }

      holes = holes.filter((p) => clock - p.t < 2.2);
      mist.globalCompositeOperation = "destination-out";
      for (const p of holes) {
        const r = 80 * (1 - (clock - p.t) / 2.2);
        const gap = mist.createRadialGradient(p.x, p.y, 0, p.x, p.y, r);
        gap.addColorStop(0, "#000");
        gap.addColorStop(1, "#0000");
        mist.fillStyle = gap;
        mist.fillRect(p.x - r, p.y - r, r * 2, r * 2);
      }
      mist.globalCompositeOperation = "source-over";
      m.drawImage(fogLayer, 0, 0, w, h);
    }
    const x = (w + 170) * ((0.32 + clock * 0.015) % 1) - 85,
      y = sea + h * 0.052 + Math.sin(clock * 2) * 1.2;
    m.save();
    m.translate(x, y);
    const s = clamp(w / 1050, 0.6, 1.2);
    m.scale(s, s);
    m.fillStyle = "#fff0cf99";
    for (let j = 0; j < 10; j++)
      m.fillRect(
        -33 - j * 4 + Math.sin(clock * 3 + j) * 6,
        (j % 4) * 1.8,
        12 + j,
        1,
      );
    m.fillStyle = "#28263d";
    m.beginPath();
    m.moveTo(-34, -6);
    m.lineTo(39, -6);
    m.lineTo(30, 2);
    m.lineTo(-28, 2);
    m.fill();
    m.fillStyle = "#fff3d6";
    m.fillRect(-27, -14, 53, 8);
    m.fillRect(-14, -21, 31, 7);
    m.fillRect(3, -29, 1, 9);
    m.fillStyle = night > 0.5 ? "#f9ac49" : "#443750";
    for (let j = -24; j < 25; j += 6) m.fillRect(j, -12, 4, 4);
    m.fillRect(7, -19, 9, 4);
    m.fillStyle = "#e6613a";
    m.fillRect(-13, -25, 6, 5);
    m.restore();
  }
  function resize() {
    const ratio = Math.min(2, devicePixelRatio);
    w = scene.clientWidth;
    h = scene.clientHeight;
    for (const c of [scene, motion]) {
      c.width = w * ratio;
      c.height = h * ratio;
      c.getContext("2d").scale(ratio, ratio);
    }
    fogLayer.width = w;
    fogLayer.height = h;
    sea = Math.round(h * 0.722);
    scale = Math.min(h, w * 0.58 + 270);
    draw();
  }

  let beforeTouch;
  function interact(e) {
    const box = scene.getBoundingClientRect(),
      x = e.clientX - box.left,
      y = e.clientY - box.top;
    if (e.type === "pointerdown") {
      if (e.pointerType === "touch") beforeTouch = { live, sunX, sunY };
      scene.setPointerCapture(e.pointerId);
      drag =
        y >= sea ? "water" : hasFog && y > sea - scale * 0.24 ? "fog" : "sky";
    }
    if (drag === "sky") {
      live = false;
      sunX = clamp(x / w, 0.07, 0.93);
      sunY = clamp(y / h, 0.12, 0.72);
      draw();
      return;
    }
    if (
      y >= sea &&
      drag === "water" &&
      (e.type === "pointerdown" || clock - lastSplash > 0.09)
    ) {
      waves.push({ x, y, t: clock - (paused ? 0.5 : 0) });
      waves = waves.slice(-12);
      lastSplash = clock;
    } else if (hasFog && y < sea) {
      holes.push({ x, y, t: clock });
      holes = holes.slice(-40);
    }
    if (paused) animateScene();
  }
  scene.onpointerdown = scene.onpointermove = interact;
  // A vertical swipe belongs to page scrolling. Restore the pre-swipe sky.
  scene.onpointercancel = () => {
    if (beforeTouch && drag === "sky") {
      ({ live, sunX, sunY } = beforeTouch);
      draw();
    }
  };
  scene.onlostpointercapture = () => {
    beforeTouch = null;
    drag = false;
  };
  scene.onkeydown = (e) => {
    if (e.key.startsWith("Arrow")) {
      e.preventDefault();
      live = false;
      sunY = clamp(
        sunY + (["ArrowUp", "ArrowRight"].includes(e.key) ? -0.04 : 0.04),
        0.12,
        0.72,
      );
      draw();
    }
  };
  fogButton.onclick = () => {
    hasFog = !hasFog;
    holes = [];
    fogButton.setAttribute("aria-pressed", hasFog);
    fogButton.textContent = hasFog ? "Clear fog" : "Roll in fog";
    draw();
  };
  timeButton.onclick = () => {
    if (!live) {
      live = true;
      updateTime();
      return;
    }
    live = false;
    sunY = night > 0.58 || day > 0.3 ? 0.427 : 0.72;
    sunX = 0.715;
    draw();
  };
  let last = 0;
  function tick(t) {
    if (paused) return;
    if (t - last >= 32) {
      clock += Math.min(50, t - last) / 1000;
      last = t;
      animateScene();
    }
    frame = requestAnimationFrame(tick);
  }
  function setLabel() {
    pauseButton.textContent = paused ? "Play motion" : "Pause motion";
  }
  pauseButton.onclick = () => {
    paused = !paused;
    setLabel();
    cancelAnimationFrame(frame);
    if (!paused) frame = requestAnimationFrame(tick);
  };
  window.addEventListener("resize", resize);
  resize();
  updateTime();
  setLabel();
  const timer = setInterval(updateTime, 15000);
  if (!paused) frame = requestAnimationFrame(tick);
  return () => {
    clearInterval(timer);
    cancelAnimationFrame(frame);
    window.removeEventListener("resize", resize);
  };
}
