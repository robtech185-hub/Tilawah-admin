(function(){
  function fix(){
    var tb=document.getElementById("tb"),top=document.querySelector(".top");
    if(!tb||!top){document.body.classList.remove("open");return}
    if(!document.getElementById("menu")){
      var b=document.createElement("button");b.id="menu";b.textContent="☰";b.setAttribute("aria-label","القائمة");
      b.onclick=function(e){e.stopPropagation();document.body.classList.toggle("open")};top.prepend(b);
    }
    var sel=document.getElementById("tl-sel");
    if(sel&&sel.parentNode!==tb)tb.appendChild(sel);
  }
  document.addEventListener("click",function(e){
    if(e.target.closest("#tb button")||!e.target.closest("#tb"))document.body.classList.remove("open");
  });
  new MutationObserver(fix).observe(document.body,{childList:true,subtree:true});fix();
})();
