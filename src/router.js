// Keeps navigation in the URL hash so screens change without full reloads.
export const route=()=> {
  const[h,q=""]=location.hash.slice(1).split("?");
  return {
    path:h||"/home",
    params:new URLSearchParams(q)
  }
  
};

export const listen=fn=>addEventListener("hashchange",fn);

export const refresh=()=>dispatchEvent(new HashChangeEvent("hashchange"));
