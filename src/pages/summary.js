// Builds and shares the weekly schedule summary.
import {
  between
}
from"../services/medicines.js";
import {
  status
}
from"../services/doses.js";
import {
  today,
  time,
  esc
}
from"../utils.js";
import {
  badge
}
from"../components/layout.js";

export function render() {
  const end=today(),
  d=new Date(end+"T12:00:00");
  d.setDate(d.getDate()-6);
  const start=new Date(d-d.getTimezoneOffset()*60000).toISOString().slice(0,10),
  items=between(start,end).map(x=>( {
    ...x,status:status(x)
  }));
  return'<div class="heading"><h1>Weekly summary</h1></div><section class="stats"><div>Taken<strong>'+items.filter(x=>x.status==="taken").length+'</strong></div><div>Missed<strong class="red">'+items.filter(x=>x.status==="missed").length+'</strong></div><div>Upcoming<strong>'+items.filter(x=>x.status==="upcoming").length+'</strong></div></section><section class="panel">'+items.map(x=>'<div class="row"><div>'+esc(x.date)+' Â· '+time(x.time)+' Â· '+esc(x.medicineName)+'</div>'+badge(x.status)+'</div>').join("")+'</section><section class="panel form"><label>Caregiver note<textarea id="note"></textarea></label><button id="share" class="button primary">Share summary</button><p id="msg"></p></section>'
}

export function bind(root) {
  root.querySelector("#share").onclick=async()=> {
    const text="Medicine schedule summary\n"+root.querySelector("#note").value+"\nSchedule log only; not medical advice.";
    try {
      if(navigator.share)await navigator.share( {
        title:"Medicine summary",text
      });
      else {
        await navigator.clipboard.writeText(text);
        root.querySelector("#msg").textContent="Copied to clipboard."
      }
      
    }
    catch {
      root.querySelector("#msg").textContent="Sharing cancelled or unavailable."
    }
    
  }
  
}
