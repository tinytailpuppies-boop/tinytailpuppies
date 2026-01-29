(function(){
  const year = document.getElementById("year");
  if(year) year.textContent = new Date().getFullYear();

  const btn = document.getElementById("menuBtn");
  const panel = document.getElementById("menuPanel");
  if(btn && panel){
    btn.addEventListener("click", ()=> panel.classList.toggle("open"));
  }

  document.querySelectorAll(".acc").forEach(acc=>{
    const b = acc.querySelector("button");
    if(!b) return;
    b.addEventListener("click", ()=> acc.classList.toggle("open"));
  });

  const lb = document.getElementById("lightbox");
  const lbImg = document.getElementById("lightboxImg");
  const lbClose = document.getElementById("lightboxClose");
  if(lb && lbImg){
    document.querySelectorAll("[data-lightbox]").forEach(el=>{
      el.addEventListener("click", (e)=>{
        e.preventDefault();
        lbImg.src = el.getAttribute("href");
        lb.classList.add("open");
      });
    });
    const close = ()=> lb.classList.remove("open");
    if(lbClose) lbClose.addEventListener("click", close);
    lb.addEventListener("click", (e)=>{ if(e.target === lb) close(); });
    document.addEventListener("keydown", (e)=>{ if(e.key === "Escape") close(); });
  }
})();