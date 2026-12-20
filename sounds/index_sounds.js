(async function () {
  const DATA_URL = "data_sounds.json";

  const countEl = document.getElementById("sound-count");
  const listEl = document.getElementById("sound-list");
  const emptyEl = document.getElementById("empty-state");

  function catalogNumber(index) {
    return "0x" + (index + 1).toString(16).padStart(2, "0").toUpperCase();
  }

  // Encode each path segment so file names with spaces, #, ? etc. still work.
  function toUrl(path) {
    return String(path)
      .split("/")
      .map(function (segment) { return encodeURIComponent(segment); })
      .join("/");
  }

  function formatDuration(seconds) {
    if (typeof seconds !== "number" || !isFinite(seconds)) return "";
    if (seconds < 60) return seconds.toFixed(2) + " s";
    const m = Math.floor(seconds / 60);
    const s = Math.round(seconds % 60);
    return m + ":" + String(s).padStart(2, "0") + " min";
  }

  function buildCard(entry, index) {
    const li = document.createElement("li");
    li.className = "card";
    li.style.setProperty("--delay", index * 0.06 + "s");

    const link = document.createElement("a");
    link.className = "card__link";
    link.href = toUrl(entry.path);

    const tab = document.createElement("span");
    tab.className = "card__tab";
    tab.textContent = catalogNumber(index);
    tab.setAttribute("aria-hidden", "true");

    const body = document.createElement("span");
    body.className = "card__body";

    const title = document.createElement("span");
    title.className = "card__title";
    title.textContent = entry.title || entry.path;

    const meta = document.createElement("span");
    meta.className = "card__path";

    const path = document.createElement("span");
    path.textContent = entry.path;
    meta.appendChild(path);

    const duration = formatDuration(entry.duration);
    if (duration) {
      const dur = document.createElement("span");
      dur.className = "card__duration";
      dur.textContent = duration;
      meta.appendChild(dur);
    }

    body.appendChild(title);
    body.appendChild(meta);
    link.appendChild(tab);
    link.appendChild(body);
    li.appendChild(link);

    return li;
  }

  function render(data) {
    const entries = (Array.isArray(data.entries) ? data.entries : []).filter(function (entry) {
      return entry && typeof entry.path === "string" && entry.path !== "";
    });
    countEl.textContent = String(entries.length);

    if (entries.length === 0) {
      emptyEl.hidden = false;
      return;
    }

    const fragment = document.createDocumentFragment();
    entries.forEach(function (entry, index) {
      fragment.appendChild(buildCard(entry, index));
    });
    listEl.appendChild(fragment);
  }

  try {
    const response = await fetch(DATA_URL, { cache: "no-store" });
    if (!response.ok) {
      throw new Error("HTTP " + response.status);
    }
    const data = await response.json();
    render(data);
  } catch (err) {
    emptyEl.hidden = false;
    emptyEl.textContent = "Could not load data_sounds.json (" + err.message + ").";
    console.error("Error loading data_sounds.json:", err);
  }
})();
