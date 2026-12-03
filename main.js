(function(){
var b=document.querySelector(".burger"),m=document.querySelector(".menu");
if(b&&m){b.addEventListener("click",function(){var o=m.classList.toggle("open");b.setAttribute("aria-expanded",o?"true":"false");b.textContent=o?"✕":"☰";});}
var t=document.querySelectorAll(".ddt");
for(var i=0;i<t.length;i++){t[i].addEventListener("click",function(e){var li=this.parentNode;var o=li.classList.toggle("open");this.setAttribute("aria-expanded",o?"true":"false");e.stopPropagation();});}
document.addEventListener("keydown",function(e){if(e.key==="Escape"){var l=document.querySelectorAll(".menu .open");for(var i=0;i<l.length;i++){l[i].classList.remove("open");}}});
})();
