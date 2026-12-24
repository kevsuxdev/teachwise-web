const STORAGE_KEY = "sidebar";
const COLLAPSED = "collapsed";

export const RESTORE_SIDEBAR_SCRIPT = `try{if(localStorage.getItem("${STORAGE_KEY}")==="${COLLAPSED}")document.documentElement.dataset.sidebar="${COLLAPSED}"}catch{}`;

export function isSidebarCollapsed(): boolean {
  return document.documentElement.dataset.sidebar === COLLAPSED;
}

export function toggleSidebar(): void {
  const state = isSidebarCollapsed() ? "expanded" : COLLAPSED;
  document.documentElement.dataset.sidebar = state;

  try {
    localStorage.setItem(STORAGE_KEY, state);
  } catch {
    return;
  }
}
