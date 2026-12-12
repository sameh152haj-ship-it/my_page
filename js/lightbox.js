(()=>{const d=document.getElementById("vid"),v=d.querySelector("video");
document.querySelectorAll("[data-video]").forEach(b=>b.addEventListener("click",()=>{v.src=b.dataset.video;d.showModal();v.play().catch(()=>{})}));
const close=()=>{v.pause();v.removeAttribute("src");v.load()};
d.addEventListener("close",close);d.addEventListener("click",e=>{if(e.target===d)d.close()})})();
