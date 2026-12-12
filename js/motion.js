(()=>{if(typeof gsap==="undefined")return;gsap.registerPlugin(ScrollTrigger);
const mm=gsap.matchMedia();
mm.add("(prefers-reduced-motion:no-preference)",()=>{
const e="expo.out";
gsap.timeline({defaults:{ease:e},delay:.1})
.from(".hero h1 .mask > span",{yPercent:110,duration:1,stagger:.12})
.from(".hero-lede",{opacity:0,y:20,duration:.7},"-=.6")
.from(".hero-copy p, .hero .actions",{opacity:0,y:16,duration:.6,stagger:.1},"-=.5")
.from(".hero .compare",{clipPath:"inset(0 0 100% 0)",duration:1.1},"-=.9");
ScrollTrigger.batch(".card",{start:"top 88%",once:true,onEnter:b=>{
gsap.from(b,{opacity:0,y:36,duration:.8,ease:e,stagger:.12});
gsap.from(b.map(c=>c.querySelector(".media")),{clipPath:"inset(0 0 100% 0)",duration:1,ease:e,stagger:.12})}});
});})();
