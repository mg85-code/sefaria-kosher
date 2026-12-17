// ==UserScript==
// @name Kosher Sefaria Filter
// @version 7.0
// @description Hides non-approved seforim on Sefaria. Allowlist only.
// @match https://www.sefaria.org/*
// @match https://sefaria.org/*
// @run-at document-start
// ==/UserScript==


/* Kosher allowlist for Sefaria filtering. Shared by platform and filter.
   Rule: allowlist only. Anything not approved here is hidden/blocked.
   To add after Mendel approval: add exact title to APPROVED_TITLES, or a
   classic commentator prefix to APPROVED_PREFIXES, or a category rule below.
   Never add Reform/Conservative/Hadar/YCT/Open Orthodox/egalitarian,
   JPS (old or new), or Zohar/Kabbalah without Mendel yes.
   Mendel Dec 16, 2026: Steinsaltz, Koren, and Lord Jonathan Sacks are in. */
(function(global){
"use strict";
var BLOCKED=[/jps/i,/jewish publication society/i,/gender-sensitive/i,/reform/i,/conservative/i,/egalitarian/i,/mishkan t/i,/etz hayim/i,/open orthodox/i,/chovevei/i,/yct\b/i,/drisha/i,/hadar(?! zekenim)/i,/kabbalah/i,/sheets?\b/i,/everett fox/i,/contemporary torah/i,/modernized tanakh/i,/jewish english torah/i,/philosophical tanakh/i,/reggio/i];
var BLOCKED_CATS=["Kabbalah","Second Temple","Reference"];
var APPROVED_TITLES=new Set(["Tanya","Torah Ohr","Likkutei Torah","Derekh Mitzvotekha","Kuntres HaHitpa'alut","The Gate of Unity","Mesillat Yesharim","Orchot Tzadikim","Sha'arei Teshuvah","Cheshbon HaNefesh","Shemirat HaLashon","Pele Yoetz","Kitzur Shulchan Arukh","Ben Ish Hai","Arukh HaShulchan","Arukh HaShulchan HeAtid","Chayyei Adam","Chokhmat Adam","Halakhot Gedolot","Piskei Recanati","Siddur Ashkenaz","Siddur Sefard","Siddur Edot HaMizrach","Weekday Siddur Chabad","Pesach Haggadah","Pesach Haggadah Edot Hamizrah","Duties of the Heart","Kuzari","Eight Chapters","Sefat Emet","Degel Machaneh Ephraim","Mei HaShiloach","Kedushat Levi","Noam Elimelekh","Mishnah Berurah","Ahavat Chesed","Chafetz Chaim","Shev Shmateta","Ta'amei HaMinhagim","Mateh Efrayim","Keset HaSofer","Maaseh Rav","Akdamut Milin","Birkat Hamazon","Hallel","Kabbalat Shabbat","Kinnot for Tisha B'Av (Ashkenaz)","Perek Shirah","Tikkun HaKlali","Ma'avar Yabbok","Leshon Chakhamim","Ma'aneh Lashon Chabad","Seder Ma'amadot","Hadran","Hadran for Tanakh","Ketubah Text","Yizkor","Seder Tisha B'Av (Edot HaMizrach)","Ohr HaTzafun","Chovat HaTalmidim","Sichot Avodat Levi","Ma'amar Mezakeh HaRabim","Tur"]);
var APPROVED_PREFIXES=["Rashi on","Rashbam on","Ramban on","Sforno on","Or HaChaim on","Malbim on","Ba'al HaTurim on","Kli Yakar on","Alshekh on","Rav Hirsch on","Chizkuni on","Radak on","Abarbanel on","Da'at Zekenim on","Hadar Zekenim on","Meshech Chochmah","Haamek Davar","Bartenura on","Rambam on Mishnah","Tosafot Yom Tov on","Ikar Tosafot Yom Tov on","Yachin on","Boaz on","Rashi on Berakhot","Tosafot on","Ritva on","Rashba on","Ran on","Meiri on","Maharsha on","Maharam on","Pnei Yehoshua on","Magen Avraham on","Turei Zahav on","Siftei Kohen on","Be'er Hetev on","Mishnah Berurah on","Ateret Zekenim on","Beit Yosef on","Darkhei Moshe on","Bayit Chadash on","Perishah on","Derishah on","Onkelos","Targum Jonathan on","Pnei Moshe on","Korban HaEdah on","Mareh HaPanim on"];
var BASE_TITLES=/^(Genesis|Exodus|Leviticus|Numbers|Deuteronomy|Joshua|Judges|I Samuel|II Samuel|I Kings|II Kings|Isaiah|Jeremiah|Ezekiel|Hosea|Joel|Amos|Obadiah|Jonah|Micah|Nahum|Habakkuk|Zephaniah|Haggai|Zechariah|Malachi|Psalms|Proverbs|Job|Song of Songs|Ruth|Lamentations|Ecclesiastes|Esther|Daniel|Ezra|Nehemiah|I Chronicles|II Chronicles|Mishnah .+|Tosefta .+|Jerusalem Talmud .+|Berakhot|Shabbat|Eruvin|Pesachim|Yoma|Sukkah|Beitzah|Rosh Hashanah|Taanit|Megillah|Moed Katan|Chagigah|Yevamot|Ketubot|Nedarim|Nazir|Sotah|Gittin|Kiddushin|Bava Kamma|Bava Metzia|Bava Batra|Sanhedrin|Makkot|Shevuot|Avodah Zarah|Horayot|Zevachim|Menachot|Chullin|Bekhorot|Arakhin|Temurah|Keritot|Meilah|Tamid|Middot|Kinnim|Niddah|Mishneh Torah.*|Shulchan Arukh.*|Tur.*|Siddur (Ashkenaz|Sefard|Edot HaMizrach).*|Bereshit Rabbah.*|Shemot Rabbah.*|Vayikra Rabbah.*|Bamidbar Rabbah.*|Devarim Rabbah.*|Shir HaShirim Rabbah.*|Ruth Rabbah.*|Esther Rabbah.*|Kohelet Rabbah.*|Eikhah Rabbah.*|Mekhilta.*|Sifra.*|Sifrei.*)$/;
function blockedText(s){return BLOCKED.some(function(r){return r.test(s||"")});}
function isApprovedTitle(title,cats){
 if(!title||blockedText(title))return false;
 cats=cats||[];
 if(cats.some(function(c){return BLOCKED_CATS.indexOf(c)>=0}))return false;
 if(/\blinear\b/i.test(title)&&!/koren/i.test(title))return false;
 if(/steinsaltz|william davidson|koren|jonathan sacks|\bsacks\b/i.test(title))return true;
 if(/steinsaltz|jonathan sacks/i.test(cats.join(" ")))return true;
 if(APPROVED_TITLES.has(title))return true;
 if(cats.indexOf("Modern Commentary on Tanakh")>=0||cats.indexOf("Modern Commentary on Mishnah")>=0||cats.indexOf("Modern Commentary on Talmud")>=0)return false;
 if(cats[0]==="Jewish Thought"&&cats[1]==="Modern")return false;
 if(cats[0]==="Halakhah"&&cats[1]==="Modern")return false;
 if(cats[0]==="Musar"&&cats[1]==="Modern")return false;
 if(cats[0]==="Midrash"&&cats[1]==="Modern Texts")return false;
 if(APPROVED_PREFIXES.some(function(p){return title.indexOf(p)===0}))return true;
 if(!cats.length&&BASE_TITLES.test(title))return true;
 if(cats.length){
  var a=cats[0],b=cats[1]||"",c=cats[2]||"";
  if(a==="Tanakh"&&["Torah","Prophets","Writings"].indexOf(b)>=0)return true;
  if(a==="Tanakh"&&b==="Targum"&&(c==="Onkelos"||c==="Targum Jonathan"))return true;
  if(a==="Mishnah"&&/^Seder /.test(b))return true;
  if(a==="Mishnah"&&b==="Rishonim on Mishnah")return true;
  if(a==="Tosefta")return true;
  if(a==="Talmud"&&(/^Seder /.test(c)||c==="Minor Tractates"))return true;
  if(a==="Talmud"&&c==="Rishonim on Talmud")return true;
  if(a==="Midrash"&&(b==="Aggadah"||b==="Halakhah"))return true;
  if(a==="Halakhah"&&b==="Mishneh Torah"&&c!=="Commentary")return true;
  if(a==="Halakhah"&&(b==="Shulchan Arukh"||b==="Shulchan Arukh HaRav"||b==="Tur")&&c!=="Commentary")return true;
  if(a==="Halakhah"&&(b==="Rishonim"||b==="Sifrei Mitzvot"))return true;
  if(a==="Chasidut"&&["Early Works","Breslov","Izhbitz","Piaseczno Rebbe","R' Tzadok HaKohen"].indexOf(b)>=0)return true;
  if(a==="Chasidut"&&b==="Chabad"&&title.indexOf("Sources and References")!==0)return true;
  if(a==="Musar"&&(b==="Rishonim"||b==="Acharonim"))return true;
  if(a==="Liturgy"&&b==="High Holidays")return true;
  if(a==="Liturgy"&&b==="Piyutim")return true;
  if(a==="Jewish Thought"&&(b==="Rishonim"||b==="Acharonim"))return true;
  /* v6 audit: classic kosher categories wrongly excluded */
  if(a==="Tanakh"&&(b==="Rishonim on Tanakh"||b==="Acharonim on Tanakh")&&c!=="Shadal"&&c!=="Reggio")return true;
  if(a==="Mishnah"&&b==="Acharonim on Mishnah")return true;
  if(a==="Talmud"&&c==="Acharonim on Talmud"&&!/Sha'arei Torat/.test(title))return true;
  if(a==="Talmud"&&c==="Commentary on Minor Tractates")return true;
  if(a==="Talmud"&&b==="Yerushalmi"&&c==="Commentary"&&!/Sha'arei Torat/.test(title))return true;
  if(a==="Halakhah"&&b==="Mishneh Torah"&&c==="Commentary")return true;
  if(a==="Halakhah"&&b==="Shulchan Arukh"&&c==="Commentary")return true;
  if(a==="Halakhah"&&b==="Tur")return true;
  if(a==="Halakhah"&&b==="Acharonim"&&!/Treasures Hidden|Shabbat HaAretz/.test(title))return true;
  if(a==="Chasidut"&&b==="Other Chasidut Works"&&title!=="Flames of Faith")return true;
  if(a==="Responsa"&&(b==="Rishonim"||b==="Acharonim"||b==="Geonim"))return true;
  if(a==="Liturgy"&&b==="Haggadah")return true;
  if(a==="Halakhah"&&b==="Commentary"&&title!=="Zohar HaRakia")return true;
  return false;
 }
 return false;
}
function isApprovedVersion(v){
 if(!v)return false;
 var t=v.versionTitle||"";
 if(blockedText(t))return false;
 if(v.language==="he"||v.actualLanguage==="he")return true;
 /* English approved by Mendel: Metsudah, Steinsaltz (incl. William
    Davidson Talmud), Koren, Jonathan Sacks. JPS/Reform/Conservative out. */
 if(/\blinear\b/i.test(t)&&!/koren/i.test(t))return false;
 return /Metsudah|Steinsaltz|William Davidson|Koren|Jonathan Sacks|\bSacks\b/i.test(t);
}
global.KOSHER={isApprovedTitle:isApprovedTitle,isApprovedVersion:isApprovedVersion,blockedText:blockedText,APPROVED_TITLES:Array.from(APPROVED_TITLES),APPROVED_PREFIXES:APPROVED_PREFIXES};
})(typeof window!=="undefined"?window:globalThis);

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
  return /jps|gender-sensitive|etz hayim|mishkan/i.test(q);
 }catch(e){return false}
}
function notice(){
 if(document.getElementById("kosher-filter-notice"))return;
 var d=document.createElement("div");d.id="kosher-filter-notice";
 d.innerHTML="<div><div style='font-size:30px;margin-bottom:12px'>Not in kosher list</div>"
  +"<div style='font-family:Arial,sans-serif;font-size:15px;line-height:1.6;color:#6f675c;max-width:420px'>This sefer or version is hidden by the Kosher Sefaria Filter.</div>"
  +"<div style='margin-top:24px;display:flex;gap:10px;justify-content:center;flex-wrap:wrap'>"
  +"<button id='kf-back' style='border:1px solid #d8d0c0;background:#fdfcf8;border-radius:2px;padding:11px 20px;font-weight:700;cursor:pointer'>Go back</button>"
  +"<a href='https://sefaria-kosher.web.app' style='background:#1c1a17;color:#fdfcf8;border-radius:2px;padding:11px 20px;font-weight:700;text-decoration:none;font-family:Arial,sans-serif;font-size:14px'>Open clean Seforim</a></div></div>";
 d.style.cssText="position:fixed;inset:0;z-index:2147483647;background:#fdfcf8;color:#1c1a17;display:flex;align-items:center;justify-content:center;text-align:center;padding:30px;font:20px Georgia,serif";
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
