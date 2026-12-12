import "./styles.css";

const app = document.querySelector<HTMLDivElement>("#app");

if (!app) throw new Error("App root element was not found.");

app.innerHTML = `
  <div class="shell">
    <aside class="sidebar">
      <div class="brand"><div class="brand-mark">JL</div><div><strong>iDevice Lab</strong><small>JaysonTech45</small></div></div>
      <div class="nav-label">WORKSPACE</div>
      <button class="nav active" data-panel="overview">◈ <span>Overview</span></button>
      <button class="nav" data-panel="device">▣ <span>Device details</span></button>
      <button class="nav" data-panel="compatibility">⌁ <span>Compatibility</span></button>
      <button class="nav" data-panel="methods">⚙ <span>Jailbreak methods</span></button>
      <div class="sidebar-foot"><span class="dot"></span> Research mode <small>Desktop prototype v0.1.0</small></div>
    </aside>
    <main class="main">
      <header class="topbar"><div><span class="eyebrow">JAYSONTECH45 / DESKTOP</span><h1 id="page-title">Device overview</h1></div><div class="host-pill"><span class="dot"></span> Desktop shell</div></header>
      <section class="hero">
        <div><div class="eyebrow">WELCOME TO YOUR WORKSPACE</div><h2>Understand your device.<br><em>Research with confidence.</em></h2><p>Identify your iPhone, review documented compatibility, and follow trusted research sources.</p></div>
        <div class="hero-chip">iD<span>·</span>L</div>
      </section>
      <section class="grid">
        <article class="card status-card"><div class="card-head"><span>DEVICE CONNECTION</span><span class="tag neutral">NOT CONNECTED</span></div><div class="big-icon">▣</div><h3>No device detected</h3><p>USB detection is not implemented in this prototype yet.</p><button class="secondary" id="device-help">View connection requirements</button></article>
        <article class="card"><div class="card-head"><span>QUICK IDENTIFICATION</span><span class="tag">MANUAL</span></div><label for="model">iPhone model</label><input id="model" placeholder="e.g. iPhone 15 Pro Max" /><label for="ios">iOS version</label><input id="ios" placeholder="e.g. 27.2" /><label for="build">Build number <small>(optional)</small></label><input id="build" placeholder="e.g. build identifier" /><button class="primary" id="check">Review compatibility</button><div id="result" class="result">Enter your device details to begin. This prototype does not run jailbreaks.</div></article>
        <article class="card wide"><div class="card-head"><span>RESEARCH PRINCIPLES</span><span class="tag good">SOURCE-BACKED</span></div><div class="principles"><div><b>01</b><strong>Exact device</strong><p>Model and hardware family matter.</p></div><div><b>02</b><strong>Exact software</strong><p>iOS version and build can change support.</p></div><div><b>03</b><strong>Verified sources</strong><p>Unknown means unknown—not supported.</p></div></div></article>
      </section>
      <footer>© 2026 JaysonTech45 · iDevice Lab <span>Windows + macOS target</span></footer>
    </main>
    <dialog id="help"><div class="dialog-head"><h3>USB connection — planned feature</h3><button id="close-help" aria-label="Close">×</button></div><p>This first prototype does not read connected devices yet. The next development phase will add read-only device identification and pairing checks for supported host systems.</p><p>Never share your passcode, Apple ID, recovery key, serial number, or IMEI in screenshots or support messages.</p></dialog>
  </div>
`;

const title = document.querySelector("#page-title");
document.querySelectorAll<HTMLButtonElement>(".nav").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".nav").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    const panel = button.dataset.panel;
    const labels: Record<string, string> = {
      overview: "Device overview",
      device: "Device details",
      compatibility: "Compatibility research",
      methods: "Jailbreak methods",
    };
    if (title) title.textContent = labels[panel || "overview"] || "Device overview";
    const result = document.querySelector<HTMLDivElement>("#result");
    if (result && panel !== "overview") result.textContent = "This module is planned. The current build is an interface prototype; no jailbreak or device modification is performed.";
  });
});

document.querySelector<HTMLButtonElement>("#check")?.addEventListener("click", () => {
  const model = (document.querySelector<HTMLInputElement>("#model")?.value || "").trim();
  const ios = (document.querySelector<HTMLInputElement>("#ios")?.value || "").trim();
  const build = (document.querySelector<HTMLInputElement>("#build")?.value || "").trim();
  const result = document.querySelector<HTMLDivElement>("#result");
  if (!result) return;
  if (!model || !ios) {
    result.textContent = "Please enter both an iPhone model and an iOS version.";
    return;
  }
  result.textContent = `Details captured for ${model} · iOS ${ios}${build ? ` · Build ${build}` : ""}. Compatibility database integration is the next milestone; no support decision is made in this prototype.`;
});

const dialog = document.querySelector<HTMLDialogElement>("#help");
document.querySelector<HTMLButtonElement>("#device-help")?.addEventListener("click", () => dialog?.showModal());
document.querySelector<HTMLButtonElement>("#close-help")?.addEventListener("click", () => dialog?.close());
