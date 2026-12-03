import {json,getPrices} from "../_shared.js";
export async function onRequestGet({env}){try{return json({prices:await getPrices(env)});}catch(e){return json({error:"Database niet ingesteld."},503);}}
