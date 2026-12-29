// Shared app navigation and status labels.
const tabs=[["/home","Home"],["/medicines","Medicines"],["/history","History"],["/summary","Summary"]];

export function layout(content,current) {
  const links=tabs.map(([p,n])=>'<a class="'+(p===current?"active":"")+'" href="#'+p+'">'+n+"</a>").join("");
  return'<div class="shell"><aside><b>＋ Caregiver</b><small>Medicine reminder</small><nav>'+links+'</nav><small>Private on this device</small></aside><main><header>Caregiver medicine schedule</header><div class="content">'+content+'</div><footer>For medicine questions or schedule changes, ask a doctor or pharmacist.</footer></main><nav class="mobile">'+links+"</nav></div>"
}

export const badge=s=>'<span class="badge '+s+'">'+(s==="taken"?"✓ Taken":s==="missed"?"! Missed":"• Upcoming")+"</span>"
