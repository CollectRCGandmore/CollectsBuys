const DEFAULTS = [
 {id:"bulk",name:"Common / Uncommon",price:0.02},
 {id:"rare",name:"Rare / Holo",price:0.05},
 {id:"reverse",name:"Reverse Holo",price:0.10},
 {id:"ex",name:"EX",price:0.15},
 {id:"gx",name:"GX",price:0.20},
 {id:"v",name:"V / VMAX / VSTAR",price:0.25}
];
function json(data,status=200){return new Response(JSON.stringify(data),{status,headers:{"Content-Type":"application/json","Cache-Control":"no-store"}})}
function authorized(request,env){return !!env.ADMIN_TOKEN && request.headers.get("Authorization")==="Bearer "+env.ADMIN_TOKEN}
async function getPrices(env){
 const {results}=await env.DB.prepare("SELECT id,name,price FROM prices ORDER BY rowid").all();
 return results?.length?results:DEFAULTS;
}
