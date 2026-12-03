import {json,getPrices} from "../_shared.js";
export async function onRequestPost({request,env}){
 try{
  const b=await request.json();
  if(!b.name||!b.email||!/^\S+@\S+\.\S+$/.test(b.email))return json({error:"Vul een geldige naam en e-mailadres in."},400);
  const prices=await getPrices(env);const q=b.quantities||{};let total=0;const clean={};
  for(const p of prices){const n=Number(q[p.id]||0);if(!Number.isInteger(n)||n<0||n>100000)return json({error:"Ongeldig aantal kaarten."},400);clean[p.id]=n;total+=n*Number(p.price);}
  if(!Object.values(clean).some(n=>n>0))return json({error:"Voeg minimaal één kaart toe."},400);
  await env.DB.prepare("INSERT INTO submissions (name,email,notes,quantities,estimated_total) VALUES (?,?,?,?,?)").bind(String(b.name).slice(0,100),String(b.email).slice(0,200),String(b.notes||"").slice(0,1500),JSON.stringify(clean),total).run();
  return json({ok:true});
 }catch(e){return json({error:"Aanvraag kon niet worden opgeslagen."},500);}
}
