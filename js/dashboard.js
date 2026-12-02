/* Demo dashboard telemetri (data simulasi, meniru aplikasi Flutter). */
(() => {
  const MAX = { rpm: 16000, speed: 160, temp: 120, batteryRange: 6 };
  const HISTORY = 60;
  const state = { rpm: 1000, target: 1000, temp: 70, speed: 0 };
  const history = Array(HISTORY).fill(0);
  const rec = { on: false, secs: 0, samples: 0 };
  const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

  // Hitung satu pembacaan simulasi baru
  function nextReading() {
    if (Math.abs(state.rpm - state.target) < 150)
      state.target = 1000 + Math.random() * 15000;
    state.rpm += (state.target - state.rpm) * 0.25;
    state.temp = clamp(state.temp + (state.rpm > 11000 ? 0.6 : -0.3), 65, 112);
    state.speed += (((state.rpm - 1000) / 15000) * 140 - state.speed) * 0.15;

    const tps = clamp((state.rpm - 1000) / 150, 0, 100);
    return {
      rpm: state.rpm,
      speed: state.speed,
      tps,
      afr: 13.2 - (tps / 100) * 1.6 + Math.random() * 0.2,
      temp: state.temp,
      battery: 13.6 + Math.random() * 0.6 - 0.3,
      iat: 32 + state.temp / 10,
      ignition: 10 + state.rpm / 1100,
    };
  }

  // --- Tampilan ---
  const setArc = (id, value, max) =>
    $(id).setAttribute("stroke-dasharray", `${(value / max) * 75} 100`);
  function setBar(key, value, text, max) {
    $("v-" + key).textContent = text;
    $("b-" + key).style.width = Math.min(100, (value / max) * 100) + "%";
  }

  function drawChart() {
    const c = $("chart"),
      ctx = c.getContext("2d");
    ctx.clearRect(0, 0, c.width, c.height);
    ctx.strokeStyle = "#22c7ff";
    ctx.lineWidth = 2;
    ctx.beginPath();
    history.forEach((v, i) => {
      const x = (i / (HISTORY - 1)) * c.width,
        y = c.height - (v / MAX.rpm) * c.height;
      i ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
    });
    ctx.stroke();
  }

  function render(r) {
    $("v-rpm").textContent = Math.round(r.rpm);
    setArc("arc-rpm", r.rpm, MAX.rpm);
    $("v-spd").textContent = Math.round(r.speed);
    setArc("arc-spd", r.speed, MAX.speed);
    setBar("tps", r.tps, r.tps.toFixed(0), 100);
    setBar("afr", r.afr, r.afr.toFixed(1), 16);
    setBar("temp", r.temp, r.temp.toFixed(0), MAX.temp);
    setBar("bat", r.battery - 10, r.battery.toFixed(1), MAX.batteryRange);
    $("v-iat").textContent = r.iat.toFixed(0);
    $("v-ign").textContent = r.ignition.toFixed(1);
    $("g-temp").classList.toggle("warn", r.temp > 100);
    history.push(r.rpm);
    history.shift();
    drawChart();
  }

  // --- Perekaman (simulasi) ---
  const pad = (n) => String(n).padStart(2, "0");
  function tickRecording() {
    if (!rec.on) return;
    rec.secs++;
    rec.samples++;
    $("rec").innerHTML =
      `&#9632; ${pad((rec.secs / 60) | 0)}:${pad(rec.secs % 60)}`;
    $("recinfo").textContent = rec.samples + " sampel";
  }

  $("rec").onclick = () => {
    rec.on = !rec.on;
    $("rec").classList.toggle("on", rec.on);
    if (rec.on) {
      rec.secs = rec.samples = 0;
      $("recinfo").textContent = "0 sampel";
    } else {
      $("rec").innerHTML = "&#9679; Rekam";
      $("recinfo").textContent =
        `Cloud: tersinkron (${rec.samples} sampel, simulasi)`;
    }
  };

  const tick = () => render(nextReading());
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) tick();
  else {
    setInterval(tick, 500);
    setInterval(tickRecording, 1000); // timer rekam tepat 1 detik
  }
})();
