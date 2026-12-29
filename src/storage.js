// The only module that reads and writes browser localStorage.
const KEY="caregiver-reminder:v1";

const empty=()=>( {
  version:1,medicines:[],doses:[]
});

export function read() {
  try {
    const d=JSON.parse(localStorage.getItem(KEY)||"null");
    return d?.version===1?d:empty()
  }
  catch {
    return empty()
  }
  
}

export function write(d) {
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
