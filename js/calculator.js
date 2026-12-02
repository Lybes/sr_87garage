/* Kalkulator estimasi biaya. Data diambil dari SERVICES di config.js. */
(() => {
  const options = $("opts");
  const services = SERVICES.mechanical;

  options.innerHTML = services
    .map(
      (s, i) =>
        `<label><input type="checkbox" data-i="${i}"> ${s.name}</label>`,
    )
    .join("");

  function update() {
    const picked = [...options.querySelectorAll("input:checked")].map(
      (c) => services[c.dataset.i],
    );
    const min = picked.reduce((sum, s) => sum + s.min, 0);
    const max = picked.reduce((sum, s) => sum + s.max, 0);
    const range = `${formatRp(min)} - ${formatRp(max)}`;

    $("total").textContent = picked.length ? range : formatRp(0);
    $("sendwa").href = waLink(
      picked.length
        ? `Halo SR87 Garage, saya mau tanya layanan: ${picked.map((s) => s.name).join(", ")}. Estimasi di website ${range}. Bisa dibantu?`
        : SITE.defaultMessage,
    );
  }

  options.onchange = update;
  update();
})();
