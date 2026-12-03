const cfg=window.AAF_CONFIG||{},configured=!!(cfg.supabaseUrl&&cfg.supabaseAnonKey&&window.supabase);
const $=id=>document.getElementById(id),form=$("article-form"),message=$("form-message");
let client=null,user=null,imageFile=null;
if(configured){client=window.supabase.createClient(cfg.supabaseUrl,cfg.supabaseAnonKey);$("connection-status").textContent="SUPABASE CONFIGURADO";$("setup-alert").classList.add("configured");$("setup-alert").innerHTML="<b>Conexión configurada</b><span>El panel intentará validar tu sesión segura de Supabase.</span>";client.auth.getSession().then(({data})=>{user=data.session?.user||null;refreshAuth();loadItems();});}
function refreshAuth(){$("login-panel").style.display=configured&&!user?"grid":"none";$("editor-panel").style.display=configured&&!user?"none":"block";$("saved-panel")?.classList.remove("hidden");$("connection-status").textContent=configured?(user?"SESIÓN ACTIVA":"ESPERANDO ACCESO"):"DEMO LOCAL";}
function readDrafts(){try{return JSON.parse(localStorage.getItem("aaf_drafts")||"[]")}catch{return[]}}
function writeDrafts(a){localStorage.setItem("aaf_drafts",JSON.stringify(a));}
function clearForm(){form.reset();$("author").value="Redacción deportiva";imageFile=null;preview();}
function getData(){return {title:$("title").value.trim(),category:$("category").value,author:$("author").value.trim()||"Redacción deportiva",body:$("body").value.trim()};}
function preview(){const d=getData();$("preview-title").textContent=d.title||"Tu titular aparecerá aquí";$("preview-text").textContent=d.body.slice(0,240)||"Aquí verás las primeras líneas de tu noticia.";}
["title","body","category","author"].forEach(id=>$(id).addEventListener("input",preview));
$("image").addEventListener("change",e=>imageFile=e.target.files[0]||null);
$("preview-button").onclick=()=>{$("preview-box").classList.toggle("preview-open");preview();};
$("save-button").onclick=()=>{if(!getData().title||!getData().body){message.textContent="Escribe al menos un título y el texto para guardar.";return;}
 const drafts=readDrafts();drafts.unshift({...getData(),id:crypto.randomUUID?.()||String(Date.now()),saved_at:new Date().toISOString()});writeDrafts(drafts);message.textContent="Borrador guardado en este navegador. Todavía no está publicado.";loadItems();};
form.addEventListener("submit",async e=>{e.preventDefault();const d=getData();if(!d.title||!d.body)return;
 if(!configured){message.textContent="Modo demostración: para publicar para todos, configura Supabase. Puedes guardar el borrador en este teléfono.";return;}
 if(!user){message.textContent="Inicia sesión antes de publicar.";return;}
 try{let image_url=null;if(imageFile){const ext=(imageFile.name.split(".").pop()||"jpg").replace(/[^a-z0-9]/gi,"");const path=`${user.id}/${Date.now()}.${ext}`;const up=await client.storage.from("article-images").upload(path,imageFile,{upsert:false});if(up.error)throw up.error;image_url=client.storage.from("article-images").getPublicUrl(path).data.publicUrl;}
 const {error}=await client.from("articles").insert({...d,image_url,status:"published",user_id:user.id});if(error)throw error;message.textContent="¡Noticia publicada! Ya puede aparecer en la portada.";clearForm();loadItems();
 }catch(err){message.textContent="No se pudo publicar: "+(err.message||"revisa la configuración de Supabase");}});
$("login-form").addEventListener("submit",async e=>{e.preventDefault();if(!configured)return;const {data,error}=await client.auth.signInWithPassword({email:$("email").value,password:$("password").value});$("login-message").textContent=error?error.message:"Acceso correcto.";if(!error){user=data.user;refreshAuth();loadItems();}});
$("logout-button").onclick=async()=>{if(configured&&user){await client.auth.signOut();user=null;refreshAuth();}else message.textContent="Estás usando el modo de demostración.";};
async function loadItems(){const box=$("saved-list");let items=readDrafts().map(x=>({...x,local:true}));
 if(configured&&user){const {data}=await client.from("articles").select("*").eq("user_id",user.id).order("created_at",{ascending:false});if(data)items=data;}
 box.innerHTML=items.length?items.map(x=>`<div class="saved-item"><div><b>${escapeHtml(x.title)}</b><small>${escapeHtml(x.category)} · ${x.status==="published"?"Publicado":"Borrador local"}</small></div><span>${x.local?"EN ESTE TELÉFONO":x.status==="published"?"PUBLICADA":"BORRADOR"}</span>${x.local?`<button data-delete="${x.id}" class="tiny-button">Eliminar</button>`:""}</div>`).join(""):'<p class="muted">Todavía no hay noticias guardadas.</p>';
 box.querySelectorAll("[data-delete]").forEach(b=>b.onclick=()=>{writeDrafts(readDrafts().filter(x=>x.id!==b.dataset.delete));loadItems();});
}
function escapeHtml(s){return String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
refreshAuth();loadItems();preview();