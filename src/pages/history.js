// Shows recent schedule occurrences and their statuses.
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
  const start=new Date(d-d.getTimezoneOffset()*60000).toISOString().slice(0,10);
  return'<div class="heading"><h1>Dose history</h1><a class="button" href="#/summary">Weekly summary</a></div><section class="panel">'+between(start,end).reverse().map(x=>'<div class="row"><div><b>'+esc(x.date)+' Â· '+time(x.time)+'</b><small>'+esc(x.medicineName)+' Â· '+esc(x.food)+'</small></div>'+badge(status(x))+'</div>').join("")+'</section><p class="muted">Missed is calculated 60 minutes after schedule time. This is a prototype logging rule.</p>'
}
