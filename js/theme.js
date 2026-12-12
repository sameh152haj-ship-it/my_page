(()=>{const r=document.documentElement,b=document.getElementById("theme");let t;
try{t=localStorage.getItem("theme")}catch(e){}
t=t||(matchMedia("(prefers-color-scheme:dark)").matches?"dark":"light");
const set=v=>{r.dataset.theme=v;b.setAttribute("aria-pressed",v==="dark");document.querySelector('meta[name=theme-color]').content=v==="dark"?"#0B1020":"#E8ECF2";try{localStorage.setItem("theme",v)}catch(e){}};
set(t);b.addEventListener("click",()=>set(r.dataset.theme==="dark"?"light":"dark"))})();
