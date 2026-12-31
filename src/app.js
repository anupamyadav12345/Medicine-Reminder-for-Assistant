import { route, listen, refresh } from "./router.js";
import { layout } from "./components/layout.js";
import { startReminderChecks } from "./services/reminders.js";
import * as home from "./pages/home.js";
import * as medicines from "./pages/medicines.js";
import * as form from "./pages/form.js";
import * as history from "./pages/history.js";
import * as summary from "./pages/summary.js";

const pages = {
  "/home": home,
  "/medicines": medicines,
  "/medicines/new": form,
  "/medicines/edit": form,
  "/history": history,
  "/summary": summary
};

// Read the current URL, choose its screen, and put that screen inside the shared layout.
function render() {
  const routeInfo = route();
  const currentPage = pages[routeInfo.path] || home;
  const appRoot = document.querySelector("#app");
  const activeNavigationPath = routeInfo.path.startsWith("/medicines/")
    ? "/medicines"
    : routeInfo.path;

  appRoot.innerHTML = layout(currentPage.render(routeInfo.params), activeNavigationPath);
  currentPage.bind?.(appRoot, routeInfo.params, refresh);
}

// Draw the first screen, then redraw it whenever the URL hash changes.
listen(render);
render();
// Keep checking for reminders while this page stays open.
startReminderChecks();
