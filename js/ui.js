/* Tema, tab layanan, tabel harga, galeri, dan link WhatsApp. */
(() => {
  const root = document.documentElement;

  // --- Mode gelap/terang ---
  const store = {
    get: () => {
      try {
        return localStorage.getItem("theme");
      } catch (e) {
        return null;
      }
    },
    set: (v) => {
      try {
        localStorage.setItem("theme", v);
      } catch (e) {}
    },
  };
  root.dataset.theme =
    store.get() ||
    (matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark");
  $("theme").onclick = () => {
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    store.set(root.dataset.theme);
  };

  // --- Kartu layanan ---
  const card = (s) => `
    <div class="card${s.star ? " star" : ""}">
      ${s.star ? '<span class="tag">Unggulan</span>' : s.tag ? `<span class="tag">${s.tag}</span>` : ""}
      <h3>${s.name}</h3><p>${s.desc}</p>
    </div>`;
  $("tab-mech").innerHTML = SERVICES.mechanical.map(card).join("");
  $("tab-iot").innerHTML = SERVICES.iot.map(card).join("");

  document.querySelectorAll(".tab").forEach((tab) => {
    tab.onclick = () => {
      document
        .querySelectorAll(".tab")
        .forEach((t) => t.setAttribute("aria-selected", t === tab));
      $("tab-mech").hidden = tab.dataset.tab !== "mech";
      $("tab-iot").hidden = tab.dataset.tab !== "iot";
    };
  });

  // --- Tabel harga (urut dari termurah) ---
  const rows = [...SERVICES.mechanical]
    .sort((a, b) => a.min - b.min)
    .map(
      (s) =>
        `<tr><td>${s.name}</td><td>Mechanical</td><td>${formatRp(s.min)} - ${formatRp(s.max).replace("Rp ", "")}</td></tr>`,
    );
  rows.push(
    "<tr><td>Produk IoT / custom</td><td>IoT</td><td>Hubungi WhatsApp</td></tr>",
  );
  $("price-body").innerHTML = rows.join("");

  // --- Galeri ---
  const slots = Math.max(GALLERY_MIN_SLOTS, GALLERY.length);
  $("gallery").innerHTML = Array.from({ length: slots }, (_, i) => {
    const g = GALLERY[i];
    return `<div class="ph-img">${g ? `<img src="${g.src}" alt="${g.alt || ""}" loading="lazy">` : "Foto " + (i + 1)}</div>`;
  }).join("");

  // --- Semua link WhatsApp dari atribut data-wa ---
  document.querySelectorAll("[data-wa]").forEach((a) => {
    a.href = waLink(a.dataset.wa || SITE.defaultMessage);
  });
})();
