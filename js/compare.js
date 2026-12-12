document.querySelectorAll(".compare").forEach(c=>{const i=c.querySelector("input");
const u=()=>c.style.setProperty("--p",i.value);i.addEventListener("input",u);u()});
