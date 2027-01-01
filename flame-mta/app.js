const io = new IntersectionObserver(function (es) {
  es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
}, { threshold: .1 });
document.querySelectorAll(".reveal").forEach(function (el) { io.observe(el); });
document.querySelectorAll("[data-confirm]").forEach(function (f) {
  f.addEventListener("submit", function (e) {
    if (!window.confirm(f.getAttribute("data-confirm"))) e.preventDefault();
  });
});
document.querySelectorAll("[data-copy]").forEach(function (copyBtn) {
copyBtn.addEventListener("click", function () {
  const t = copyBtn.getAttribute("data-copy") || "";
  if (navigator.clipboard) navigator.clipboard.writeText(t);
  copyBtn.textContent = "کپی شد";
  setTimeout(function () { copyBtn.textContent = "کپی آدرس سرور"; }, 1800);
});
});

(function(){
  var burger=document.getElementById("burger"),nav=document.getElementById("mainNav");
  if(burger&&nav){burger.addEventListener("click",function(){
    var open=nav.classList.toggle("open");
    burger.setAttribute("aria-expanded",open?"true":"false");
  });}
})();
