const names=new Set(['utm_source','utm_medium','utm_campaign','utm_term','utm_content','utm_id']);
export function approvedCampaignParams(search) {
  const approved=new URLSearchParams();
  new URLSearchParams(search).forEach((value,key)=>{if(names.has(key)&&!approved.has(key))approved.append(key,value);});
  return approved;
}
