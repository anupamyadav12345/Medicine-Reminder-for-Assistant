// Shared page layout and navigation for the caregiver screens.
const tabs = [
  { path: "/home", label: "Home", icon: "home" },
  { path: "/medicines", label: "Medicines", icon: "medicine" },
  { path: "/history", label: "History", icon: "history" },
  { path: "/summary", label: "Summary", icon: "summary" }
];

const icons = {
  home: '<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
  medicine: '<path d="m7 17 10-10a4.24 4.24 0 0 1 6 6L13 23a4.24 4.24 0 0 1-6-6Z"/><path d="m9 15 6 6"/>',
  history: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  summary: '<path d="M4 19V5m0 14h17"/><path d="m7 15 4-4 3 2 5-6"/>'
};

function navigationLink(tab, current) {
  // Build one navigation link and mark it when its screen is open.
  const isCurrent = tab.path === current;
  const currentPage = isCurrent ? ' aria-current="page"' : "";

  return `<a class="nav-link${isCurrent ? " active" : ""}" href="#${tab.path}"${currentPage}>
    <svg class="nav-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${icons[tab.icon]}</svg>
    <span>${tab.label}</span>
  </a>`;
}

export function layout(content, current) {
  // Reuse the same sidebar, phone navigation, and safety note on every screen.
  const links = tabs.map(tab => navigationLink(tab, current)).join("");

  return `<div class="shell">
    <aside>
      <div class="brand">
        <span class="brand-name">＋ Caregiver</span>
        <small>Medicine reminder</small>
      </div>
      <nav class="sidebar-nav" aria-label="Main navigation">${links}</nav>
      <small class="privacy">Private on this device</small>
    </aside>
    <main>
      <header>Caregiver medicine schedule</header>
      <div class="content">${content}</div>
      <footer>For medicine questions or schedule changes, ask a doctor or pharmacist.</footer>
    </main>
    <nav class="mobile" aria-label="Main navigation">${links}</nav>
  </div>`;
}

// Turn a saved dose status into a small label for the history screen.
export const badge = status => `<span class="badge ${status}">${status === "taken" ? "✓ Taken" : status === "missed" ? "! Missed" : "• Upcoming"}</span>`;
