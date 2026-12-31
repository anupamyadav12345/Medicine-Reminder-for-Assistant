// Keeps navigation in the URL hash so screens change without full reloads.
export const route=()=> {
  // The part after # names the screen; anything after ? contains extra values like an ID.
  const[h,q=""]=location.hash.slice(1).split("?");
  return {
    path:h||"/home",
    params:new URLSearchParams(q)
  }
  
};

// Run a function when a link changes the URL hash.
export const listen=fn=>addEventListener("hashchange",fn);

// Ask the app to redraw the current screen without changing its URL.
export const refresh=()=>dispatchEvent(new HashChangeEvent("hashchange"));
