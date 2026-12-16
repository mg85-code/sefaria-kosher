(function(){
"use strict";
var SITE_PAGES=["","texts","search","topics","people","collections","login","register","profile","settings","about","help","donate","developers","api","visualizations","calendars","daily","notifications","groups","saved","history","notes","interface","hebrew","english","versions","translations"];
var pathCache={};
function titleFromPath(path){
 var seg=decodeURIComponent((path||"").replace(/^\//,"").split("/")[0]||"");
 return seg.replace(/_/g," ").replace(/\.\d.*$/,"").replace(/:\d.*$/,"").trim();
}
function isBlockedPath(path){
 if(path in pathCache)return pathCache[path];
 var seg=decodeURIComponent((path||"").replace(/^\//,"").split("/")[0]||"");
 var out;
 if(seg==="sheets"||seg==="sheet")out=true;
 else if(SITE_PAGES.indexOf(seg.toLowerCase())>=0)out=false;
 else{
  var t=titleFromPath(path);
  out=t?!KOSHER.isApprovedTitle(t):false;
 }
 pathCache[path]=out;return out;
}
function blockedVersionInUrl(){
 try{
  var q=decodeURIComponent(location.search||"");
  return /jps|steinsaltz|sacks|gender-sensitive|etz hayim|mishkan/i.test(q);
 }catch(e){return false}
}
function notice(){
 if(document.getElementById("kosher-filter-notice"))return;
 var d=document.createElement("div");d.id="kosher-filter-notice";
 d.innerHTML="<div><div style='font-size:30px;margin-bottom:12px'>Not in kosher list</div>"
  +"<div style='font-family:Arial,sans-serif;font-size:15px;line-height:1.6;color:#756a57;max-width:420px'>This sefer or version is hidden by the Kosher Sefaria Filter.</div>"
  +"<div style='margin-top:24px;display:flex;gap:10px;justify-content:center;flex-wrap:wrap'>"
  +"<button id='kf-back' style='border:1px solid #d8cbb2;background:#fffdf7;border-radius:999px;padding:11px 20px;font-weight:700;cursor:pointer'>Go back</button>"
  +"<a href='https://sefaria-kosher.web.app' style='background:#17283d;color:#f5efe3;border-radius:999px;padding:11px 20px;font-weight:700;text-decoration:none;font-family:Arial,sans-serif;font-size:14px'>Open clean Seforim</a></div></div>";
 d.style.cssText="position:fixed;inset:0;z-index:2147483647;background:#f5efe3;color:#17283d;display:flex;align-items:center;justify-content:center;text-align:center;padding:30px;font:20px Georgia,serif";
 (document.body||document.documentElement).appendChild(d);
 var b=document.getElementById("kf-back");
 if(b)b.onclick=function(){history.back()};
}
var scanning=false;
function scan(){
 if(scanning)return;scanning=true;
 try{
  if(isBlockedPath(location.pathname)||blockedVersionInUrl()){notice();return}
  document.querySelectorAll("a[href]").forEach(function(a){
   try{
    var u=new URL(a.href,location.href);
    if(/(^|\.)sefaria\.org$/.test(u.hostname)&&isBlockedPath(u.pathname)){
     var card=a.closest("li,.card,.result,.searchResult,.textListItem,.tocItem,article")||a;
     if(card.style.display!=="none")card.style.display="none";
    }
   }catch(e){}
  });
  document.querySelectorAll("[role='menuitem'],[role='option'],option,.version,.translation").forEach(function(el){
   var t=el.textContent||"";
   if(/JPS|Steinsaltz|Sacks|Gender-Sensitive|Etz Hayim|Mishkan T/i.test(t)){
    if(el.style.display!=="none")el.style.display="none";
   }
  });
 }finally{scanning=false}
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",scan);else scan();
var pending=null;
new MutationObserver(function(){
 if(pending)return;
 pending=setTimeout(function(){pending=null;scan()},250);
}).observe(document.documentElement,{childList:true,subtree:true});
})();
