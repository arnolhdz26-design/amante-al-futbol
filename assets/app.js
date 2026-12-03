document.getElementById("year").textContent=new Date().getFullYear();
const toggle=document.querySelector(".menu-toggle"),nav=document.querySelector(".main-nav");
toggle?.addEventListener("click",()=>{const open=nav.classList.toggle("open");toggle.setAttribute("aria-expanded",String(open));});
nav?.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>nav.classList.remove("open")));
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
async function loadPublished(){
 const cfg=window.AAF_CONFIG||{};
 if(!cfg.supabaseUrl||!cfg.supabaseAnonKey||!window.supabase)return;
 try{const client=window.supabase.createClient(cfg.supabaseUrl,cfg.supabaseAnonKey);
 const {data,error}=await client.from("articles").select("*").eq("status","published").order("created_at",{ascending:false}).limit(12);
 if(error||!data?.length)return;
 document.getElementById("news-grid").innerHTML=data.map(a=>`<a class="news-card" href="noticia.html?id=${encodeURIComponent(a.id)}">${a.image_url?`<img class="news-image" src="${esc(a.image_url)}" alt="">`:`<div class="news-art art-blue">⚽</div>`}<div class="news-body"><small>${esc(a.category)} · ${esc(a.author||"Redacción deportiva")}</small><h3>${esc(a.title)}</h3><p>${esc((a.body||"").slice(0,130))}…</p></div></a>`).join("");
 }catch(e){console.warn("No se pudieron cargar las noticias",e);}
}
loadPublished();