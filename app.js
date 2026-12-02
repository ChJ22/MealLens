"use strict";
const $=id=>document.getElementById(id);
let url;
function resetPhoto(){if(url)URL.revokeObjectURL(url);url=null;$("preview").removeAttribute("src");$("preview").hidden=true;}
for(const id of ["camera","gallery"]){$(id).addEventListener("change",e=>{const f=e.target.files[0];if(!f)return;if(f.type&&!f.type.startsWith("image/")){$("status").textContent="Bitte ein Bild auswählen.";return;}resetPhoto();url=URL.createObjectURL(f);$("preview").src=url;$("preview").hidden=false;$("status").textContent="Foto ausgewählt. Du kannst die Beschreibung ergänzen.";});}
$("preview").addEventListener("error",()=>{$("status").textContent="Bildformat konnte nicht angezeigt werden.";});
$("clear").addEventListener("click",()=>{resetPhoto();$("camera").value="";$("gallery").value="";$("description").value="";$("status").textContent="Eingabe zurückgesetzt.";});
document.querySelectorAll("[data-page]").forEach(b=>b.addEventListener("click",()=>{for(const id of ["capture","today","settings"])$(id).hidden=id!==b.dataset.page;document.querySelectorAll("[data-page]").forEach(x=>x.removeAttribute("aria-current"));b.setAttribute("aria-current","page");}));
if("serviceWorker" in navigator)navigator.serviceWorker.register("./service-worker.js").catch(console.warn);
