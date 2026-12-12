(()=>{if(!matchMedia("(hover:hover) and (pointer:fine)").matches||typeof gsap==="undefined")return;
const c=document.createElement("div");c.className="cursor";c.setAttribute("aria-hidden","true");c.innerHTML="<span></span>";document.body.append(c);document.body.classList.add("has-cursor");
const x=gsap.quickTo(c,"x",{duration:.35,ease:"power3.out"}),y=gsap.quickTo(c,"y",{duration:.35,ease:"power3.out"}),l=c.firstChild;
addEventListener("pointermove",e=>{x(e.clientX);y(e.clientY);c.classList.add("on")},{passive:true});
document.addEventListener("pointerleave",()=>c.classList.remove("on"));
document.querySelectorAll("a,button,input,[data-cursor]").forEach(el=>{
el.addEventListener("pointerenter",()=>{l.textContent=el.dataset.cursor||"";c.classList.add(el.dataset.cursor?"label":"hover")});
el.addEventListener("pointerleave",()=>c.classList.remove("hover","label"))})})();
