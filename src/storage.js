// The only module that reads and writes browser localStorage.
const KEY="caregiver-reminder:v1";

// Return a fresh empty data shape when this browser has no saved data.
const empty=()=>( {
  version:1,medicines:[],doses:[]
});

export function read() {
  // Bad or older saved data should not stop the app from opening.
  try {
    const d=JSON.parse(localStorage.getItem(KEY)||"null");
    return d?.version===1?d:empty()
  }
  catch {
    return empty()
  }
  
}

export function write(d) {
  // Save the full app data as one JSON value in this browser.
  try {
    localStorage.setItem(KEY,JSON.stringify(d));
    return {
      ok:true
    }
    
  }
  catch {
    return {
      ok:false,
      message:"Could not save on this device."
    }
    
  }
  
}
