/* طقطقة: أول حاجة بتشتغل قبل ما الصفحة تظهر. ملف لوحده بدل كود جوه الصفحة، عشان سياسة الأمان (CSP) تمنع أي كود مش من الموقع */
(function(){
  var h=document.documentElement;
  /* لو اخترت الإنجليزي قبل كده من زرار اللغة، الصفحة العربي بتفتح على الإنجليزي */
  try{ if(h.lang==="ar"&&localStorage.getItem("tq-lang")==="en"&&!/[?&]lang=ar/.test(location.search)){ location.replace("/en/"+location.hash); return; } }catch(e){}
  /* افتتاحية اللوجو: مرة في الجلسة، وبتتلغي لو الجهاز طالب حركة أقل، وبتتشال لوحدها لو حصل أي خطأ */
  try{ var seen=false; try{seen=sessionStorage.getItem("tq-intro")==="1";}catch(e){}
    if(!seen&&!matchMedia("(prefers-reduced-motion: reduce)").matches){ h.classList.add("intro"); setTimeout(function(){h.classList.remove("intro");},4000); } }catch(e){}
  /* بيطبّق الثيم قبل ما الصفحة تظهر، عشان ما يبانش الثيم القديم لحظة */
  var d=null; try{d=JSON.parse(localStorage.getItem("tq-tv")||"null");}catch(e){}
  /* أول زيارة: ثيم سويتش آند كاب (الثيم الأساسي في app.js). الألوان دي محسوبة بنفس applyTheme */
  if(d===null) d={v:{"--bg":"#141518","--panel":"#1f2125","--fg":"#f3efe9","--sub":"#6f727a","--dim":"#6f727a","--accent":"#ff6a2b","--caret":"#ff6a2b","--accent-soft":"#ff6a2b24","--err":"#ff4f79","--err-dim":"#b33a58","--line":"#1f2125","--key":"#1f2125","--key-fg":"#f3efe9","--key-edge":"rgba(0,0,0,.45)","--scrim":"rgba(0,0,0,.5)"},cs:"dark"};
  if(d&&d.v){ var r=h.style; for(var k in d.v) if(/^--[\w-]+$/.test(k)) r.setProperty(k,String(d.v[k])); r.setProperty("color-scheme",d.cs==="light"?"light":"dark"); }
})();
