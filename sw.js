<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="theme-color" content="#0d141c">
<link rel="manifest" href="manifest.json">
<link rel="apple-touch-icon" href="icon-192.png">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<meta name="apple-mobile-web-app-title" content="جرد Dream">

<title>Dream 2000 | جرد المخزون</title>
<style>
:root{--bg:#0d141c;--card:#15202b;--card2:#1d2b3a;--line:#2b3d50;--tx:#f1f5f9;--mut:#8fa3b8;--ok:#7cb82f;--bad:#ef4444;--warn:#f59e0b;--pri:#1f9bcc;--pri2:#16789f;--brand:#29a8d9;--brand2:#8bc53f}
*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}
body::before{content:"";position:fixed;top:0;left:0;right:0;height:4px;background:linear-gradient(90deg,var(--brand),var(--brand2));z-index:60}
html,body{margin:0;background:var(--bg);color:var(--tx);font-family:'Segoe UI',Tahoma,Arial,sans-serif}
body{padding:env(safe-area-inset-top) 12px calc(env(safe-area-inset-bottom) + 14px);max-width:560px;margin:0 auto}
.hide{display:none!important}
h1{font-size:20px;margin:14px 0;font-weight:800}
input,button,select{font:inherit}
input[type=text],input[type=password],input[type=number],select{width:100%;padding:13px 14px;border-radius:14px;border:1px solid var(--line);background:var(--card);color:var(--tx);font-size:17px}
input:focus,select:focus{outline:none;border-color:var(--pri);box-shadow:0 0 0 3px rgba(31,155,204,.28)}
input[type=file]{width:100%;padding:12px;border:1px dashed var(--line);border-radius:14px;background:var(--card);color:var(--tx)}
button{border:1px solid var(--line);border-radius:14px;padding:12px 14px;background:var(--card2);color:var(--tx);font-size:15px;font-weight:600;cursor:pointer;transition:transform .08s,filter .15s}
button:active{transform:scale(.97)}
button:disabled{opacity:.5}
button.pri,button.on{background:linear-gradient(135deg,var(--pri),var(--pri2));border-color:transparent;color:#fff;box-shadow:0 4px 14px rgba(31,155,204,.35)}
button.danger{background:linear-gradient(135deg,#ef4444,#b91c1c);border-color:transparent;color:#fff}
.row{display:flex;gap:8px;align-items:center;margin:8px 0}
.row>*{flex:1}
.bar{display:flex;justify-content:space-between;align-items:center;font-size:13px;color:var(--mut);padding:8px 0}
.cam{position:relative;background:#000;border-radius:18px;overflow:hidden;aspect-ratio:4/3;border:1px solid var(--line);box-shadow:0 6px 20px rgba(0,0,0,.35)}
.cam video{width:100%;height:100%;object-fit:cover}
.frame{position:absolute;inset:25% 8%;border:2px solid rgba(255,255,255,.75);border-radius:14px;pointer-events:none;transition:border-color .2s}
.frame::after{content:"";position:absolute;left:8px;right:8px;top:50%;height:2px;background:var(--ok);opacity:0;border-radius:2px}
.cam.armed .frame{border-color:var(--ok)}
.cam.armed .frame::after{opacity:.95;animation:laser 1.1s ease-in-out infinite alternate}
@keyframes laser{from{top:10%}to{top:90%}}
#flash{position:absolute;inset:0;pointer-events:none;opacity:0;transition:opacity .25s;display:flex;align-items:center;justify-content:center;font-size:96px;font-weight:900;color:#fff;text-shadow:0 2px 12px rgba(0,0,0,.5)}
#res{margin:10px 0;padding:14px;border-radius:14px;background:var(--card);border:1px solid var(--line);min-height:64px}
#res b{font-size:18px;word-break:break-all}
#res small{display:block;color:var(--mut);margin-top:4px}
.chips{display:flex;gap:6px;flex-wrap:wrap}
.chip{padding:9px 16px;border-radius:999px;background:var(--card2);border:1px solid var(--line);font-size:15px;font-weight:600;cursor:pointer}
.chip.on{background:var(--pri);border-color:transparent;color:#fff}
.seg button{padding:14px;font-size:18px}
#list{margin:8px 0 24px}
.it{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:10px 12px;margin:6px 0;font-size:14px;border-inline-start:5px solid var(--ok)}
.it.warn{border-inline-start-color:var(--warn)}.it.bad{border-inline-start-color:var(--bad)}.it.wait{opacity:.7}
.it .v{font-weight:bold;word-break:break-all}.it .m{color:var(--mut);font-size:12px;margin-top:2px}
.modal{position:fixed;inset:0;background:var(--bg);overflow:auto;padding:12px calc(12px + env(safe-area-inset-right)) 28px;z-index:9}
.modal>*{max-width:560px;margin-inline:auto}
.note{color:var(--mut);font-size:13px;margin:6px 0;line-height:1.6}
.rule{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:14px 16px;margin:8px 0;border-radius:14px;background:var(--card);border:1px solid var(--line);font-size:16px;cursor:pointer;flex-wrap:wrap}
.rule.on{background:linear-gradient(135deg,var(--pri),var(--pri2));border-color:transparent;color:#fff}.rule b{font-size:14px;opacity:.85}
.rule>span{flex:1 1 60%}
.brand{background:#fff;border-radius:18px;padding:10px 16px;margin:14px auto;text-align:center;max-width:300px;box-shadow:0 4px 16px rgba(0,0,0,.25)}
.brand img{display:block;margin:0 auto;max-width:100%;height:auto;max-height:120px}
.brand.sm{max-width:170px;padding:6px 10px;margin:10px auto}
.credit{color:var(--mut);font-size:12px;text-align:center;margin:22px 0 10px;line-height:1.8}
.credit b{color:var(--tx)}
.logoTxt{font-weight:900;font-size:30px;letter-spacing:3px;color:#0f172a;padding:14px 0;direction:ltr}
.branch{text-align:center;color:var(--mut);font-size:15px;letter-spacing:2px;margin:-4px 0 10px;direction:ltr}
.pbar{flex:0 0 100%;height:8px;background:var(--line);border-radius:4px;overflow:hidden}
.rule.on .pbar{background:rgba(255,255,255,.3)}
.pbar i{display:block;height:100%;background:linear-gradient(90deg,#6aa82a,#8bc53f);border-radius:4px}
.rule.done{outline:2px solid var(--ok)}
.remBtn{flex:0 0 auto;padding:7px 12px;font-size:14px;border-radius:10px}
.progBox{margin:6px 0}
.pc{display:inline-block;margin:3px 0 3px 6px;padding:6px 10px;border-radius:999px;background:var(--card2);border:1px solid var(--line);font-size:13px}
.pc.ok{background:#3f6212;border-color:transparent;color:#fff}
.lock{flex:0 0 auto;font-size:13px;background:#92400e;color:#fff;border-radius:999px;padding:4px 10px}
.kpi{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:10px 0}
.kpi div{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:10px;text-align:center}
.kpi b{display:block;font-size:22px}
.kpi span{font-size:12px;color:var(--mut)}
.kpi .g b{color:#4ade80}.kpi .w b{color:#fbbf24}.kpi .r b{color:#f87171}
details.grp{background:var(--card);border:1px solid var(--line);border-radius:14px;margin:8px 0;padding:10px}
details.grp summary{cursor:pointer;font-size:15px;line-height:1.7}
details.grp .pbar{margin:6px 0}
.sub{margin:10px 0 4px;font-weight:bold;font-size:13px;color:var(--mut)}
.it[data-id],.it[data-ser]{cursor:pointer}
.it.dim{opacity:.45;pointer-events:none}
.ck{display:flex;align-items:center;gap:10px;padding:10px 0;border-top:1px solid var(--line);font-size:15px;cursor:pointer}.ck input{width:26px;height:26px;flex:0 0 auto;accent-color:var(--ok)}.ck small{color:var(--mut)}
.tag{display:inline-block;padding:2px 8px;border-radius:999px;background:var(--card2);font-size:11px;margin-inline-start:6px}
.tag.warn{background:var(--warn);color:#111}.tag.ok{background:#3f6212;color:#fff}
.wk{flex:0 0 100%;display:flex;gap:4px;flex-wrap:wrap}.wk span{font-size:11px;padding:2px 8px;border-radius:999px;background:var(--card2);border:1px solid var(--line)}.wk .ok{background:#3f6212;color:#fff;border-color:transparent}.wk .no{background:var(--warn);color:#111;border-color:transparent}.wk .now{outline:2px solid var(--pri)}
input[type=date]{width:100%;padding:13px 14px;border-radius:14px;border:1px solid var(--line);background:var(--card);color:var(--tx);font-size:17px}
.dl{display:grid;gap:8px;margin:8px 0}.dli{background:var(--card2);border:1px solid var(--line);border-radius:14px;padding:10px}.dli .t{font-weight:700;font-size:14px}.dli .c{font-size:12px;color:var(--mut);margin-top:2px}.dli .g{display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;margin-top:8px;align-items:end}.dli label{display:block;font-size:12px;color:var(--mut);margin-bottom:2px}.dli input{text-align:center;padding:10px 6px}.df{font-weight:800;font-size:18px;text-align:center;padding:8px 0}.df.bad{color:#c62828}.df.ok{color:#2e7d32}
.sdb{background:var(--card2);border:1px solid var(--line);border-radius:14px;padding:10px;margin:8px 0}.sdw{overflow-x:auto}.dt{border-collapse:collapse;width:100%;font-size:12px}.dt th,.dt td{padding:4px 6px;border-bottom:1px solid var(--line);text-align:center;white-space:nowrap}.dt td:nth-child(2){white-space:normal;text-align:right;min-width:140px}.dt tr.bad td{background:rgba(198,40,40,.16)}.dt tr.pend td{background:rgba(245,166,35,.18)}
.toast{position:fixed;top:calc(env(safe-area-inset-top) + 10px);left:12px;right:12px;max-width:536px;margin:0 auto;background:var(--brand2);color:#14230a;padding:14px;border-radius:14px;text-align:center;font-size:17px;font-weight:bold;z-index:50;box-shadow:0 6px 20px rgba(0,0,0,.4)}
.ovr{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:10px;margin:6px 0}
.ovr .t{display:flex;justify-content:space-between;gap:8px;font-size:14px;margin-bottom:6px}
/* scan controls */
.srow{display:flex;align-items:center;justify-content:center;gap:16px;margin:16px 0}
.srow .side{flex:1;max-width:130px;display:flex;flex-direction:column;align-items:center;gap:4px;padding:12px 8px;font-size:14px;border-radius:16px}
.srow .side span{font-size:22px;line-height:1}
button.shutter{flex:0 0 auto;width:86px;height:86px;padding:0;border-radius:50%;font-size:34px;line-height:1;display:flex;align-items:center;justify-content:center;box-shadow:0 0 0 4px var(--bg),0 0 0 7px #fff,0 8px 20px rgba(31,155,204,.45)}
button.shutter:active{transform:scale(.92)}
button.shutter.danger{animation:pulse 1s infinite}
@keyframes pulse{0%,100%{box-shadow:0 0 0 4px var(--bg),0 0 0 7px #fff}50%{box-shadow:0 0 0 4px var(--bg),0 0 0 11px rgba(255,255,255,.5)}}
.tools{display:flex;gap:8px;margin:8px 0}.tools>*{flex:1}
/* admin sections */
#admBox h3{margin:24px 0 8px;padding:10px 12px;background:var(--card);border:1px solid var(--line);border-inline-start:4px solid var(--pri);border-radius:12px;font-size:16px}
/* light theme */
html.light{--bg:#f1f6f9;--card:#fff;--card2:#e6eef4;--line:#d3dfe8;--tx:#1f2937;--mut:#5b6b7b}
html.light .it,html.light .kpi div,html.light .ovr{box-shadow:0 1px 3px rgba(0,0,0,.08)}
html.light #chgCat{color:#16789f!important}
html.light button.shutter{box-shadow:0 0 0 4px var(--bg),0 0 0 7px #111827,0 8px 20px rgba(31,155,204,.3)}
html.light .kpi .g b{color:#15803d}html.light .kpi .w b{color:#b45309}html.light .kpi .r b{color:#b91c1c}

/* ===== Glass design (translucent cards + outline icons) ===== */
:root{--glass:rgba(255,255,255,.065);--glass2:rgba(255,255,255,.11);--gline:rgba(255,255,255,.15);--gshadow:0 8px 28px rgba(0,0,0,.28);--fx1:rgba(41,168,217,.30);--fx2:rgba(139,197,63,.20)}
html{background:var(--bg);min-height:100%}
body{background:transparent!important}
body::after{content:"";position:fixed;inset:0;z-index:-1;pointer-events:none;background:radial-gradient(760px 480px at 88% -8%,var(--fx1),transparent 62%),radial-gradient(640px 460px at -12% 108%,var(--fx2),transparent 60%)}
.modal{background:radial-gradient(760px 480px at 88% -8%,var(--fx1),transparent 62%),radial-gradient(640px 460px at -12% 108%,var(--fx2),transparent 60%),var(--bg)}
.ic{width:1.2em;height:1.2em;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round;vertical-align:-.22em;margin-inline-end:.45em;flex:0 0 auto}
h1 .ic,h3 .ic{width:1.1em;height:1.1em;color:var(--brand)}
.glassy,input[type=text],input[type=password],input[type=number],select,input[type=file],button,.chip,.pc,#res,.it,.ovr,.kpi div,details.grp,.rule,#admBox h3{-webkit-backdrop-filter:blur(14px) saturate(150%);backdrop-filter:blur(14px) saturate(150%)}
input[type=text],input[type=password],input[type=number],select,input[type=file]{background:var(--glass);border:1px solid var(--gline);box-shadow:inset 0 1px 0 rgba(255,255,255,.06)}
button{background:var(--glass2);border:1px solid var(--gline);box-shadow:inset 0 1px 0 rgba(255,255,255,.10),0 4px 14px rgba(0,0,0,.18);display:inline-flex;align-items:center;justify-content:center;text-align:center}
button.pri,button.on{background:linear-gradient(135deg,rgba(41,168,217,.92),rgba(22,120,159,.92));border:1px solid rgba(255,255,255,.28);box-shadow:inset 0 1px 0 rgba(255,255,255,.3),0 6px 20px rgba(31,155,204,.38)}
button.danger{background:linear-gradient(135deg,rgba(239,68,68,.88),rgba(185,28,28,.88));border:1px solid rgba(255,255,255,.22);box-shadow:inset 0 1px 0 rgba(255,255,255,.25),0 6px 18px rgba(239,68,68,.3)}
.chip{background:var(--glass2);border-color:var(--gline)}
.chip.on{background:linear-gradient(135deg,rgba(41,168,217,.9),rgba(22,120,159,.9));border-color:rgba(255,255,255,.28)}
#res,.it,.ovr,.kpi div,details.grp,#admBox h3{background:var(--glass);border-color:var(--gline);box-shadow:var(--gshadow),inset 0 1px 0 rgba(255,255,255,.07)}
.pc{background:var(--glass2);border-color:var(--gline)}
.pc.ok{background:rgba(124,184,47,.38);border:1px solid rgba(124,184,47,.6)}
.rule{background:var(--glass);border-color:var(--gline);box-shadow:var(--gshadow),inset 0 1px 0 rgba(255,255,255,.07)}
.rule.on{background:linear-gradient(135deg,rgba(41,168,217,.42),rgba(139,197,63,.26));border:1px solid rgba(255,255,255,.4);box-shadow:0 0 0 1px rgba(41,168,217,.35),0 8px 26px rgba(31,155,204,.28)}
.rule.done{outline:0;border-color:rgba(124,184,47,.7)}
.cam{border:1px solid var(--gline);box-shadow:var(--gshadow)}
.brand{background:#fff;border:1px solid rgba(255,255,255,.6);box-shadow:0 10px 30px rgba(0,0,0,.28)}
.brand img{max-height:96px}
.pbar{background:rgba(255,255,255,.14)}
.srow .side{flex-direction:column;gap:6px}
.srow .side .ic{width:26px;height:26px;margin:0}
button.shutter{background:linear-gradient(135deg,rgba(41,168,217,.95),rgba(22,120,159,.95));border:1px solid rgba(255,255,255,.35)}
button.shutter.danger{background:linear-gradient(135deg,rgba(239,68,68,.95),rgba(185,28,28,.95))}
button.shutter .ic{width:38px;height:38px;margin:0;stroke-width:1.7}
.toast{backdrop-filter:blur(10px)}
#overBox{position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);z-index:60;width:min(86vw,360px);padding:22px 18px;border-radius:22px;text-align:center;pointer-events:none;background:linear-gradient(135deg,rgba(217,119,6,.95),rgba(180,83,9,.95));color:#fff;border:1px solid rgba(255,255,255,.4);box-shadow:0 18px 60px rgba(0,0,0,.55),0 0 0 6px rgba(245,158,11,.25);display:flex;flex-direction:column;gap:8px;align-items:center;-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);animation:obp .22s ease-out}
#overBox.hide{display:none}
#overBox .ob-ic .ic{width:54px;height:54px;margin:0;stroke-width:1.8}
#overBox b{font-size:26px;line-height:1.2}
#overBox span{font-size:17px;word-break:break-word}
#overBox small{font-size:15px;font-weight:700;opacity:.95}
@keyframes obp{from{transform:translate(-50%,-50%) scale(.9);opacity:.2}to{transform:translate(-50%,-50%) scale(1);opacity:1}}
/* light theme: frosted white glass */
html.light{--glass:rgba(255,255,255,.62);--glass2:rgba(255,255,255,.82);--gline:rgba(15,23,42,.10);--gshadow:0 6px 22px rgba(15,23,42,.08);--fx1:rgba(41,168,217,.20);--fx2:rgba(139,197,63,.16)}
html.light button{box-shadow:inset 0 1px 0 rgba(255,255,255,.9),0 3px 10px rgba(15,23,42,.08)}
html.light button.pri,html.light button.on,html.light button.danger,html.light button.shutter,html.light .chip.on{color:#fff}
html.light .rule.on{color:#0f172a}
html.light .pbar{background:rgba(15,23,42,.10)}
html.light .brand{box-shadow:0 6px 20px rgba(15,23,42,.12);border-color:rgba(15,23,42,.08)}
html.light .pc.ok{color:#14532d;background:rgba(124,184,47,.3)}
.rule.top{border-color:rgba(245,158,11,.75);box-shadow:0 0 0 1px rgba(245,158,11,.3),var(--gshadow)}
</style>
</head>
<body>
<div id="overBox" class="hide" role="alert"><div class="ob-ic"></div><b id="overTitle"></b><span id="overTxt"></span><small>حطّه على جنب لحد المراجعة</small></div>
<div id="toast" class="toast hide"></div>

<!-- Login -->
<section id="login">
  <div class="brand"><img class="logoImg" alt="Dream 2000"></div>
  <div class="branch">Dream 2000 · Inventory</div>
  <h1>جرد المخزون</h1>
  <p class="note">اكتب رقم الموظف والـ PIN عشان تبدأ.</p>
  <input id="empIn" type="text" inputmode="text" autocomplete="off" placeholder="رقم الموظف">
  <input id="empPin" type="password" inputmode="numeric" autocomplete="off" placeholder="PIN الموظف" style="margin-top:8px">
  <label class="ck" style="border:0"><input type="checkbox" id="remMe" checked><span>افتكرني على الموبايل ده (موبايلي الشخصي)</span></label>
  <div class="row"><button class="pri" id="goBtn">دخول</button></div>
  <div class="row"><button id="installBtn" class="pri hide"><i data-ic="download"></i>تثبيت التطبيق على الموبايل</button></div>
  <p id="iosHint" class="note hide">للتثبيت على الآيفون: افتح الرابط في Safari، اضغط زرار المشاركة (Share) ثم "إضافة إلى الشاشة الرئيسية" (Add to Home Screen).</p>
  <div class="row"><button id="adminBtn0">أدمن</button><button id="themeBtn0"></button></div>
  <p id="loginMsg" class="note"></p>
  <div class="credit">نظام جرد المخزون · Dream 2000<br>تصميم وتطوير: <b>Abdallah Mohamed</b></div>
</section>

<!-- Category picker -->
<section id="pick" class="hide">
  <div class="brand sm"><img class="logoImg" alt="Dream 2000"></div>
  <h1 id="pickDay"></h1>
  <p class="note" id="pickNote"></p>
  <div id="tasks"></div>
  <div class="row hide"><button id="stkBtn"><i data-ic="upload"></i>رفع / تحديث شيت الاستوك</button></div>
  <div class="row hide"><button id="dlyBtn"><i data-ic="package"></i>تقرير جرد الاسكرين اليومي</button></div>
  <p class="note hide" id="dlyStat"></p>
  <p class="note">اختار اللي هتجرده (واحد أو أكتر):</p>
  <div id="pickList"></div>
  <div class="row"><button id="pickAll">الكل</button><button id="pickNone">مسح الكل</button><button class="pri" id="pickGo">ابدأ الجرد</button></div>
  <div class="row pushBtns hide"><button class="pushOn">🔔 فعّل الإشعارات</button><button class="pushTry">جرّب إشعار</button></div>
  <div class="row"><button id="pickOut">رجوع</button></div>
</section>

<!-- Main -->
<section id="main" class="hide">
  <div class="bar">
    <span>الموظف: <b id="empLbl"></b> · <a href="#" id="outBtn" style="color:var(--mut)">خروج</a> · <a href="#" id="themeBtn" style="color:var(--mut)"></a></span>
    <span id="syncLbl"></span>
  </div>
  <div class="note"><span id="scopeLbl"></span> · <a href="#" id="chgCat" style="color:#6cc7ec">غيّر</a></div>
  <div class="chips" style="margin:6px 0 10px"><span class="chip" id="sndBtn"></span></div>
  <div id="progBox" class="progBox"></div>

  <div class="cam">
    <video id="vid" playsinline muted></video>
    <div class="frame"></div>
    <div id="flash"></div>
  </div>
  <div class="srow">
    <button id="undoBtn" class="danger side"><i data-ic="undo"></i>رجوع</button>
    <button id="scanBtn" class="shutter pri" aria-label="مسح"><i data-ic="camera"></i></button>
    <button id="againBtn" class="side"><i data-ic="repeat"></i>تكرار</button>
  </div>
  <div class="row">
    <button id="camBtn">إيقاف الكاميرا</button>
    <button id="torchBtn"><i data-ic="zap"></i>كشاف</button>
  </div>
  <div class="row hide" id="zmRow"><button data-z="1">1×</button><button data-z="2">2×</button><button data-z="3">3×</button></div>
  <div id="res"><span class="note">وجّه الكاميرا على الباركود</span></div>

  <div class="note">الكمية للسكان الجاي (ترجع 1 بعد كل سكان)</div>
  <div class="chips" id="qtyChips"></div>
  <div class="row">
    <input id="qtyCustom" type="number" inputmode="numeric" min="1" placeholder="كمية تانية">
    <button id="keepBtn">ثبّت الكمية</button>
  </div>

  <details class="grp" id="helpBox"><summary>الباركود مش بيقرا؟</summary>
  <div class="row"><button id="ocrBtn"><i data-ic="hash"></i>اقرأ الرقم المطبوع بالكاميرا (لو الباركود تالف)</button></div>

  <div class="row"><button id="srBtn"><i data-ic="search"></i>بحث بالاسم / الرقم المطبوع (لو الباركود بايظ)</button></div>
  <div class="row">
    <input id="manual" type="text" autocomplete="off" placeholder="اكتب الكود/السيريال واضغط Enter">
    <button id="addBtn" style="flex:0 0 auto">+</button>
  </div>
  </details>
  <div class="row"><button id="adminBtn">أدمن</button></div>

  <div id="list"></div>
</section>

<!-- Brand picker -->
<section id="brSel" class="modal hide" style="z-index:11">
  <h1 id="brTitle"></h1>
  <p class="note">اختار براند واحد أو أكتر جوه التصنيف ده. لو ما اخترتش حاجة، هتجرد كل البراندات.</p>
  <input id="brSearch" type="text" autocomplete="off" placeholder="ابحث عن براند">
  <div class="row"><button id="brAll">الكل (مسح الاختيار)</button><button class="pri" id="brDone">تم</button></div>
  <div id="brList"></div>
</section>

<!-- Search by name -->
<section id="srch" class="modal hide" style="z-index:11">
  <h1><i data-ic="search"></i>بحث عن صنف</h1>
  <p class="note">اكتب جزء من الاسم أو الكود أو آخر أرقام السيريال المطبوعة. ممكن أكتر من كلمة (مثال: A15 128).</p>
  <input id="srQ" type="text" autocomplete="off" placeholder="اسم / كود / سيريال">
  <div id="srMsg" class="note"></div>
  <div id="srBody"></div>
  <div class="row"><button class="pri" id="srClose">رجوع للسكان</button></div>
</section>

<!-- Remaining items -->
<section id="rem" class="modal hide" style="z-index:10">
  <h1 id="remTitle"></h1>
  <div class="chips" id="remTabs"></div>
  <p class="note" id="remNote"></p>
  <input id="remSearch" type="text" autocomplete="off" placeholder="ابحث بالاسم أو الكود أو السيريال">
  <div class="row"><button id="remRefresh">تحديث</button><button id="remGroup">تجميع بالبراند</button><button class="pri" id="remClose">رجوع</button></div>
  <div id="remList"></div>
</section>

<!-- Admin report -->
<section id="rep" class="modal hide" style="z-index:12">
  <h1 id="repTitle"></h1>
  <p class="note" id="repNote"></p>
  <div id="repBody"></div>
  <div class="row"><button class="pri" id="repCopy">نسخ ملخص (واتساب)</button><button id="repCopyFull">نسخ تفصيلي</button></div>
  <div class="row"><button id="repWa">فتح في واتساب</button><button id="repClose">رجوع</button></div>
<div class="row"><button class="pri" id="repRv"><i data-ic="edit"></i>مراجعة وتعديل</button></div>
  <p id="repMsg" class="note"></p>
</section>

<!-- Admin -->
<section id="rv" class="modal hide" style="z-index:13">
  <h1><i data-ic="edit"></i>مراجعة وتعديل</h1>
  <div class="chips" id="rvTabs"><span class="chip on" data-rt="scans">السكانات</span><span class="chip" data-rt="log">تقرير المراجعة</span></div>
  <div id="rvScans">
    <p class="note">ابحث بكود الصنف أو السيريال أو الوصف أو رقم الموظف. أي تعديل بيتسجل في تقرير المراجعة.</p>
    <div class="row"><input id="rvQ" type="text" autocomplete="off" placeholder="كود / سيريال / وصف / رقم موظف"><button class="pri" id="rvGo" style="flex:0 0 auto"><i data-ic="search"></i>بحث</button></div>
    <div id="rvList"></div>
  </div>
  <div id="rvLog" class="hide">
    <div class="chips" id="rvPeriod"></div>
    <div class="chips" id="rvType" style="margin-top:6px"></div>
    <div id="rvSum"></div>
    <div id="rvLogList"></div>
    <div class="row"><button id="rvCopy"><i data-ic="copy"></i>نسخ</button><button id="rvWa"><i data-ic="send"></i>واتساب</button></div>
  </div>
  <p class="note" id="rvMsg"></p>
  <div class="row"><button id="rvBack">رجوع</button></div>
</section>
<section id="rvAct" class="modal hide" style="z-index:14">
  <h1 id="raTitle"></h1>
  <p class="note" id="raInfo"></p>
  <div id="raItemRow" class="row"><input id="raItem" type="text" autocomplete="off" dir="ltr" placeholder="كود الصنف"></div>
  <div id="raQtyRow" class="row"><input id="raQty" type="number" inputmode="numeric" min="1" placeholder="الكمية"></div>
  <div id="raSerRow" class="row"><input id="raSer" type="text" autocomplete="off" dir="ltr" placeholder="السيريال (لو الصنف بسيريال)"></div>
  <p class="note">السبب (اختياري):</p>
  <div class="chips" id="raReasons"></div>
  <div class="row"><input id="raNote" type="text" autocomplete="off" placeholder="ملاحظة (اختياري)"></div>
  <p class="note" id="raMsg"></p>
  <div class="row"><button id="raGo" class="pri">تأكيد</button><button id="raCancel">إلغاء</button></div>
</section>
<section id="admin" class="modal hide">
  <div class="brand sm"><img class="logoImg" alt="Dream 2000"></div>
  <h1>الأدمن</h1>
  <div id="pinBox">
    <select id="admBranch" aria-label="الفرع" style="margin-bottom:8px"></select>
    <input id="pin" type="password" inputmode="numeric" placeholder="PIN">
    <div class="row"><button class="pri" id="pinOk">فتح</button><button id="admClose0">رجوع</button></div>
  </div>
  <div id="admBox" class="hide">
    <h3><i data-ic="chart"></i>تقرير الجرد</h3>
    <p class="note">عجز / زيادة / لم يُجرد حسب التصنيف، مع نسخ جاهز للواتساب.</p>
    <div class="row"><select id="selRepDay" aria-label="يوم التقرير"></select><button class="pri" id="repBtn" style="flex:0 0 auto">عرض التقرير</button></div>

    <h3><i data-ic="chart"></i>أداء الموظفين (أسبوعي)</h3>
    <p class="note">التقييم من 100: دقة 60 + كمية 25 + سرعة 15. الدقة بتقل بس لو كود عدّه الموظف اتطلب له إعادة جرد. الكمية والسرعة مقارنة بأعلى موظف في الفرع.</p>
    <div class="row"><select id="perfWeek" aria-label="الأسبوع"></select><button class="pri" id="perfBtn" style="flex:0 0 auto">عرض</button></div>
    <div id="perfOut"></div>

    <h3><i data-ic="alert"></i>جرد شامل طارئ (الفرع كله)</h3>
    <p class="note" id="modeNote"></p>
    <div class="row"><button class="danger" id="fullStart">بدء جرد شامل للفرع</button></div>
    <div class="row"><button class="pri hide" id="fullEnd">إنهاء الجرد الشامل وحفظه في History</button></div>
    <div class="row"><button class="hide" id="fullCancel">إلغاء الجرد الشامل (رجوع للأسبوعي من غير حفظ)</button></div>

    <h3>1) رفع شيت السيستم اليومي (xlsx)</h3>
    <p class="note" id="stockAt"></p>
    <p class="note">كل يوم ارفع الملف الجديد: بيستبدل القديم، فالمباع من الفرع بيختفي.</p>
    <input id="file" type="file" accept=".xlsx,.xls">
    <div class="row"><button class="pri" id="upBtn">رفع واستيراد</button></div>

    <h3>2) جدول الجرد الأسبوعي (اختيار الأدمن)</h3>
    <p class="note">اضغط على اليوم، ثم اختار التصنيف (Inventory Class أو Class 8) واضغط إضافة، وفي النهاية اضغط حفظ الجدول.</p>
    <div class="chips" id="dayChips"></div>
    <div id="rules"></div>
    <div class="row"><select id="selIc" aria-label="Inventory Class"></select></div>
    <div class="row"><select id="selC8" aria-label="Class 8"></select></div>
    <div class="row"><input id="selKw" type="text" placeholder="كلمة في اسم الصنف (اختياري) مثلًا DEVIA"></div>
    <div class="row"><button id="addRule">+ إضافة لليوم المحدد</button><button class="pri" id="saveSched">حفظ الجدول</button></div>

    <h3>3) اليوم المستخدم في الجرد</h3>
    <div class="row"><select id="selDay" aria-label="اليوم"></select><button id="dayBtn" style="flex:0 0 auto">حفظ</button></div>

    <h3>4) أدوات</h3>
    <div class="row"><button id="refBtn">تحديث المقارنة</button></div>
    <div class="row"><button class="pri" id="dcBtn">إنهاء جرد اليوم وحفظ التقرير</button></div>
    <div class="row"><button class="pri" id="wkBtn">إغلاق الأسبوع وحفظ في History</button></div>
    <div class="row"><button class="danger" id="clrBtn">مسح كل السكانات</button></div>
    <div class="row"><button id="resClrBtn">فك كل حجوزات التصنيفات</button></div>
    <div class="row hide" id="lkRow"><button id="lkBtn">قياس أداء القفل (سوبر أدمن)</button></div>
    <p class="note hide" id="lkOut" style="white-space:pre-wrap"></p>

    <h3>5) الموظفين</h3>
    <div class="row"><select id="eFilt" class="hide" aria-label="فلتر الفرع"></select></div>
    <div id="empList"></div>
    <div class="row"><input id="eId" type="text" autocomplete="off" placeholder="رقم الموظف"><input id="eName" type="text" autocomplete="off" placeholder="الاسم"></div>
    <div class="row"><select id="eBr" class="hide" aria-label="الفرع"></select><select id="eRole" aria-label="الدور"><option value="staff">موظف جرد</option><option value="manager">مدير الفرع</option><option value="supervisor">Supervisor (مراقب كل الفروع)</option></select></div>
    <div class="row"><input id="ePin" type="password" inputmode="numeric" autocomplete="off" placeholder="PIN (4 إلى 8 أرقام)"><button class="pri" id="eSave" style="flex:0 0 auto">حفظ</button></div>
    <p class="note">لتعديل موظف اضغط عليه. سيب الـ PIN فاضي لو مش عايز تغيّره. تغيير الـ PIN أو الإيقاف بيفصل جلسته فورًا.</p>

    <h3>6) تغيير PIN الأدمن</h3>
    <div class="row"><input id="newAdm" type="password" inputmode="numeric" autocomplete="off" placeholder="PIN جديد (6 أرقام على الأقل)"><button id="admPinBtn" style="flex:0 0 auto">تغيير</button></div>
    <div id="superBox" class="hide">
      <h3>7) الفروع (سوبر أدمن)</h3>
      <p class="note">فرع جديد: اعمل Google Sheet فاضي بحسابك (نفس حساب الـ Script)، وانسخ رابطه هنا. هيتجهز تلقائي.</p>
      <div class="row"><input id="bCode" type="text" autocomplete="off" placeholder="كود الفرع (مثال MIAMI)"><input id="bName" type="text" autocomplete="off" placeholder="اسم الفرع"></div>
      <div class="row"><input id="bSheet" type="text" autocomplete="off" placeholder="رابط شيت الفرع"><button class="pri" id="bAdd" style="flex:0 0 auto">إضافة</button></div>
      <p class="note">PIN أدمن الفرع (مدير الفرع يدخل بيه على فرعه بس):</p>
      <div class="row"><select id="bPinBr"></select><input id="bPin" type="password" inputmode="numeric" autocomplete="off" placeholder="6 إلى 12 رقم"><button id="bPinBtn" style="flex:0 0 auto">تعيين</button></div>
      <h3>8) شيت التحكم الخاص (فصل بيانات الفروع)</h3>
      <p class="note" id="ctlNote"></p>
      <div id="ctlMove" class="hide">
        <p class="note">الموظفين (بالـ PIN) وملخص كل الفروع وسجل العمليات متخزنين دلوقتي في شيت السيوف، فأي حد بيفتحه يقدر يشوفهم. اعمل Google Sheet جديد فاضي بحسابك وماتشاركوش مع حد، والصق رابطه هنا.</p>
        <input id="ctlUrl" type="text" autocomplete="off" dir="ltr" placeholder="رابط الشيت الجديد الفاضي">
        <div class="row"><button class="pri" id="ctlMoveBtn">نقل الموظفين والملخص للشيت الخاص</button></div>
      </div>
      <div id="ctlClean" class="hide">
        <p class="note">اتنقل. افتح الشيت الجديد وتأكد إن تاب Employees فيه كل الموظفين، وبعدين امسح النسخ القديمة من شيت السيوف.</p>
        <div class="row"><button class="danger" id="ctlCleanBtn">مسح النسخ القديمة من شيت السيوف</button></div>
      </div>
    </div>
    <h3>9) أصناف تقرير جرد الاسكرين اليومي</h3>
    <p class="note">أصناف سريعة الحركة (زي خامات الشاشات) بتتعد كل يوم في "تقرير جرد الاسكرين اليومي": كمية السيستم + هالك + فعلي = فرق. حدّدها بكلمات في وصف الصنف، وبأكواد إضافية (الكود اللي مش في ملف اليوم بيظهر بكمية 0، وممكن تكتب اسمه بعد علامة =).</p>
    <input id="dKw" type="text" autocomplete="off" dir="ltr" placeholder="كلمات بفاصلة: PROTECTION MATERIAL, ANTIBACTERIAL, SKIN BACK">
    <input id="dIds" type="text" autocomplete="off" dir="ltr" placeholder="أكواد إضافية بفاصلة: 104D5872=SCREEN DEVIA SOFT, 104D5787">
    <div class="row"><button class="pri" id="dCfgSave">حفظ قايمة الأصناف اليومية</button></div>
    <div class="row"><button id="admClose">رجوع</button></div>
  </div>
  <p id="admMsg" class="note"></p>
  <div class="credit">نظام جرد المخزون · Dream 2000<br>تصميم وتطوير: <b>Abdallah Mohamed</b></div>
</section>

<!-- Stock upload (stock keeper) -->
<section id="stkUp" class="modal hide" style="z-index:11">
  <h1><i data-ic="package"></i>رفع شيت الاستوك</h1>
  <p class="note" id="stkNote"></p>
  <input id="stkFile" type="file" accept=".xlsx,.xls">
  <div class="row"><button class="pri" id="stkGo">رفع واستيراد</button><button id="stkClose">رجوع</button></div>
  <p id="stkMsg" class="note"></p>
</section>

<section id="dly" class="modal hide" style="z-index:11">
  <h1><i data-ic="package"></i>تقرير جرد الاسكرين اليومي</h1>
  <p class="note" id="dlyNote"></p>
  <p class="note" id="dlyConf"></p>
  <div class="sdb hide" id="dlyMonth"></div>
  <input id="dlyFile" type="file" accept=".xlsx,.xls">
  <div class="row"><button id="dlyGo">رفع ملف كميات النهارده</button></div>
  <p class="note">تقرير مبيعات الاسكرين (Salesperson By QTY): اطلعه من السيستم بالفلتر السريع من أول الشهر لحد النهارده وارفعه هنا.</p>
  <input id="dsFile" type="file" accept=".xlsx,.xls">
  <div class="row"><button id="dsGo"><i data-ic="upload"></i>رفع تقرير مبيعات الاسكرين</button></div>
  <div class="dl" id="dlyList"></div>
  <div class="row"><button id="dlyAddX"><i data-ic="plus"></i>صنف زيادة (خارج السيستم)</button></div>
  <div class="row"><button id="dlySave">حفظ</button><button class="pri" id="dlyConfirm">إنهاء وتأكيد التقرير</button></div>
  <div class="row hide" id="dlyMakeRow"><button id="dlyMake"><i data-ic="send"></i>صورة التقرير للنشر على واتساب</button></div>
  <div id="dlyRepBox" class="hide">
    <img id="dlyImg" alt="" style="width:100%;border-radius:12px;border:1px solid var(--gline);margin-top:8px">
    <div class="row"><button class="pri" id="dlyShare"><i data-ic="send"></i>إرسال على واتساب</button><button id="dlySaveImg"><i data-ic="download"></i>حفظ الصورة</button></div>
    <div class="row"><button id="dlyCopyTxt"><i data-ic="copy"></i>نسخ النص</button></div>
  </div>
  <div class="row"><button id="dlyClose">رجوع</button></div>
  <p id="dlyMsg" class="note"></p>
</section>

<section id="supDly" class="modal hide" style="z-index:11">
  <h1><i data-ic="package"></i>تقرير جرد الاسكرين اليومي: كل الفروع</h1>
  <div class="row"><input id="sdDay" type="date" aria-label="اليوم"><button class="pri" id="sdRefresh" style="flex:0 0 auto">تحديث</button></div>
  <div id="sdList"></div>
  <div class="row"><button id="sdWa"><i data-ic="send"></i>إرسال بالواتساب</button><button id="sdClose">رجوع</button></div>
  <p id="sdMsg" class="note"></p>
</section>

<!-- Supervisor (read-only, all branches) -->
<section id="sup" class="hide">
  <div class="brand sm"><img class="logoImg" alt="Dream 2000"></div>
  <h1><i data-ic="eye"></i>Supervisor</h1>
  <p class="note">متابعة الجرد في كل الفروع (قراءة فقط). اضغط على فرع لعرض تقريره.</p>
  <div class="row"><select id="supDay" aria-label="اليوم"></select><button class="pri" id="supRefresh" style="flex:0 0 auto">تحديث الآن</button></div>
  <div id="supAlert"></div>
  <div id="supKpi"></div>
  <div class="row"><button id="supDlyBtn"><i data-ic="package"></i>تقرير جرد الاسكرين اليومي (كل الفروع)</button></div>
  <div class="row"><button id="supSendBtn"><i data-ic="send"></i>إرسال التقارير بالواتساب</button></div>
  <div id="supSendBox" class="hide"></div>
  <div class="note">رتّب الفروع حسب:</div>
  <div class="chips" id="supSort" style="margin:6px 0 10px"></div>
  <div id="supBody"></div>
  <div class="row pushBtns hide"><button class="pushOn">🔔 فعّل الإشعارات</button><button class="pushTry">جرّب إشعار</button></div>
  <div class="row"><button id="supOut">خروج</button></div>
  <p id="supMsg" class="note"></p>
</section>

<script src="https://cdn.jsdelivr.net/npm/@zxing/library@0.21.3/umd/index.min.js"></script>
<script>
/* ====== SETTINGS ====== */
const API_URL = 'https://script.google.com/macros/s/AKfycbzsFf32uhyuCmASc77gbTOO_vVR2MwIUO1IkP_cIZC_P_3R33zr5N7dHTYAyi-nDxmlNA/exec';

/* ====== helpers ====== */
const $ = id => document.getElementById(id);
/* ====== outline icons (glass style) ====== */
const ICONS = {
  camera: '<path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/>',
  stop: '<rect x="6" y="6" width="12" height="12" rx="2.5"/>',
  undo: '<polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/>',
  repeat: '<polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/>',
  search: '<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>',
  upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>',
  download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>',
  package: '<line x1="16.5" y1="9.4" x2="7.5" y2="4.21"/><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/>',
  hash: '<line x1="4" y1="9" x2="20" y2="9"/><line x1="4" y1="15" x2="20" y2="15"/><line x1="10" y1="3" x2="8" y2="21"/><line x1="16" y1="3" x2="14" y2="21"/>',
  sun: '<circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>',
  moon: '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>',
  vol: '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>',
  volx: '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/>',
  send: '<line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>',
  copy: '<rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
  edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>',
  ban: '<circle cx="12" cy="12" r="10"/><line x1="4.93" y1="4.93" x2="19.07" y2="19.07"/>',
  plus: '<line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>',
  refresh: '<polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/>',
  zap: '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',
  eye: '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>',
  chart: '<line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/>',
  alert: '<path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>'
};
const ic = n => '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">' + (ICONS[n] || '') + '</svg>';
const LS = {
  get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
};
function expired() {
  token = ''; emp = ''; stopCam();
  cat = null; LS.set('cat', null); resMap = {};
  ['main', 'pick', 'rem', 'sup', 'stkUp', 'dly', 'supDly', 'srch', 'brSel'].forEach(i => $(i).classList.add('hide'));
  $('login').classList.remove('hide');
  $('loginMsg').textContent = 'الجلسة انتهت. سجّل دخول تاني';
  autoLogin();
}
async function apiPost(body) {
  if (token) body.token = token;
  const r = await (await fetch(API_URL, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(body) })).json();
  if (r && r.error === 'SESSION') expired();
  return r;
}
async function apiRead(body) {
  // قراءة محمية: التوكن وPIN الأدمن بيتبعتوا في body الـ POST مش في الـ URL
  if (token) body.token = token;
  if (adminPin) body.pin = adminPin;
  if (adminPin) body.branch = adminBranch; else if (role === 'supervisor' && supBranch) body.branch = supBranch;
  const r = await (await fetch(API_URL, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(body) })).json();
  if (r && r.error === 'SESSION') expired();
  return r;
}

/* ====== state ====== */
let emp = '', token = '', resMap = {};
let role = '', branchCode = '', branchName = '', supBranch = '', branchesList = [];
let mode = 'code'; // auto: the app detects code vs serial by itself
let qty = 1, keepQty = false;
let cat = LS.get('cat', null);
let myRules = LS.get('myRules', []);
let myBrands = LS.get('myBrands', {});
let queue = LS.get('queue', []);
let undoQ = LS.get('undoQ', []);
let seenSerials = LS.get('seenSerials', {});
let recent = [];
let sending = false, lastScan = null, linkMode = null, lastSug = null;

const STATUS = {
  'OK': ['تمام', ''],
  'Not in system': ['مش موجود في السيستم', 'bad'],
  'Out of scope': ['خارج الجرد (مش مجدول أو مستلزمات تشغيل)', 'warn'],
  'Other category': ['من كاتيجوري أو براند غير اللي اخترته (اتحسب)', 'warn'],
  'Not today': ['مش من جرد النهارده (اتحسب)', 'warn'],
  'Duplicate serial': ['سيريال متكرر (اتسكن قبل كده)', 'warn'],
  'Needs serial': ['الصنف ده بسيريال: اسكان السيريال', 'warn'],
  'Excess': ['منتج زائد: ما اتعدش، خليه على جنب لحد المراجعة', 'bad'],
  'Dismissed': ['زيادة مستبعدة', 'warn'],
  'Approved': ['زيادة معتمدة', '']
};

/* ====== catalog ====== */
const DAYS = ['Sat', 'Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
const ADM_DAYS = DAYS.concat(['Daily']);
const DAY_AR = { Week: 'الأسبوع كله', Sat: 'السبت', Sun: 'الأحد', Mon: 'الاثنين', Tue: 'الثلاثاء', Wed: 'الأربعاء', Thu: 'الخميس', Fri: 'الجمعة', All: 'كل الأيام', Daily: 'يومي' };
const catLabel = c => c === '(No category)' ? 'بدون كاتيجوري' : c;
const icName = id => id + (cat && cat.icNames && cat.icNames[id] ? ' ' + cat.icNames[id] : '');
const ruleKey = r => r.ic + '|' + r.c8 + '|' + (r.kw || '*');
const ruleLabel = r => (r.ic === '*' ? '' : icName(r.ic) + ' · ') + (r.c8 === '*' ? 'كل الأصناف' : catLabel(r.c8)) + (r.kw && r.kw !== '*' ? ' · ' + r.kw : '');
const inRules = (rules, it) => rules.some(r => (r.ic === '*' || r.ic === it.n) && (r.c8 === '*' || r.c8 === it.c) &&
  (!r.kw || r.kw === '*' || it.d.toUpperCase().indexOf(r.kw.toUpperCase()) >= 0));

function isValidCat(c) {
  return c && Array.isArray(c.rules) && Array.isArray(c.items) && Array.isArray(c.ics) && Array.isArray(c.classes);
}

function indexCat(c) {
  if (!isValidCat(c)) return null;
  c.byId = {}; c.bySerial = {};
  c.items.forEach(it => {
    c.byId[it.i.toUpperCase()] = it;
    it.s.forEach(s => {
      const ent = { item: it, s: s };
      c.bySerial[s.toUpperCase()] = ent;
      s.split(' - ').forEach(p => { p = p.trim().toUpperCase(); if (p && !c.bySerial[p]) c.bySerial[p] = ent; });
    });
  });
  return c;
}

function saveCat() { const o = Object.assign({}, cat); delete o.byId; delete o.bySerial; LS.set('cat', o); }

async function loadCatalog() {
  try {
    const c = await apiRead({ action: 'catalog', since: isValidCat(cat) && cat.ver ? cat.ver : '' });
    if (c && c.ok && !c.same && isValidCat(c)) { cat = c; LS.set('cat', c); }
  } catch (e) { /* offline: use cached */ }
  if (isValidCat(cat)) {
    if (!cat.byId) indexCat(cat);
  } else {
    cat = null;
  }
  renderScope();
}

function renderScope() {
  if (!isValidCat(cat)) { $('scopeLbl').textContent = 'مفيش بيانات: اتأكد من النت'; return; }
  const sel = cat.rules.filter(r => myRules.indexOf(ruleKey(r)) >= 0);
  $('scopeLbl').textContent = (cat.mode === 'full' ? 'جرد شامل' : 'جرد ' + (DAY_AR[cat.day] || '')) + ': ' + (sel.length ? sel : cat.rules).map(ruleLabelB).join('، ');
}

/* ====== resolve ====== */
function resolve(type, value) {
  const key = value.trim().toUpperCase();
  let item = null, ser = null;
  if (type === 'serial') { ser = cat.bySerial[key]; if (!ser) item = cat.byId[key]; }
  else { item = cat.byId[key]; if (!item) ser = cat.bySerial[key]; }
  if (!ser && !item && cat.links && cat.links[key]) ser = cat.bySerial[cat.links[key]];
  if (ser) item = ser.item;
  if (!item) return { status: 'Not in system' };
  const r = { item, serial: ser ? ser.s : '', status: 'OK', qty: 1 };
  if (ser) {
    if (seenSerials[ser.s.toUpperCase()]) { r.status = 'Duplicate serial'; r.qty = 0; }
  } else if (item.s.length) { r.status = 'Needs serial'; r.qty = 0; }
  if (r.status === 'OK') {
    if (!item.y) r.status = 'Out of scope';
    else if (!inRules(cat.rules, item)) r.status = 'Not today';
    else {
      if (!mineOk(item)) r.status = 'Other category';
    }
  }
  return r;
}

/* ====== progress (per category) ====== */
let srvDone = {}, localDone = {}, progAt = '', progT = null, remKeys = [], rcMap = {};
let qtyNow = {};   // counted qty per non-serial item (server total at last refresh + this phone's unsent scans): used to warn about excess instantly
const isDone = k => {   // صنف من غير سيريال: يخلص لما العدد يوصل كمية السيستم
  if (k.charAt(k.length - 1) === '|') {
    const id = k.slice(0, -1), it = cat && cat.byId && cat.byId[id];
    if (it && it.o > 0) return (qtyNow[id] || 0) >= it.o;
  }
  return !!(srvDone[k] || localDone[k]);
};
/* تجميع الوحدات بالكود: الصنف بسيريال يخلص من أول جهاز (والباقي بيظهر كقطع ناقصة) */
function codesOf(units) {
  const m = new Map(), seen = {};
  units.forEach(x => {
    if (seen[x.k]) return; seen[x.k] = 1;
    let c = m.get(x.it.i);
    if (!c) { c = { it: x.it, units: [], total: 0, done: 0 }; m.set(x.it.i, c); }
    c.units.push(x);
    if (x.s) { c.total++; if (isDone(x.k)) c.done++; }
    else {
      const id = x.it.i.toUpperCase(), o = x.it.o > 0 ? x.it.o : 1;
      c.total += o; c.done += x.it.o > 0 ? Math.min(o, qtyNow[id] || 0) : (isDone(x.k) ? 1 : 0);
    }
  });
  const out = Array.from(m.values());
  out.forEach(c => { c.ok = c.units[0].s ? c.done > 0 : c.done >= c.total; });
  return out;
}
function statsOf(units) {
  const l = codesOf(units);
  return { total: l.length, done: l.filter(c => c.ok).length, left: l.reduce((a, c) => a + c.total - c.done, 0) };
}
const selRules = () => { const s = cat.rules.filter(r => myRules.indexOf(ruleKey(r)) >= 0); return s.length ? s : cat.rules; };
let unitCache = {}, unitCacheFor = null;
function unitsFull(r) {
  if (unitCacheFor !== cat) { unitCache = {}; unitCacheFor = cat; }
  const k = ruleKey(r);
  return unitCache[k] || (unitCache[k] = unitsCompute(r));
}
const brandsOfRule = r => myBrands[ruleKey(r)] || [];
const brandOk = (r, it) => { const b = brandsOfRule(r); return !b.length || b.indexOf(brandOf(it)) >= 0; };
function unitsOf(r) { const u = unitsFull(r), b = brandsOfRule(r); return b.length ? u.filter(x => b.indexOf(brandOf(x.it)) >= 0) : u; }
const mineOk = it => { const mine = cat.rules.filter(x => myRules.indexOf(ruleKey(x)) >= 0); return !mine.length || mine.some(r => inRules([r], it) && brandOk(r, it)); };
function ruleLabelB(r) {
  const b = brandsOfRule(r);
  return ruleLabel(r) + (b.length ? ' · 🏷 ' + b.slice(0, 2).join('، ') + (b.length > 2 ? ' +' + (b.length - 2) : '') : '');
}
function unitsCompute(r) {
  const out = [];
  cat.items.forEach(it => {
    if (!it.y || !inRules([r], it)) return;
    if (it.s.length) it.s.forEach(s => out.push({ it, s, k: it.i.toUpperCase() + '|' + s.toUpperCase() }));
    else if (it.o === undefined || it.o > 0) out.push({ it, s: '', k: it.i.toUpperCase() + '|' });
  });
  return out;
}
function progOf(r) { return statsOf(unitsOf(r)); }
const allUnits = rules => [].concat.apply([], rules.map(unitsOf));
function lookupKey(type, value) {
  const key = value.trim().toUpperCase();
  let item = null, ser = null;
  if (type === 'serial') { ser = cat.bySerial[key]; if (!ser) item = cat.byId[key]; }
  else { item = cat.byId[key]; if (!item) ser = cat.bySerial[key]; }
  if (!ser && !item && cat.links && cat.links[key]) ser = cat.bySerial[cat.links[key]];
  if (ser) item = ser.item;
  if (!item || (!ser && item.s.length)) return null;
  return item.i.toUpperCase() + '|' + (ser ? ser.s.toUpperCase() : '');
}
// السيريالات اللي اتشالت من السيرفر (تجاهل / إعادة جرد) تتشال من ذاكرة الجهاز عشان تقدر تتعد تاني
function reconcileSeen() {
  const srv = {}, pend = {}, now = Date.now(); let ch = false;
  Object.keys(srvDone).forEach(k => { srv[k.split('|')[1] || ''] = 1; });
  queue.forEach(q => { pend[String(q.value).toUpperCase()] = 1; });
  Object.keys(seenSerials).forEach(s => { if (!srv[s] && !pend[s] && now - (Number(seenSerials[s]) || 0) > 90000) { delete seenSerials[s]; ch = true; } });
  if (ch) LS.set('seenSerials', seenSerials);
}
async function loadProgress() {
  if (!isValidCat(cat)) return;
  try {
    const p = await apiRead({ action: 'progress' });
    if (p && p.ok && Array.isArray(p.keys)) { srvDone = {}; p.keys.forEach(k => { srvDone[k] = 1; }); qtyNow = Object.assign({}, p.qs || {}); progAt = p.at || ''; if (p.res) resMap = p.res; rcMap = p.rc || {}; reconcileSeen(); }
  } catch (e) { /* offline: keep what we have */ }
  localDone = {};
  queue.forEach(q => { const k = lookupKey(q.type, q.value); if (k) localDone[k] = 1; });
  queue.forEach(q => {   // scans not yet acknowledged by the server count toward the running total too
    if (q.x || q.type === 'serial') return;
    const r = resolve(q.type, q.value);
    if (r.item && !r.serial && ['OK', 'Not today', 'Other category'].indexOf(r.status) >= 0) { const k = r.item.i.toUpperCase(); qtyNow[k] = (qtyNow[k] || 0) + (Number(q.qty) || 1); }
  });
  renderProgAll();
}
function scheduleProg() { clearTimeout(progT); progT = setTimeout(loadProgress, 2500); }
function renderPickList() {
  $('pickList').innerHTML = cat.rules.map(r => {
    const p = progOf(r), fin = p.total > 0 && p.done >= p.total;
    const nBr = brandCount(r), key = ruleKey(r), own = resMap[key];
    return '<div class="rule' + (myRules.indexOf(key) >= 0 ? ' on' : '') + (fin ? ' done' : '') + '" data-k="' + esc(key) + '">' +
      '<span>' + (p.total ? (fin ? '✅ ' : '⏳ ') : '➖ ') + esc(ruleLabelB(r)) + '</span><b>' + p.done + ' / ' + p.total + '</b>' +
      (own ? '<span class="lock">🔒 ' + esc(own) + (own === emp ? ' (أنت)' : '') + '</span>' : '') +
      '<div class="pbar"><i style="width:' + (p.total ? Math.round(p.done * 100 / p.total) : 0) + '%"></i></div>' +
      '<button class="remBtn" data-res="' + esc(key) + '">' + (own === emp ? 'فك الحجز' : 'احجز') + '</button>' +
      (nBr > 1 ? '<button class="remBtn" data-br="' + esc(ruleKey(r)) + '">🏷 البراند (' + (brandsOfRule(r).length || 'الكل') + ')</button>' : '') +
      (p.total ? '<button class="remBtn" data-rem="' + esc(ruleKey(r)) + '">' + (p.left ? 'المتبقي (' + (p.total - p.done) + ' كود · ' + p.left + ' قطعة)' : 'القايمة') + '</button>' : '') + '</div>';
  }).join('');
}
function renderProgBox() {
  const s = statsOf(allUnits(selRules())), p = s.total ? Math.round(s.done * 100 / s.total) : 0, left = s.total - s.done;
  $('progBox').innerHTML = '<div class="ovr"><div class="t"><span>خلصت <b>' + s.done + '</b> من ' + s.total + ' كود</span><span>عدّيت النهارده: <b>' + myCount() + '</b></span></div><div class="pbar"><i style="width:' + p + '%"></i></div></div>' +
    '<div class="row"><button class="pri" id="remBtnMain">' + (left ? 'فاضل ' + left + ' كود · افتح القايمة' : s.left ? '✅ خلصت الأكواد · فاضل ' + s.left + ' قطعة' : 'خلصت كل الأصناف ✅') + '</button></div>';
}
/* ====== قايمة الجرد: المتبقي / اللي اتعد، وتشيك بوكس للايف ديمو ====== */
const DEMO_IC = '11';
let remView = 'left';
let ticks = LS.get('ticks', {});   // k -> علامات الموظف على الجهاز ده (عشان يقدر يلغيها)
const myTicks = k => (ticks[k] || []).filter(t => t.emp === emp && Date.now() - t.ts < 7 * 86400000);
function dropTick(id) { Object.keys(ticks).forEach(k => { ticks[k] = ticks[k].filter(t => t.id !== id); if (!ticks[k].length) delete ticks[k]; }); LS.set('ticks', ticks); }
function codeCard(c) {
  const it = c.it, demo = it.n === DEMO_IC, serial = !!c.units[0].s, miss = c.total - c.done;
  const tag = rcMap[it.i.toUpperCase()] ? ' <span class="tag warn">إعادة جرد</span>' : miss && c.ok ? ' <span class="tag warn">الكود خلص · فاضل ' + miss + '</span>' : !miss ? ' <span class="tag ok">كامل</span>' : '';
  let body = '';
  if (demo) {
    const box = (k, s, on, label) => '<label class="ck"><input type="checkbox" data-ck="' + esc(k) + '" data-s="' + esc(s) + '"' + (on ? ' checked' : '') + (on && !myTicks(k).length ? ' disabled' : '') + '><span>' + label + '</span></label>';
    if (serial) body = c.units.map((x, i) => box(x.k, x.s, isDone(x.k), 'جهاز ' + (i + 1) + ' <small dir="ltr">' + esc(x.s) + '</small>')).join('');
    else for (let i = 0; i < Math.min(c.total, 30); i++) body += box(c.units[0].k, '', i < c.done, 'قطعة ' + (i + 1));
  } else if (serial) {
    body = c.units.filter(x => isDone(x.k) === (remView === 'done')).map(x => '<div class="m">سيريال: ' + esc(x.s) + '</div>').join('');
  }
  return '<div class="it ' + (miss ? 'warn' : '') + '"><div class="v">' + esc(it.d) + tag + '</div><div class="m">' + esc(it.i) + ' · اتعد ' + c.done + ' من ' + c.total + '</div>' + body + '</div>';
}
function renderRem() {
  const rules = cat.rules.filter(r => remKeys.indexOf(ruleKey(r)) >= 0);
  const all = codesOf(allUnits(rules)), q = $('remSearch').value.trim().toUpperCase();
  const left = all.filter(c => c.done < c.total), done = all.filter(c => c.done > 0);
  const list = (remView === 'left' ? left : done)
    .filter(c => !q || (c.it.d + ' ' + c.it.i + ' ' + c.it.s.join(' ') + ' ' + (c.it.b || '')).toUpperCase().indexOf(q) >= 0)
    .sort((a, b) => (remByBrand ? brandOf(a.it).localeCompare(brandOf(b.it)) : 0) || a.it.d.localeCompare(b.it.d));
  $('remGroup').textContent = remByBrand ? 'بدون تجميع' : 'تجميع بالبراند';
  $('remTitle').textContent = rules.length === 1 ? ruleLabelB(rules[0]) : 'قايمة الجرد';
  $('remTabs').innerHTML = [['left', 'المتبقي (' + left.length + ')'], ['done', 'اللي اتعد (' + done.length + ')']].map(t => '<span class="chip' + (remView === t[0] ? ' on' : '') + '" data-rv="' + t[0] + '">' + t[1] + '</span>').join('');
  $('remNote').textContent = 'فاضل ' + all.reduce((a, c) => a + c.total - c.done, 0) + ' قطعة · آخر تحديث من الشيت: ' + (progAt || '—');
  const MAX = 200;
  $('remList').innerHTML = list.length ? remRows(list.slice(0, MAX)) + (list.length > MAX ? '<p class="note">ظاهر أول ' + MAX + ' من ' + list.length + '، استخدم البحث.</p>' : '')
    : '<p class="note">' + (q ? 'مفيش نتايج للبحث.' : remView === 'left' ? 'خلصت كل الأصناف ✅' : 'لسه ما اتعدش حاجة.') + '</p>';
}
function tick(k, serial) {
  const it = cat.byId[k.split('|')[0]]; if (!it) return;
  const m = mode; linkMode = null; mode = serial ? 'serial' : 'code';
  try { handleScan(serial || it.i, 1, true); } finally { mode = m; }
  renderRem();
}
function untick(k, serial) {
  const t = myTicks(k).pop(); if (!t) return;
  const sent = queue.find(q => q.id === t.id);
  if (sent && !sending) { queue = queue.filter(q => q.id !== t.id); LS.set('queue', queue); }
  if (!sent || sending || sent.tried) { undoQ.push(t.id); LS.set('undoQ', undoQ); }
  if (serial) { delete seenSerials[serial.toUpperCase()]; LS.set('seenSerials', seenSerials); delete localDone[k]; delete srvDone[k]; }
  else { const id = k.split('|')[0]; qtyNow[id] = Math.max(0, (qtyNow[id] || 0) - 1); }
  recent = recent.filter(x => x.id !== t.id); addCount(-1); dropTick(t.id);
  renderList(); renderProgAll(); flush();
}
$('remList').addEventListener('change', e => {
  const c = e.target.closest('[data-ck]'); if (!c) return;
  (c.checked ? tick : untick)(c.dataset.ck, c.dataset.s);
});
$('remTabs').addEventListener('click', e => { const c = e.target.closest('[data-rv]'); if (c) { remView = c.dataset.rv; renderRem(); } });
function openRem(keys) { remKeys = keys; remView = 'left'; $('remSearch').value = ''; $('rem').classList.remove('hide'); renderRem(); }
function renderProgAll() {
  if (!isValidCat(cat)) return;
  if (!$('pick').classList.contains('hide')) { renderPickList(); renderTasks(); }
  if (!$('main').classList.contains('hide')) { renderProgBox(); checkComplete(); }
  if (!$('rem').classList.contains('hide')) renderRem();
}
$('progBox').addEventListener('click', e => { if (e.target.closest('#remBtnMain') && isValidCat(cat)) openRem(selRules().map(ruleKey)); });
$('remSearch').addEventListener('input', renderRem);
$('remRefresh').onclick = loadProgress;
$('remClose').onclick = () => $('rem').classList.add('hide');
setInterval(() => { if (emp && navigator.onLine && isValidCat(cat)) loadProgress(); }, 60000);

/* ====== overall progress, personal counter, completion alert ====== */
function overall() { const s = statsOf([].concat.apply([], cat.rules.map(unitsFull))); return { t: s.total, d: s.done }; }
const todayStr = () => { const d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); };
function myCount() { const c = LS.get('myCnt', null); return c && c.emp === emp && c.d === todayStr() ? c.n : 0; }
function addCount(n) { if (n) LS.set('myCnt', { emp, d: todayStr(), n: Math.max(0, myCount() + n) }); }
let announced = null;
function toast(m) { const t = $('toast'); t.textContent = m; t.classList.remove('hide'); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.add('hide'), 5000); }
function fanfare() { [[660, 0], [880, 150], [1175, 300]].forEach(a => setTimeout(() => beep(a[0], 170), a[1])); }
function celebrate(r) {
  const n = statsOf(allUnits(r === 'all' ? selRules() : [r])).left;
  toast((r === 'all' ? '🎉 خلصت أكواد كل التصنيفات المختارة' : '✅ خلّصت أكواد: ' + ruleLabelB(r)) + (n ? ' · ⚠ فاضل ' + n + ' قطعة' : ''));
  fanfare(); if (navigator.vibrate) navigator.vibrate([120, 60, 120, 60, 240]);
}
function checkComplete() {
  if (!isValidCat(cat) || $('main').classList.contains('hide')) return;
  const fin = {}; let all = true, any = false;
  selRules().forEach(r => { const p = progOf(r); if (p.total > 0) { any = true; if (p.done >= p.total) fin[ruleKey(r)] = r; else all = false; } });
  if (announced === null) { announced = {}; Object.keys(fin).forEach(k => { announced[k] = 1; }); return; }
  const fresh = Object.keys(fin).filter(k => !announced[k]);
  Object.keys(announced).forEach(k => { if (!fin[k]) delete announced[k]; });
  fresh.forEach(k => { announced[k] = 1; });
  if (fresh.length) celebrate(all && any ? 'all' : fin[fresh[0]]);
}
/* ====== theme ====== */
function applyTheme() {
  const l = LS.get('light', false), t = l ? ic('moon') + 'وضع داكن' : ic('sun') + 'وضع فاتح';
  document.documentElement.classList.toggle('light', l);
  $('themeBtn').innerHTML = t; $('themeBtn0').innerHTML = t;
  const m = document.querySelector('meta[name=theme-color]'); if (m) m.content = l ? '#f1f6f9' : '#0d141c';
}
function flipTheme(e) { if (e) e.preventDefault(); LS.set('light', !LS.get('light', false)); applyTheme(); }
$('themeBtn').onclick = flipTheme; $('themeBtn0').onclick = flipTheme;
/* ====== remaining grouped by brand ====== */
let remByBrand = LS.get('remByBrand', false);
const brandOf = it => (it.b && String(it.b).trim()) || 'بدون براند';
function remRows(l) {
  if (!remByBrand) return l.map(codeCard).join('');
  const cnt = {}; l.forEach(c => { const b = brandOf(c.it); cnt[b] = (cnt[b] || 0) + 1; });
  let out = '', cur = null;
  l.forEach(c => { const b = brandOf(c.it); if (b !== cur) { cur = b; out += '<div class="sub">' + esc(b) + ' (' + cnt[b] + ')</div>'; } out += codeCard(c); });
  return out;
}
$('remGroup').onclick = () => { remByBrand = !remByBrand; LS.set('remByBrand', remByBrand); renderRem(); };

/* ====== feedback: sound / vibration / flash ====== */
let actx = null, soundOn = LS.get('soundOn', true);
function unlockAudio() {
  try { actx = actx || new (window.AudioContext || window.webkitAudioContext)(); if (actx.state === 'suspended') actx.resume(); } catch (e) {}
}
document.addEventListener('pointerdown', unlockAudio, { passive: true });
function tone(f, st, d, type, vol) {
  try {
    unlockAudio();
    const t = actx.currentTime + st, o = actx.createOscillator(), g = actx.createGain();
    o.type = type || 'sine'; o.frequency.value = f;
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol || 0.5, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
    o.connect(g); g.connect(actx.destination); o.start(t); o.stop(t + d + 0.02);
  } catch (e) {}
}
function beep(freq, ms) { if (soundOn) tone(freq, 0, ms / 1000, 'sine', 0.5); }
const SND = {
  '': () => { tone(988, 0, 0.08, 'sine', 0.55); tone(1319, 0.09, 0.16, 'sine', 0.55); },          // صح: دينج صاعد
  warn: () => { tone(600, 0, 0.15, 'triangle', 0.7); tone(600, 0.22, 0.15, 'triangle', 0.7); },   // تنبيه: بيبين متوسطين
  bad: () => { tone(170, 0, 0.55, 'sawtooth', 0.4); }                                              // غلط: صوت خشن واطي
};
function feedback(kind) {
  const f = $('flash');
  f.style.background = kind === 'bad' ? '#dc2626' : kind === 'warn' ? '#d97706' : '#16a34a';
  f.textContent = kind === '' ? '✓' : kind === 'bad' ? '✕' : '!';
  f.style.opacity = .55; setTimeout(() => f.style.opacity = 0, 450);
  if (navigator.vibrate) navigator.vibrate(kind === '' ? 40 : kind === 'bad' ? [200, 80, 200] : [80, 60, 80]);
  if (soundOn) (SND[kind] || SND[''])();
}
function renderSnd() {
  $('sndBtn').innerHTML = soundOn ? ic('vol') + 'الصوت شغال' : ic('volx') + 'الصوت مقفول';
  $('sndBtn').classList.toggle('on', soundOn);
}
$('sndBtn').onclick = () => { soundOn = !soundOn; LS.set('soundOn', soundOn); renderSnd(); if (soundOn) SND[''](); };
renderSnd();

/* ====== excess-item alert (big message in the middle, auto-hides, with a warning sound) ====== */
SND.over = () => { tone(880, 0, 0.12, 'square', 0.55); tone(660, 0.16, 0.12, 'square', 0.55); tone(440, 0.32, 0.3, 'square', 0.55); };
let overT = null;
function showOver(title, txt, withSound) {
  const b = $('overBox');
  $('overTitle').textContent = title; $('overTxt').textContent = txt || '';
  b.querySelector('.ob-ic').innerHTML = ic('alert');
  b.classList.remove('hide'); b.style.animation = 'none'; void b.offsetWidth; b.style.animation = '';
  if (withSound) { if (soundOn) SND.over(); if (navigator.vibrate) navigator.vibrate([120, 70, 120, 70, 220]); }
  clearTimeout(overT); overT = setTimeout(() => b.classList.add('hide'), 4000);
}

/* ====== scanning ====== */
function handleScan(value, qOverride, chk) {
  value = String(value || '').trim();
  if (!value || !isValidCat(cat)) return;
  if (linkMode) { doLink(value); return; }
  const q = qOverride || qty;
  const r = resolve(mode, value);
  let pred = false;   // instant excess check: counted so far + this scan > system qty
  if (r.item && !r.serial && r.item.o !== undefined && ['OK', 'Not today', 'Other category'].indexOf(r.status) >= 0) {
    const k = r.item.i.toUpperCase();
    if ((qtyNow[k] || 0) + q > Number(r.item.o)) { r.status = 'Excess'; pred = true; }
    else qtyNow[k] = (qtyNow[k] || 0) + q;
  }
  const id = Date.now() + '-' + Math.random().toString(36).slice(2, 7);
  const finalQty = r.status === 'Duplicate serial' || r.status === 'Needs serial' || r.status === 'Excess' ? 0 : (r.serial ? 1 : q);
  addCount(finalQty);
  const type = r.serial ? 'serial' : mode;
  const entry = { id, ts: Date.now(), type, value, qty: q, emp };
  if (pred) entry.x = 1;
  if (chk && r.item && finalQty > 0) {
    entry.chk = 1;
    const tk = r.item.i.toUpperCase() + '|' + (r.serial ? r.serial.toUpperCase() : '');
    (ticks[tk] = ticks[tk] || []).push({ id, emp, ts: Date.now() }); LS.set('ticks', ticks);
  }
  queue.push(entry); LS.set('queue', queue);
  if (r.serial && r.status !== 'Duplicate serial') { seenSerials[r.serial.toUpperCase()] = Date.now(); LS.set('seenSerials', seenSerials); }
  const kind = STATUS[r.status][1];
  feedback(kind);
  const row = { id, serial: r.serial || '', value, desc: r.item ? r.item.d : '', qty: finalQty, status: r.status, kind, wait: true, mode, inv: r.item ? r.item.i : '', held: pred ? q : 0 };
  if (r.item && finalQty > 0) { row.key = r.item.i.toUpperCase() + '|' + (r.serial ? r.serial.toUpperCase() : ''); localDone[row.key] = 1; }
  renderProgAll();
  recent.unshift(row); if (recent.length > 40) recent.pop();
  lastScan = { value, type };
  showRes(row, r);
  if (pred) { row.warned = true; showOver('منتج زائد، ما اتعدش', (row.desc || value) + ' · × ' + q, true); }
  if (r.status === 'Not in system') { showLinkOptions(row, value); showOver('منتج مش على السيستم', value, false); }
  renderList();
  if (!keepQty) { qty = 1; renderQty(); }
  flush();
}
function showRes(row, r) {
  const col = row.kind === 'bad' ? '#dc2626' : row.kind === 'warn' ? '#d97706' : '#16a34a';
  $('res').style.borderInlineStart = '6px solid ' + col;
  $('res').innerHTML = '<b>' + esc(row.value) + '</b> × ' + (row.status === 'Excess' ? (row.held || 0) + ' (ما اتعدش)' : row.qty) +
    '<small>' + esc(row.desc || '') + (r.serial ? ' · ' + esc(r.serial) : '') + '</small>' +
    '<small style="color:' + col + '">' + STATUS[row.status][0] + '</small>';
}
function suggestSerial(v) {
  v = v.trim();
  if (!/^\d{15}$/.test(v)) return null;
  const b = Number(v.slice(0, 14));
  for (const k in cat.bySerial) {
    if (k.length === 15 && /^\d+$/.test(k) && Math.abs(Number(k.slice(0, 14)) - b) === 1) return cat.bySerial[k];
  }
  return null;
}
function showLinkOptions(row, value) {
  linkMode = null; lastSug = suggestSerial(value);
  window.lastNF = { id: row.id, value };
  let h = '';
  if (lastSug) h += '<div class="row lnkrow"><button class="pri" data-lnk="sug">هو IMEI تاني لـ ' + esc(lastSug.item.d.slice(0, 30)) + '؟ اربطه</button></div>';
  h += '<div class="row lnkrow"><button data-lnk="man">سيريال تاني لجهاز موجود (ربط)</button></div>' +
       '<div class="row lnkrow"><button data-lnk="no">قطعة زيادة / سيريال غلط (سيبه)</button></div>';
  $('res').insertAdjacentHTML('beforeend', h);
}
async function doLink(target) {
  const t = cat.bySerial[target.trim().toUpperCase()];
  if (!t) {
    feedback('bad');
    $('res').innerHTML = '<b>السيريال ده مش مسجل على السيستم</b><small>اسكان السيريال المسجّل للجهاز</small><div class="row lnkrow"><button data-lnk="cancel">إلغاء الربط</button></div>';
    return;
  }
  const m = linkMode; linkMode = null;
  $('res').innerHTML = '<span class="note">جاري الربط...</span>';
  for (let i = 0; i < 20 && queue.some(q => q.id === m.id); i++) { await flush(); await new Promise(r => setTimeout(r, 400)); }
  try {
    const r = await apiPost({ action: 'link', emp, alias: m.value, serial: t.s });
    if (!r.ok) throw new Error(r.error);
    cat.links = cat.links || {}; cat.links[m.value.toUpperCase()] = t.s.toUpperCase(); saveCat();
    const dup = !!seenSerials[t.s.toUpperCase()];
    seenSerials[t.s.toUpperCase()] = Date.now(); LS.set('seenSerials', seenSerials);
    localDone[t.item.i.toUpperCase() + '|' + t.s.toUpperCase()] = 1; renderProgAll();
    const row = recent.find(x => x.id === m.id);
    if (row) { row.status = dup ? 'Duplicate serial' : 'OK'; row.kind = dup ? 'warn' : ''; addCount((dup ? 0 : 1) - row.qty); row.qty = dup ? 0 : 1; row.desc = t.item.d; renderList(); }
    feedback(dup ? 'warn' : '');
    $('res').innerHTML = '<b>اتربط ✓</b><small>' + esc(m.value) + ' ← ' + esc(t.s) + '</small><small>' + esc(t.item.d) + (dup ? ' · الجهاز ده اتعد قبل كده (مش هيتعد تاني)' : ' · اتحسب 1') + '</small>';
  } catch (e) { feedback('bad'); $('res').innerHTML = '<span class="note">فشل الربط: ' + esc(e.message) + '</span>'; }
}
$('res').addEventListener('click', e => {
  const b = e.target.closest('[data-lnk]'); if (!b) return;
  const a = b.dataset.lnk;
  if (a === 'sug') { linkMode = window.lastNF; doLink(lastSug.s); }
  else if (a === 'man') { linkMode = window.lastNF; $('res').innerHTML = '<b>اسكان السيريال المسجّل على السيستم لنفس الجهاز</b><div class="row lnkrow"><button data-lnk="cancel">إلغاء الربط</button></div>'; }
  else if (a === 'cancel') { linkMode = null; $('res').innerHTML = '<span class="note">اتلغى الربط</span>'; }
  else if (a === 'no') { $('res').querySelectorAll('.lnkrow').forEach(x => x.remove()); }
});

function esc(s) { return String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }
function renderList() {
  $('list').innerHTML = recent.map(r =>
    '<div class="it ' + r.kind + (r.wait ? ' wait' : '') + '"><div class="v">' + esc(r.value) + ' × ' + (r.status === 'Excess' ? (r.held || r.qty || 0) + ' (ما اتعدش)' : r.qty) + '</div>' +
    '<div class="m">' + esc(r.desc) + '</div><div class="m">' + STATUS[r.status][0] + (r.over ? ' · ⚠ زيادة عن السيستم' : '') + (r.wait ? ' · في انتظار الإرسال' : ' · اتبعت ✓') + '</div></div>').join('');
  const pend = queue.length + undoQ.length;
  $('syncLbl').textContent = pend ? 'في الانتظار: ' + pend : 'متزامن ✓';
}

/* ====== sending ====== */
function undoLast() {
  const row = recent.find(x => !x.undone);
  if (!row) return;
  row.undone = true;
  dropTick(row.id);
  if (row.qty > 0) addCount(-row.qty);
  if (row.qty > 0 && row.inv && !row.serial) { const k = row.inv.toUpperCase(); qtyNow[k] = Math.max(0, (qtyNow[k] || 0) - row.qty); }
  if (row.key && !recent.some(x => x !== row && x.key === row.key)) { delete localDone[row.key]; delete srvDone[row.key]; renderProgAll(); }
  recent = recent.filter(x => x !== row);
  if (row.serial) { delete seenSerials[row.serial.toUpperCase()]; LS.set('seenSerials', seenSerials); }
  const inQ = queue.some(q => q.id === row.id);
  const tried = queue.some(q => q.id === row.id && q.tried);   // اتبعت قبل كده والرد ما وصلش: ممكن يكون اتسجل على السيرفر
  if (inQ && !sending) { queue = queue.filter(q => q.id !== row.id); LS.set('queue', queue); }
  if (!inQ || sending || tried) { undoQ.push(row.id); LS.set('undoQ', undoQ); }
  $('res').innerHTML = '<span class="note">اتلغى آخر سكان: ' + esc(row.value) + '</span>';
  if (navigator.vibrate) navigator.vibrate(40);
  renderList(); flush();
}
async function flush() {
  const mine = queue.filter(q => (q.emp || emp) === emp);
  if (sending || !emp || (!mine.length && !undoQ.length)) return;
  sending = true;
  const batch = mine.slice(0, 40);
  try {
    if (batch.length) {
      batch.forEach(q => { q.tried = 1; }); LS.set('queue', queue);
      const r = await apiPost({ action: 'scan', emp, scans: batch });
      if (!r.ok) throw new Error(r.error || 'error');
      const done = {};
      r.results.forEach(x => { done[x.id] = x; });
      queue = queue.filter(q => !done[q.id] && !batch.some(b => b.id === q.id));
      LS.set('queue', queue);
      recent.forEach(row => {
        const x = done[row.id];
        if (x) {
          row.wait = false;
          if (row.inv && !row.serial) {   // keep the running total in step with the server's final decision
            const k = row.inv.toUpperCase(), wasEx = row.status === 'Excess', nowEx = x.status === 'Excess';
            if (!wasEx && nowEx) qtyNow[k] = Math.max(0, (qtyNow[k] || 0) - row.qty);
            else if (wasEx && !nowEx && x.qty > 0) qtyNow[k] = (qtyNow[k] || 0) + x.qty;
          }
          if (x.status !== row.status && !(row.status === 'Other category' && x.status === 'OK')) { row.status = x.status; row.kind = STATUS[x.status] ? STATUS[x.status][1] : 'warn'; addCount(x.qty - row.qty); row.qty = x.qty; }
          if (x.status === 'Excess') { row.held = x.held || 0; row.desc = row.desc || x.desc || ''; if (row.key && !srvDone[row.key]) delete localDone[row.key]; }
          if (x.over) { row.over = true; if (!row.kind) row.kind = 'warn'; }
        }
      });
      const ov = r.results.filter(x => (x.status === 'Excess' || x.over) && !(recent.find(w => w.id === x.id) || {}).warned);
      if (ov.length) { ov.forEach(x => { const w = recent.find(z => z.id === x.id); if (w) w.warned = true; }); showOver('منتج زائد، ما اتعدش' + (ov.length > 1 ? ' (' + ov.length + ')' : ''), (ov[0].desc || ov[0].inv || '') + (ov[0].held ? ' · × ' + ov[0].held : ''), true); renderProgAll(); }
    }
    if (undoQ.length) {
      const ids = undoQ.slice();
      const u = await apiPost({ action: 'undo', emp, ids });
      if (!u.ok) throw new Error(u.error || 'error');
      undoQ = undoQ.filter(i => ids.indexOf(i) < 0); LS.set('undoQ', undoQ);
    }
    sending = false; renderList();
    if (queue.some(q => (q.emp || emp) === emp) || undoQ.length) flush(); else scheduleProg();
  } catch (e) {
    sending = false; renderList();
    setTimeout(flush, 4000);
  }
}
window.addEventListener('online', flush);

/* ====== camera + scan-on-button ====== */
let camOn = false, torch = false, armed = false, loopT = null;
let detector = null, zxr = null, zxHints = null, scCv = null, icap = null, zoomCaps = null, camZoom = LS.get('camZoom', 2);
const SCAN_TIMEOUT = 15000;
/* ترتيب الباركودات لو فيه أكتر من واحد: سيريال لسه ما اتعدش، ثم كود صنف، ثم المتعدّ، ثم كود محتاج سيريال، وآخرها المجهول */
function codeRank(v) {
  const r = resolve(mode, v);
  return !r.item ? 5 : r.status === 'Needs serial' ? 4 : r.status === 'Duplicate serial' ? 3 : r.serial ? 1 : 2;
}
const FMT_NATIVE = ['code_128', 'ean_13', 'ean_8', 'upc_a', 'upc_e', 'code_39', 'code_93', 'itf', 'codabar', 'qr_code', 'data_matrix', 'pdf417', 'aztec'];

async function initDecoder() {
  if (detector || zxr) return;
  if ('BarcodeDetector' in window) { // القارئ الأصلي في كروم أندرويد: أسرع وأدق من ZXing
    try {
      const sup = await BarcodeDetector.getSupportedFormats();
      const want = FMT_NATIVE.filter(f => sup.indexOf(f) >= 0);
      if (want.length) detector = new BarcodeDetector({ formats: want });
    } catch (e) { /* ZXing only */ }
  }
  if (typeof ZXing !== 'undefined') { // رأي تاني: ZXing بيشتغل لما القارئ الأصلي مايلاقيش حاجة
    const BF = ZXing.BarcodeFormat, fm = ['CODE_128', 'EAN_13', 'EAN_8', 'UPC_A', 'UPC_E', 'CODE_39', 'CODE_93', 'ITF', 'CODABAR', 'QR_CODE', 'DATA_MATRIX', 'PDF_417', 'AZTEC'].map(k => BF[k]).filter(x => x !== undefined);
    zxHints = new Map();
    zxHints.set(ZXing.DecodeHintType.POSSIBLE_FORMATS, fm);
    zxHints.set(ZXing.DecodeHintType.TRY_HARDER, true);
    if (ZXing.DecodeHintType.ALSO_INVERTED !== undefined) zxHints.set(ZXing.DecodeHintType.ALSO_INVERTED, true);
    zxr = new ZXing.MultiFormatReader();
  }
}
/** mode 'crop' = منطقة الإطار بس (أسرع، ويتجاهل الباركودات اللي جنب) · 'full' = الصورة كلها · filter = تباين للأسطح اللامعة/الباهتة */
function camFrame(mode, filter) {
  const v = $('vid'), vw = v.videoWidth, vh = v.videoHeight;
  if (!vw || !vh) return null;
  let x = 0, y = 0, w = vw, hh = vh, maxW = 1600;
  if (mode === 'crop') {
    const ca = 4 / 3, va = vw / vh;
    let sx = 0, sy = 0, sw = vw, sh = vh;
    if (va > ca) { sw = vh * ca; sx = (vw - sw) / 2; } else { sh = vw / ca; sy = (vh - sh) / 2; }
    x = sx + sw * 0.04; y = sy + sh * 0.15; w = sw * 0.92; hh = sh * 0.7; maxW = 1800;
  }
  const sc = Math.min(1, maxW / w), cw = Math.round(w * sc), ch = Math.round(hh * sc);
  scCv = scCv || document.createElement('canvas');
  if (scCv.width !== cw || scCv.height !== ch) { scCv.width = cw; scCv.height = ch; }
  const g = scCv.getContext('2d', { willReadFrequently: true });
  g.filter = filter || 'none'; g.drawImage(v, x, y, w, hh, 0, 0, cw, ch); g.filter = 'none';
  return scCv;
}
async function decodeCanvas(c, useZx) {
  if (detector) {
    try {
      const r = await detector.detect(c);
      let best = '', br = 9, bd = Infinity;   // الأفضل ترتيبًا، ولو اتساووا الأقرب لنص الإطار
      r.forEach(b => {
        const bb = b.boundingBox; if (!b.rawValue) return;
        let d = 0;
        if (bb) {
          const x = (bb.x + bb.width / 2) / c.width - 0.5, y = (bb.y + bb.height / 2) / c.height - 0.5;
          if (Math.abs(x) > 0.45 || Math.abs(y) > 0.35) return;   // باركود منتج جنبه، بره الإطار
          d = Math.hypot(x, y);
        }
        const k = codeRank(b.rawValue);
        if (k < br || (k === br && d < bd)) { best = b.rawValue; br = k; bd = d; }
      });
      if (best) return best;
    } catch (e) { /* try ZXing */ }
  }
  if (zxr && (useZx || !detector)) {
    try {
      const bm = new ZXing.BinaryBitmap(new ZXing.HybridBinarizer(new ZXing.HTMLCanvasElementLuminanceSource(c)));
      return zxr.decode(bm, zxHints).getText();
    } catch (e) { /* nothing found */ }
  }
  return '';
}
/** بيقرأ فريم واحد. المراحل: 0-2.5ث قص الإطار، 2.5-5ث الصورة كلها، بعد كده تباين عالي بالتبادل. ZXing كرأي تاني كل 3 فريمات */
async function decodeOnce(el, n) {
  let mode = 'crop', filter = '';
  if (el >= 2500 && el < 5000) mode = 'full';
  else if (el >= 5000) { mode = n % 2 ? 'full' : 'crop'; filter = 'grayscale(1) contrast(1.7) brightness(1.05)'; }
  const c = camFrame(mode, filter);
  return c ? decodeCanvas(c, n % 3 === 0) : '';
}
/** صورة ثابتة بدقة الكاميرا الكاملة (بتركّز لوحدها): للباركودات الصغيرة والمزدحمة */
async function stillDecode() {
  const s = $('vid').srcObject, t = s && s.getVideoTracks()[0];
  if (!t || typeof ImageCapture === 'undefined') return '';
  try {
    icap = icap || new ImageCapture(t);
    const blob = await icap.takePhoto({ fillLightMode: 'off' }), bm = await createImageBitmap(blob);
    const sc = Math.min(1, 2800 / Math.max(bm.width, bm.height)), c = document.createElement('canvas');
    c.width = Math.round(bm.width * sc); c.height = Math.round(bm.height * sc);
    c.getContext('2d').drawImage(bm, 0, 0, c.width, c.height);
    if (bm.close) bm.close();
    return await decodeCanvas(c, true);
  } catch (e) { return ''; } finally { if (camZoom > 1) applyZoom(camZoom); }   // بعض الأجهزة بترجّع الزوم بعد التصوير
}
function setScanBtn() {
  const b = $('scanBtn');
  b.innerHTML = ic(armed ? 'stop' : 'camera'); b.title = armed ? 'اضغط للإلغاء' : 'مسح';
  b.classList.toggle('danger', armed); b.classList.toggle('pri', !armed); $('vid').parentElement.classList.toggle('armed', armed);
}
function disarm() { armed = false; clearTimeout(loopT); loopT = null; setScanBtn(); }
async function armScan() {
  if (armed) { disarm(); return; }
  if (!isValidCat(cat)) return;
  if (!camOn) await startCam();
  if (!camOn) return;
  if (!detector && !zxr) await initDecoder();
  if (!detector && !zxr) { $('res').innerHTML = '<span class="note">أداة قراءة الباركود ماتحمّلتش. اتأكد من النت أو استخدم البحث.</span>'; return; }
  armed = true; setScanBtn();
  $('res').innerHTML = '<span class="note">وجّه الباركود جوه الإطار...</span>';
  const t0 = Date.now();
  let busy = false, n = 0, photos = 0, hint = 0, pend = null;
  const say = m => { $('res').innerHTML = '<span class="note">' + m + '</span>'; };
  const tick = async () => {
    if (!armed) return;
    const el = Date.now() - t0;
    if (el > SCAN_TIMEOUT) {
      disarm(); feedback('warn'); $('helpBox').open = true;
      say('ما لقيتش باركود. قرّب أو بعّد شوية لحد ما يبقى واضح، زوّد الإضاءة (أو طفّي الكشاف لو الباركود لامع)، أو استخدم البحث / قراءة الرقم المطبوع.');
      return;
    }
    if (hint < 1 && el > 3000) { hint = 1; say('لسه بدوّر... قرّب أو بعّد الكاميرا شوية وثبّتها.'); }
    else if (hint < 2 && el > 6000) { hint = 2; say('لو الباركود لامع: طفّي الكشاف وغيّر الزاوية. لو صغير: استخدم زرار التقريب.'); }
    if (!busy) {
      busy = true;
      try {
        let txt = '';
        if (photos < 2 && el >= (photos ? 7000 : 3500)) { photos++; txt = await stillDecode(); }   // صورة بدقة كاملة مرتين
        else txt = await decodeOnce(el, n++);
        if (txt && armed) {
          const k = codeRank(txt);
          if (k <= 2) { disarm(); handleScan(txt); return; }
          if (!pend || k < pend.k || (k === pend.k && pend.v !== txt && pend.hits < 2)) pend = { v: txt, k, hits: 1, t: Date.now() };
          else if (pend.v === txt) pend.hits++;
        }
        // مجهول: لازم يتقري مرتين بنفس الشكل (بيمنع القراءة الغلط). ومعاه مهلة صغيرة عشان نلاقي السيريال
        if (armed && pend && Date.now() - pend.t > 1500 && (pend.k < 5 || pend.hits >= 2)) { disarm(); handleScan(pend.v); return; }
      } catch (e) { /* keep trying */ }
      busy = false;
    }
    loopT = setTimeout(tick, 50);
  };
  tick();
}
async function applyZoom(z) {
  const s = $('vid').srcObject, t = s && s.getVideoTracks()[0];
  if (!t || !zoomCaps) return;
  z = Math.min(zoomCaps.max, Math.max(zoomCaps.min || 1, z));
  try { await t.applyConstraints({ advanced: [{ zoom: z }] }); camZoom = z; LS.set('camZoom', z); } catch (e) { /* not supported */ }
  document.querySelectorAll('#zmRow button').forEach(b => b.classList.toggle('on', Math.abs(Number(b.dataset.z) - camZoom) < 0.06));
}
function setupZoom() {
  const ok = !!(zoomCaps && zoomCaps.max > 1.2);
  $('zmRow').classList.toggle('hide', !ok);
  if (!ok) return;
  document.querySelectorAll('#zmRow button').forEach(b => b.classList.toggle('hide', Number(b.dataset.z) > zoomCaps.max + 0.01));
  applyZoom(camZoom);
}
async function tapFocus(e) {   // ضغطة على الصورة = تركيز على النقطة دي (لو الجهاز بيدعم)
  const s = $('vid').srcObject, t = s && s.getVideoTracks()[0];
  if (!t || !camOn) return;
  const r = $('vid').getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
  try {
    await t.applyConstraints({ advanced: [{ focusMode: 'single-shot', pointsOfInterest: [{ x: x, y: y }] }] });
    setTimeout(() => { try { t.applyConstraints({ advanced: [{ focusMode: 'continuous' }] }); } catch (e2) {} }, 1800);
  } catch (e3) { /* not supported */ }
}
async function startCam() {
  if (camOn) return;
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: false, video: { facingMode: { ideal: 'environment' }, width: { ideal: 1920 }, height: { ideal: 1080 } } });
    const v = $('vid'); v.srcObject = stream;
    try { await v.play(); } catch (e) {}
    try {
      const t = stream.getVideoTracks()[0], caps = t.getCapabilities ? t.getCapabilities() : {};
      if (caps.focusMode && caps.focusMode.indexOf('continuous') >= 0) await t.applyConstraints({ advanced: [{ focusMode: 'continuous' }] });
      zoomCaps = caps.zoom || null;
    } catch (e) { zoomCaps = null; }
    setupZoom();
    camOn = true; $('camBtn').textContent = 'إيقاف الكاميرا';
    initDecoder();
  } catch (e) {
    $('res').innerHTML = '<span class="note">الكاميرا مش شغالة: اسمح بصلاحية الكاميرا، أو اكتب الكود يدوي.</span>';
    camOn = false; $('camBtn').textContent = 'تشغيل الكاميرا';
  }
}
function stopCam() {
  disarm();
  const v = $('vid'), s = v.srcObject;
  if (s) { try { s.getTracks().forEach(t => t.stop()); } catch (e) {} }
  v.srcObject = null; torch = false; $('torchBtn').classList.remove('on'); icap = null; zoomCaps = null; $('zmRow').classList.add('hide');
  camOn = false; $('camBtn').textContent = 'تشغيل الكاميرا';
}
async function toggleTorch() {
  try {
    const t = $('vid').srcObject.getVideoTracks()[0];
    torch = !torch;
    await t.applyConstraints({ advanced: [{ torch }] });
    $('torchBtn').classList.toggle('on', torch);
  } catch (e) { $('res').innerHTML = '<span class="note">الكشاف مش مدعوم على الجهاز ده.</span>'; torch = false; }
}

/* ====== UI wiring ====== */
function renderMode() {}
function renderQty() {
  const opts = [1, 2, 3, 5, 10];
  $('qtyChips').innerHTML = opts.map(n => '<span class="chip' + (qty === n ? ' on' : '') + '" data-q="' + n + '">' + n + '</span>').join('');
  $('keepBtn').classList.toggle('on', keepQty);
  $('keepBtn').textContent = keepQty ? 'الكمية مثبتة' : 'ثبّت الكمية';
}
$('qtyChips').addEventListener('click', e => { const q = e.target.dataset.q; if (q) { qty = Number(q); renderQty(); } });
$('qtyCustom').addEventListener('input', e => { const n = Math.floor(Number(e.target.value)); if (n >= 1) { qty = n; renderQty(); } });
$('keepBtn').onclick = () => { keepQty = !keepQty; renderQty(); };
$('camBtn').onclick = () => camOn ? stopCam() : startCam();
$('scanBtn').onclick = armScan;
$('torchBtn').onclick = toggleTorch;
document.querySelectorAll('#zmRow button').forEach(b => { b.onclick = () => applyZoom(Number(b.dataset.z)); });
$('vid').parentElement.addEventListener('click', tapFocus);
$('addBtn').onclick = () => { const v = $('manual').value; $('manual').value = ''; handleScan(v); };
$('manual').addEventListener('keydown', e => { if (e.key === 'Enter') $('addBtn').click(); });
$('undoBtn').onclick = undoLast;
$('againBtn').onclick = () => { if (lastScan) { const m = mode; mode = lastScan.type; handleScan(lastScan.value); mode = m; } };

function enter() {
  $('loginMsg').textContent = 'جاري تحميل البيانات...';
  loadCatalog().then(() => {
    if (!isValidCat(cat)) {
      $('loginMsg').textContent = 'مفيش بيانات: اتأكد من النت أو من رابط السيرفر API_URL';
      $('login').classList.remove('hide');
      return;
    }
    $('loginMsg').textContent = '';
    $('login').classList.add('hide');
    $('empLbl').textContent = emp + (branchName ? ' · ' + branchName : '');
    showPick();
    loadProgress();
    flush();
  });
}

const countIn = r => isValidCat(cat) ? cat.items.filter(it => inRules([r], it)).length : 0;

function stockWarn() {
  const m = String(cat.stockAt || '').match(/^(\d{4})-(\d\d)-(\d\d) (\d\d):(\d\d)$/);
  if (!m) return ' ⚠️ مفيش استوك مرفوع';
  const t = new Date(+m[1], +m[2] - 1, +m[3], +m[4], +m[5]).getTime();
  return Date.now() - t > 24 * 3600 * 1000 ? ' ⚠️ الاستوك قديم (أكتر من يوم)، ارفع الجديد من زرار رفع الاستوك' : '';
}
function showPick() {
  stopCam();
  if (!isValidCat(cat)) return;
  $('main').classList.add('hide'); $('pick').classList.remove('hide');
  myRules = myRules.filter(k => cat.rules.some(r => ruleKey(r) === k));
  Object.keys(myBrands).forEach(k => { if (!cat.rules.some(r => ruleKey(r) === k)) delete myBrands[k]; });
  $('pickDay').textContent = cat.mode === 'full' ? '🚨 جرد شامل للفرع' : cat.day === 'All' ? 'الجرد' : 'جرد يوم ' + (DAY_AR[cat.day] || cat.day);
  $('pickNote').textContent = 'آخر استوك: ' + (cat.stockAt || 'غير معروف') + (cat.stockBy ? ' · رفعه: ' + cat.stockBy : '') + stockWarn();
  if (!cat.rules.length) {
    $('pickList').innerHTML = '<p class="note">مفيش جرد متحدد لليوم ده. ادخل الأدمن وحدد الجدول الأسبوعي الأول.</p>';
    $('pickGo').disabled = true;
    return;
  }
  $('pickGo').disabled = false;
  renderPickList();
  renderTasks();
  loadDlyStat();
}

/* ====== مهامك النهارده ====== */
function renderTasks() {
  if (!isValidCat(cat)) return;
  const st = statsOf(allUnits(selRules())), rc = Object.keys(rcMap).length;
  const list = [{ k: 'stock', t: 'ارفع استوك النهارده', ok: String(cat.stockAt || '').slice(0, 10) === localDay() }];
  if (dlyStat && dlyStat.on) list.push({ k: 'daily', t: 'تقرير جرد الاسكرين', ok: !!dlyStat.conf });
  list.push({ k: 'count', t: 'الجرد' + (st.total ? ' (' + st.done + ' من ' + st.total + ' كود)' : '') + (rc ? ' · ' + rc + ' إعادة جرد' : ''), ok: st.total > 0 && st.done >= st.total && !rc });
  const next = list.find(x => !x.ok);
  $('tasks').innerHTML = '<div class="sub">مهامك النهارده</div>' +
    list.map(x => '<div class="rule' + (x === next ? ' top' : '') + '" data-task="' + x.k + '"><span>' + (x.ok ? '✅ ' : '⏳ ') + x.t + '</span></div>').join('') +
    (next ? '<div class="row"><button class="pri" data-task="' + next.k + '">ابدأ من هنا: ' + (next.k === 'count' ? 'الجرد' : next.t) + '</button></div>' : '<p class="note">خلصت مهام النهارده 👏</p>');
}
$('tasks').addEventListener('click', e => {
  const t = e.target.closest('[data-task]'); if (!t) return;
  $({ stock: 'stkBtn', daily: 'dlyBtn', count: 'pickGo' }[t.dataset.task]).click();
});

async function setRes(k, release) {
  const prev = resMap[k];
  if (release) delete resMap[k]; else resMap[k] = emp;
  renderPickList();
  try {
    const r = await apiPost({ action: release ? 'release' : 'reserve', emp, key: k });
    if (!r.ok) throw new Error(r.error);
  } catch (e) {
    if (prev) resMap[k] = prev; else delete resMap[k];
    renderPickList(); alert('فشل الحجز: ' + e.message);
  }
}
$('pickList').addEventListener('click', e => {
  const rs = e.target.closest('[data-res]');
  if (rs) {
    const k = rs.dataset.res, o = resMap[k];
    if (o && o !== emp && !confirm('التصنيف ده محجوز للموظف ' + o + '. تاخده منه؟')) return;
    setRes(k, o === emp); return;
  }
  const bb = e.target.closest('[data-br]');
  if (bb) { openBrands(bb.dataset.br); return; }
  const rb = e.target.closest('[data-rem]');
  if (rb) { openRem([rb.dataset.rem]); return; }
  const el = e.target.closest('.rule'); if (!el) return;
  const k = el.dataset.k, i = myRules.indexOf(k);
  if (i >= 0) myRules.splice(i, 1); else myRules.push(k);
  el.classList.toggle('on');
});
$('pickAll').onclick = () => { if (isValidCat(cat)) { myRules = cat.rules.map(ruleKey); myBrands = {}; LS.set('myBrands', myBrands); showPick(); } };
$('pickNone').onclick = () => { if (isValidCat(cat)) { myRules = []; myBrands = {}; LS.set('myRules', myRules); LS.set('myBrands', myBrands); showPick(); } };   // clear the selection (starting with nothing selected still means all, as before)
$('pickGo').onclick = () => {
  if (!isValidCat(cat)) return;
  if (dlyStat && dlyStat.on && !dlyStat.conf && !confirm('تقرير جرد الاسكرين اليومي لسه ما اتأكدش، والأفضل تخلّصه الأول.\nتكمل الجرد العادي برضه؟')) return;
  if (!myRules.length) myRules = cat.rules.map(ruleKey);
  const taken = cat.rules.filter(r => myRules.indexOf(ruleKey(r)) >= 0 && resMap[ruleKey(r)] && resMap[ruleKey(r)] !== emp);
  if (taken.length && !confirm('محجوز لموظفين تانيين:\n' + taken.map(r => ruleLabelB(r) + ' ← ' + resMap[ruleKey(r)]).join('\n') + '\nتكمل برضو؟')) return;
  LS.set('myRules', myRules); LS.set('myBrands', myBrands);
  $('pick').classList.add('hide'); $('main').classList.remove('hide');
  announced = null;
  renderMode(); renderQty(); renderList(); renderScope(); renderProgAll(); startCam();
};
$('pickOut').onclick = () => { $('pick').classList.add('hide'); $('login').classList.remove('hide'); };
$('chgCat').onclick = e => { e.preventDefault(); showPick(); };
setInterval(() => { if (emp && role !== 'supervisor' && navigator.onLine) loadCatalog(); }, 15 * 60 * 1000);
function startSession(res, id) {
  emp = res.emp || id; token = res.token;
  role = res.role || 'staff'; branchCode = res.branch || ''; branchName = res.branchName || branchCode; supBranch = '';
  if (res.branches) branchesList = res.branches;
  cat = null; LS.set('cat', null);
  pushStart();
  if (role === 'supervisor') { $('loginMsg').textContent = ''; openSup(); return; }
  enter();
}
async function autoLogin() {
  const rk = LS.get('rk', ''); if (!rk) return;
  $('loginMsg').textContent = 'جاري الدخول...';
  try {
    const r = await apiPost({ action: 'resume', rk });
    if (r.ok) { startSession(r.result); return; }
    if (r.error === 'RESUME') LS.set('rk', '');
    $('loginMsg').textContent = 'اكتب رقم الموظف والـ PIN';
  } catch (e) { $('loginMsg').textContent = 'مفيش نت. جرّب تاني'; }
}
function forgetPhone() {
  const rk = LS.get('rk', ''); if (!rk) return;
  LS.set('rk', ''); apiPost({ action: 'logout', rk }).catch(() => {});
}
$('goBtn').onclick = async () => {
  const v = $('empIn').value.trim(), p = $('empPin').value.trim();
  if (!v || !p) { $('loginMsg').textContent = 'اكتب رقم الموظف والـ PIN'; return; }
  $('loginMsg').textContent = 'جاري التحقق...';
  try {
    const r = await apiPost({ action: 'login', emp: v, pin: p, remember: $('remMe').checked });
    if (!r.ok) throw new Error(r.error);
    LS.set('rk', r.result.rk || '');
    $('empPin').value = '';
    startSession(r.result, v);
  } catch (e) { $('loginMsg').textContent = e.message; }
};
$('empIn').addEventListener('keydown', e => { if (e.key === 'Enter') $('empPin').focus(); });
$('empPin').addEventListener('keydown', e => { if (e.key === 'Enter') $('goBtn').click(); });
$('outBtn').onclick = e => {
  e.preventDefault(); stopCam(); pushStop(); forgetPhone(); emp = ''; token = '';
  cat = null; LS.set('cat', null);
  $('main').classList.add('hide'); $('pick').classList.add('hide'); $('login').classList.remove('hide');
};

/* ====== admin ====== */
let adminBranch = '', adminScope = '';
let adminPin = '', sched = [], selDay = 'Sat';
async function loadBranches() { try { const r = await apiPost({ action: 'branches' }); if (r && r.ok) branchesList = r.list; } catch (e) {} }
const brName = c => (branchesList.find(b => b.c === c) || {}).n || c;
const ROLE_AR = { manager: 'مدير الفرع', staff: 'جرد', stock: 'جرد', supervisor: 'Supervisor' };   // 'stock' is legacy: same permissions as staff
async function openAdmin() {
  $('admin').classList.remove('hide'); $('pinBox').classList.remove('hide'); $('admBox').classList.add('hide'); $('admMsg').textContent = '';
  await loadBranches();
  const sl = $('admBranch');
  sl.innerHTML = branchesList.map(b => '<option value="' + esc(b.c) + '">' + esc(b.n) + '</option>').join('');
  sl.value = branchCode || (branchesList[0] ? branchesList[0].c : '');
}
function applyScope() {
  const sup = adminScope === 'super', o = branchesList.map(b => '<option value="' + esc(b.c) + '">' + esc(b.n) + '</option>').join('');
  $('superBox').classList.toggle('hide', !sup); $('eBr').classList.toggle('hide', !sup);
  $('eBr').innerHTML = o; $('bPinBr').innerHTML = o; $('eBr').value = adminBranch;
  const op = $('eRole').querySelector('option[value=supervisor]'); if (op) { op.hidden = !sup; op.disabled = !sup; }
}
function closeAdmin() {
  const was = adminPin; adminPin = ''; adminScope = ''; $('perfOut').innerHTML = ''; $('admin').classList.add('hide');
  if (was && token && role !== 'supervisor' && isValidCat(cat)) loadCatalog().then(() => { renderProgAll(); loadProgress(); });
}
$('adminBtn').onclick = openAdmin; $('adminBtn0').onclick = openAdmin;
$('admClose').onclick = closeAdmin; $('admClose0').onclick = closeAdmin;

async function adm(body, ok) {
  $('admMsg').textContent = 'جاري التنفيذ...';
  try {
    const r = await apiPost(Object.assign({ pin: adminPin, branch: adminBranch }, body));
    if (!r.ok) throw new Error(r.error);
    $('admMsg').textContent = ok(r); return r;
  } catch (e) { $('admMsg').textContent = 'فشل: ' + e.message; }
}

function renderAdmin() {
  if (!isValidCat(cat)) {
    $('admMsg').textContent = 'تعذر تحميل بيانات الكتالوج. اتأكد من النت ورابط السيرفر.';
    return;
  }
  const isFull = cat.mode === 'full';
  $('modeNote').textContent = isFull ? 'الجرد الشامل شغال: كل أصناف الفرع في النطاق، والموظفين بيقسموها حسب الـ Inventory Class. الجدول الأسبوعي متوقف مؤقتًا ومحفوظ زي ما هو.' : 'الوضع الحالي: جرد أسبوعي حسب الجدول. الجرد الشامل بيحط كل الفرع في نطاق واحد ويتقفل في سطر منفصل في History.';
  $('fullStart').classList.toggle('hide', isFull); $('fullEnd').classList.toggle('hide', !isFull); $('fullCancel').classList.toggle('hide', !isFull);
  $('stockAt').textContent = 'آخر استيراد استوك: ' + (cat.stockAt || 'لسه محصلش');
  const cnt = {}; cat.items.forEach(it => { if (it.y) cnt[it.y] = (cnt[it.y] || 0) + 1; });
  $('dayChips').innerHTML = ADM_DAYS.map(d => '<span class="chip' + (d === selDay ? ' on' : '') + '" data-d="' + d + '">' + DAY_AR[d] + ' (' + (cnt[d] || 0) + ')</span>').join('');
  renderRules();
  $('selIc').innerHTML = '<option value="*">كل الـ Inventory Classes</option>' + cat.ics.map(x => '<option value="' + esc(x.id) + '">' + esc(icName(x.id)) + ' (' + x.count + ')</option>').join('');
  $('selIc').disabled = !cat.ics.length;
  $('selC8').innerHTML = '<option value="*">كل الأصناف (Class 8)</option>' + cat.classes.map(c => '<option value="' + esc(c.name) + '">' + esc(catLabel(c.name)) + ' (' + c.count + ')</option>').join('');
  $('selRepDay').innerHTML = '<option value="">اليوم الحالي</option><option value="Week">الأسبوع كله</option>' + ADM_DAYS.map(d => '<option value="' + d + '">' + DAY_AR[d] + '</option>').join('');
  $('selDay').innerHTML = '<option value="">تلقائي (النهارده)</option>' + DAYS.map(d => '<option value="' + d + '">' + DAY_AR[d] + '</option>').join('');
}

function renderRules() {
  const rows = sched.map((r, i) => ({ r, i })).filter(x => x.r.day === selDay);
  $('rules').innerHTML = rows.length
    ? rows.map(x => '<div class="rule"><span>' + esc(ruleLabel(x.r)) + '</span><button class="danger" data-i="' + x.i + '" style="flex:0 0 auto">حذف</button></div>').join('')
    : '<p class="note">مفيش حاجة متحددة ليوم ' + DAY_AR[selDay] + '.</p>';
}

$('dayChips').addEventListener('click', e => { const d = e.target.dataset.d; if (d) { selDay = d; renderAdmin(); } });
$('rules').addEventListener('click', e => { const i = e.target.dataset.i; if (i !== undefined) { sched.splice(Number(i), 1); renderRules(); } });

$('addRule').onclick = () => {
  const r = { day: selDay, ic: $('selIc').value, c8: $('selC8').value, kw: $('selKw').value.trim() || '*' };
  if (!sched.some(x => x.day === r.day && x.ic === r.ic && x.c8 === r.c8 && (x.kw || '*') === r.kw)) sched.push(r);
  $('selKw').value = '';
  renderRules();
};

$('saveSched').onclick = async () => {
  const r = await adm({ action: 'setSchedule', rows: sched }, () => 'الجدول اتحفظ ✓');
  if (r) { await loadCatalog(); if (isValidCat(cat)) { sched = (cat.schedule || []).slice(); renderAdmin(); } }
};

$('pinOk').onclick = async () => {
  adminPin = $('pin').value; adminBranch = $('admBranch').value || '';
  $('admMsg').textContent = 'جاري التحقق...';
  try {
    const r = await apiPost({ action: 'refresh', pin: adminPin, branch: adminBranch });
    if (!r.ok) throw new Error(r.error);
    adminScope = r.scope || '';
    await loadCatalog();
    if (!isValidCat(cat)) throw new Error('فشل تحميل البيانات من الشيت');
    $('pinBox').classList.add('hide'); $('admBox').classList.remove('hide'); $('admMsg').textContent = '';
    sched = (cat.schedule || []).slice(); renderAdmin(); applyScope(); loadEmps(); loadDailyCfg(); $('lkRow').classList.toggle('hide', adminScope !== 'super'); if (adminScope !== 'super') $('lkOut').classList.add('hide'); if (adminScope === 'super') { loadCtl(); }
  } catch (e) { $('admMsg').textContent = 'PIN غلط أو مفيش اتصال: ' + e.message; }
};

function sendFile(inputId, action, okMsg) {
  const f = $(inputId).files[0];
  if (!f) { $('admMsg').textContent = 'اختار الملف الأول'; return; }
  $('admMsg').textContent = 'جاري الرفع... (ممكن ياخد نص دقيقة)';
  const fr = new FileReader();
  fr.onload = async () => {
    const r = await adm({ action, name: f.name, b64: String(fr.result).split(',')[1] }, x => okMsg(x.summary));
    if (r) {
      await loadCatalog();
      if (isValidCat(cat)) { sched = (cat.schedule || []).slice(); renderAdmin(); }
    }
  };
  fr.readAsDataURL(f);
}

$('upBtn').onclick = () => sendFile('file', 'import', s => 'تم ✓ ' + s.items + ' صنف، منهم ' + s.serialItems + ' بسيريال، ' + s.categories + ' كاتيجوري' + (s.supplies ? ' · ' + s.supplies + ' كود IT مستبعد من الجرد' : ''));
$('dayBtn').onclick = async () => { if (await adm({ action: 'setDay', day: $('selDay').value }, () => 'اتحفظ ✓ (بيسري على السكان الجاي)')) loadCatalog(); };
$('refBtn').onclick = () => adm({ action: 'refresh' }, () => 'المقارنة اتحدثت ✓');
$('dcBtn').onclick = () => {
  if (confirm('هتحفظ تقرير جرد اليوم (العجز والزيادة والموظفين). متأكد؟'))
    adm({ action: 'closeDay' }, r => 'اتحفظ تقرير ' + DAY_AR[r.summary.day] + ' ✓ تمام ' + r.summary.match + '، عجز ' + r.summary.missing + '، زيادة ' + r.summary.over);
};
$('wkBtn').onclick = async () => {
  if (!confirm('هتحفظ مقارنة وسكانات الأسبوع في History وتفضّي تاب Scans للأسبوع الجديد. متأكد؟')) return;
  const r = await adm({ action: 'closeWeek', clear: true }, x => 'اتحفظ أسبوع ' + x.summary.week + ' ✓ (تمام ' + x.summary.match + '، ناقص ' + x.summary.missing + '، زيادة ' + x.summary.over + ')' + (x.summary.backup ? ' · ' + x.summary.backup : ''));
  if (r) { seenSerials = {}; LS.set('seenSerials', {}); recent = []; renderList(); }
};
async function setFullMode(mode, closeFirst, msg) {
  const r = await adm({ action: 'setMode', mode, closeFirst }, () => msg);
  if (r) { if (closeFirst) { seenSerials = {}; LS.set('seenSerials', {}); recent = []; renderList(); } await loadCatalog(); if (isValidCat(cat)) renderAdmin(); }
}
$('fullStart').onclick = () => {
  if (!confirm('هتبدأ جرد شامل لكل الفرع. متأكد؟')) return;
  const closeFirst = confirm('تحفظ الأسبوع الحالي في History وتفضّي السكانات قبل البدء؟ (موافق = نعم، وده الأنسب. إلغاء = كمّل على السكانات الحالية)');
  setFullMode('full', closeFirst, 'الجرد الشامل بدأ ✓');
};
$('fullCancel').onclick = () => { if (confirm('هترجع للجدول الأسبوعي من غير ما تحفظ الجرد الشامل، والسكانات هتفضل في الشيت. متأكد؟')) setFullMode('', false, 'رجعنا للجرد الأسبوعي ✓'); };
$('fullEnd').onclick = async () => {
  if (!confirm('هتحفظ نتيجة الجرد الشامل في History وتفضّي السكانات وترجع للجرد الأسبوعي. متأكد؟')) return;
  const r = await adm({ action: 'closeWeek', clear: true }, x => 'اتحفظ ' + x.summary.week + ' ✓ (تمام ' + x.summary.match + '، ناقص ' + x.summary.missing + '، زيادة ' + x.summary.over + ')' + (x.summary.backup ? ' · ' + x.summary.backup : ''));
  if (r) { seenSerials = {}; LS.set('seenSerials', {}); recent = []; renderList(); await loadCatalog(); if (isValidCat(cat)) renderAdmin(); }
};
$('clrBtn').onclick = async () => {
  if (!confirm('هتمسح كل السكانات من الشيت. متأكد؟')) return;
  const r = await adm({ action: 'clearScans' }, () => 'اتمسحت ✓');
  if (r) { seenSerials = {}; LS.set('seenSerials', {}); recent = []; renderList(); }
};

/* ====== search by name (damaged barcode) ====== */
let srSel = null, srQty = 1, srT = null, srIdx = null, srFor = null, srWasCam = false;
function normQ(s) { return String(s || '').replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).toUpperCase().trim(); }
function srBuild() {
  if (srFor !== cat) { srIdx = cat.items.map(it => ({ it, h: (it.d + ' ' + it.i + ' ' + it.s.join(' ')).toUpperCase() })); srFor = cat; }
}
function scanAs(type, value, q) { const m = mode; mode = type; try { handleScan(value, q); } finally { mode = m; } }
function itemBadge(it) {
  if (!it.y) return ['خارج الجرد', 'warn'];
  if (!inRules(cat.rules, it)) return ['مش جرد النهارده', 'warn'];
  if (!mineOk(it)) return ['تصنيف/براند تاني', 'warn'];
  return ['', ''];
}
function itemProg(it) {
  const id = it.i.toUpperCase();
  if (it.s.length) { let d = 0; it.s.forEach(s => { if (isDone(id + '|' + s.toUpperCase())) d++; }); return { txt: d + '/' + it.s.length, ok: d >= it.s.length }; }
  return isDone(id + '|') ? { txt: '✅ اتعد', ok: true } : { txt: it.o !== undefined ? 'اتعد ' + (qtyNow[id] || 0) + ' من ' + it.o : '', ok: false };
}
function srTokens() { return normQ($('srQ').value).split(/\s+/).filter(Boolean); }
function openSearch() {
  if (!isValidCat(cat)) return;
  linkMode = null; srWasCam = camOn; stopCam();
  srSel = null; $('srMsg').textContent = ''; $('srch').classList.remove('hide');
  renderSr(); setTimeout(() => $('srQ').focus(), 50);
}
function closeSearch() { $('srch').classList.add('hide'); if (srWasCam) startCam(); }
function renderSr() {
  if (!isValidCat(cat)) return;
  const body = $('srBody');
  if (srSel) {
    const it = srSel, b = itemBadge(it), p = itemProg(it);
    let h = '<div class="row"><button data-sr="back">← رجوع للنتائج</button></div>' +
      '<div class="it ' + (p.ok ? '' : 'warn') + '"><div class="v">' + esc(it.d) + '</div><div class="m">' + esc(it.i) + ' · ' + esc(catLabel(it.c)) + (b[0] ? '<span class="tag warn">' + b[0] + '</span>' : '') + '</div><div class="m">' + p.txt + '</div></div>';
    if (it.s.length) {
      h += '<input id="srSerQ" type="text" autocomplete="off" placeholder="فلتر السيريال (آخر أرقام)"><div id="srSerList"></div>';
      body.innerHTML = h; renderSerList();
    } else {
      h += '<div class="note">الكمية:</div><div class="chips" id="srChips">' + [1, 2, 3, 5, 10].map(n => '<span class="chip' + (srQty === n ? ' on' : '') + '" data-sq="' + n + '">' + n + '</span>').join('') + '</div>' +
        '<div class="row"><input id="srQty" type="number" inputmode="numeric" min="1" placeholder="كمية تانية"><button class="pri" data-sr="add">سجّل</button></div>';
      body.innerHTML = h;
    }
    return;
  }
  const toks = srTokens();
  if (toks.join('').length < 2) { body.innerHTML = '<p class="note">اكتب حرفين على الأقل.</p>'; return; }
  srBuild();
  const res = [];
  for (let i = 0; i < srIdx.length && res.length < 40; i++) { const e = srIdx[i]; if (toks.every(t => e.h.indexOf(t) >= 0)) res.push(e.it); }
  if (!res.length) { body.innerHTML = '<p class="note">مفيش نتايج.</p>'; return; }
  body.innerHTML = res.map(it => {
    const b = itemBadge(it), p = itemProg(it);
    const ms = it.s.length ? it.s.filter(s => toks.some(t => s.toUpperCase().indexOf(t) >= 0)).slice(0, 2) : [];
    return '<div class="it ' + (p.ok ? '' : 'warn') + '" data-id="' + esc(it.i) + '"><div class="v">' + esc(it.d) + '</div><div class="m">' + esc(it.i) + (b[0] ? '<span class="tag warn">' + b[0] + '</span>' : '') + (p.ok ? '<span class="tag ok">' + p.txt + '</span>' : '') + '</div>' +
      '<div class="m">' + (p.ok ? '' : p.txt) + (ms.length ? ' · سيريال: ' + ms.map(esc).join(' , ') : '') + '</div></div>';
  }).join('') + (res.length >= 40 ? '<p class="note">ظاهر أول 40 نتيجة، زوّد كلمات البحث.</p>' : '');
}
function srSerials() {
  const t = normQ($('srSerQ') ? $('srSerQ').value : '').split(/\s+/).filter(Boolean);
  return srSel.s.filter(s => t.every(x => s.toUpperCase().indexOf(x) >= 0));
}
function renderSerList() {
  const l = srSerials(), id = srSel.i.toUpperCase(), MAX = 100;
  $('srSerList').innerHTML = l.length
    ? l.slice(0, MAX).map(s => { const d = isDone(id + '|' + s.toUpperCase()); return '<div class="it ' + (d ? 'dim' : 'warn') + '" data-ser="' + esc(s) + '"><div class="v">' + esc(s) + '</div><div class="m">' + (d ? '✅ اتعد' : 'اضغط للعد') + '</div></div>'; }).join('') +
      (l.length > MAX ? '<p class="note">ظاهر أول ' + MAX + ' من ' + l.length + '، اكتب آخر أرقام السيريال.</p>' : '')
    : '<p class="note">مفيش سيريال بالشكل ده.</p>';
}
function srAfter() {
  const r = recent[0];
  if (r) { $('srMsg').textContent = (r.desc ? r.desc.slice(0, 40) + ' × ' : '') + r.qty + ' · ' + STATUS[r.status][0]; $('srMsg').style.color = r.kind === 'bad' ? '#f87171' : r.kind === 'warn' ? '#fbbf24' : '#4ade80'; }
}
$('srBtn').onclick = openSearch;
$('srClose').onclick = closeSearch;
$('srQ').addEventListener('input', () => { clearTimeout(srT); srT = setTimeout(() => { srSel = null; renderSr(); }, 150); });
$('srBody').addEventListener('click', e => {
  const t = e.target;
  const sq = t.closest('[data-sq]'); if (sq) { srQty = Number(sq.dataset.sq); const c = $('srQty'); if (c) c.value = ''; $('srChips').querySelectorAll('.chip').forEach(x => x.classList.toggle('on', x === sq)); return; }
  const a = t.closest('[data-sr]');
  if (a) {
    if (a.dataset.sr === 'back') { srSel = null; renderSr(); }
    else if (a.dataset.sr === 'add' && srSel) {
      const c = Math.floor(Number($('srQty').value)), q = c >= 1 ? c : srQty;
      scanAs('code', srSel.i, q); srAfter(); srQty = 1; srSel = null; renderSr();
    }
    return;
  }
  const ser = t.closest('[data-ser]');
  if (ser && srSel) { scanAs('serial', ser.dataset.ser, 1); srAfter(); renderSerList(); return; }
  const row = t.closest('[data-id]');
  if (row) { const it = cat.byId[row.dataset.id.toUpperCase()]; if (it) { srSel = it; srQty = 1; renderSr(); } }
});
$('srBody').addEventListener('input', e => { if (e.target.id === 'srSerQ') renderSerList(); });
$('srBody').addEventListener('keydown', e => {
  if (e.key === 'Enter' && e.target.id === 'srSerQ' && srSel) {
    const l = srSerials(), id = srSel.i.toUpperCase();
    if (l.length === 1 && !isDone(id + '|' + l[0].toUpperCase())) { scanAs('serial', l[0], 1); srAfter(); $('srSerQ').value = ''; renderSerList(); }
  }
});

/* ====== OCR: read the printed number under a damaged barcode ====== */
let ocrWorker = null, ocrBusy = false, tessLoad = null;
function loadTess() {
  if (window.Tesseract) return Promise.resolve();
  if (tessLoad) return tessLoad;
  tessLoad = new Promise((ok, no) => {
    const s = document.createElement('script');
    s.src = 'https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.min.js';
    s.onload = ok; s.onerror = () => { tessLoad = null; no(new Error('load')); };
    document.head.appendChild(s);
  });
  return tessLoad;
}
function frameCanvas() {
  const v = $('vid'), vw = v.videoWidth, vh = v.videoHeight;
  if (!vw || !vh) return null;
  const ca = 4 / 3, va = vw / vh;
  let sx = 0, sy = 0, sw = vw, sh = vh;
  if (va > ca) { sw = vh * ca; sx = (vw - sw) / 2; } else { sh = vw / ca; sy = (vh - sh) / 2; }
  const x = sx + sw * 0.08, y = sy + sh * 0.25, w = sw * 0.84, hh = sh * 0.5;
  const sc = Math.max(1, 1400 / w), c = document.createElement('canvas');
  c.width = Math.round(w * sc); c.height = Math.round(hh * sc);
  const g = c.getContext('2d');
  try { g.filter = 'grayscale(1) contrast(1.7)'; } catch (e) {}
  g.drawImage(v, x, y, w, hh, 0, 0, c.width, c.height);
  return c;
}
function ocrCandidates(text) {
  const out = [], seen = {};
  const add = t => { t = t.replace(/[^A-Z0-9\-\/]/g, ''); if (t.length >= 5 && !seen[t]) { seen[t] = 1; out.push(t); } };
  String(text || '').toUpperCase().split(/\n+/).forEach(line => {
    add(line.replace(/\s+/g, ''));
    line.split(/\s+/).forEach(add);
  });
  const extra = [];
  out.forEach(t => { const n = t.replace(/O/g, '0').replace(/[IL]/g, '1').replace(/S/g, '5').replace(/B/g, '8'); if (n !== t && /^[0-9\-\/]+$/.test(n) && !seen[n]) { seen[n] = 1; extra.push(n); } });
  return out.concat(extra).sort((a, b) => b.length - a.length);
}
async function readPrinted() {
  if (ocrBusy || !isValidCat(cat)) return;
  if (!camOn) { $('res').innerHTML = '<span class="note">شغّل الكاميرا الأول ووجّهها على الرقم المطبوع جوه الإطار.</span>'; return; }
  const cv = frameCanvas();
  if (!cv) { $('res').innerHTML = '<span class="note">الكاميرا لسه مجهزتش، جرّب تاني.</span>'; return; }
  ocrBusy = true; $('ocrBtn').disabled = true;
  try {
    $('res').innerHTML = '<span class="note">جاري قراءة الرقم... (أول مرة بيحمّل أداة القراءة ومحتاج نت)</span>';
    await loadTess();
    if (!ocrWorker) {
      ocrWorker = await Tesseract.createWorker('eng');
      await ocrWorker.setParameters({ tessedit_char_whitelist: '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ-/', tessedit_pageseg_mode: '6' });
    }
    const r = await ocrWorker.recognize(cv);
    const cands = ocrCandidates(r.data && r.data.text);
    if (!cands.length) { feedback('warn'); $('res').innerHTML = '<span class="note">مقدرتش أقرا رقم. قرّب الكاميرا من الرقم وخليه جوه الإطار، أو استخدم البحث.</span>'; return; }
    const hit = cands.find(t => resolve(mode, t).item);
    if (hit) { handleScan(hit); return; }
    feedback('warn');
    $('res').innerHTML = '<b>' + esc(cands[0]) + '</b><small>اتقرا لكن مش مطابق لأي صنف. هفتحلك البحث بيه.</small>';
    openSearch(); $('srQ').value = cands[0]; renderSr();
  } catch (e) {
    $('res').innerHTML = '<span class="note">القراءة فشلت: اتأكد من النت وجرّب تاني، أو استخدم البحث.</span>';
  } finally { ocrBusy = false; $('ocrBtn').disabled = false; }
}
$('ocrBtn').onclick = readPrinted;

/* ====== brand picker inside a category ====== */
let brKey = null;
function brandCount(r) { const s = {}; unitsFull(r).forEach(x => { s[brandOf(x.it)] = 1; }); return Object.keys(s).length; }
function brandStats(r) {
  const m = {};
  codesOf(unitsFull(r)).forEach(c => { const b = brandOf(c.it); const o = m[b] = m[b] || { b, t: 0, d: 0 }; o.t++; if (c.ok) o.d++; });
  return Object.keys(m).map(k => m[k]).sort((a, b) => (b.t - b.d) - (a.t - a.d) || a.b.localeCompare(b.b));
}
function renderBrands() {
  const r = cat.rules.find(x => ruleKey(x) === brKey); if (!r) return;
  const q = $('brSearch').value.trim().toUpperCase(), sel = brandsOfRule(r);
  $('brTitle').textContent = '🏷 ' + ruleLabel(r);
  $('brList').innerHTML = brandStats(r).filter(x => !q || x.b.toUpperCase().indexOf(q) >= 0).map(x => {
    const fin = x.d >= x.t;
    return '<div class="rule' + (sel.indexOf(x.b) >= 0 ? ' on' : '') + (fin ? ' done' : '') + '" data-b="' + esc(x.b) + '"><span>' + (fin ? '✅ ' : '') + esc(x.b) + '</span><b>' + x.d + ' / ' + x.t + '</b>' +
      '<div class="pbar"><i style="width:' + Math.round(x.d * 100 / x.t) + '%"></i></div></div>';
  }).join('') || '<p class="note">مفيش نتايج.</p>';
}
function openBrands(k) { brKey = k; $('brSearch').value = ''; $('brSel').classList.remove('hide'); renderBrands(); }
function closeBrands() {
  $('brSel').classList.add('hide');
  if (brKey && myBrands[brKey] && myBrands[brKey].length && myRules.indexOf(brKey) < 0) myRules.push(brKey);
  LS.set('myBrands', myBrands); LS.set('myRules', myRules); renderPickList();
}
$('brList').addEventListener('click', e => {
  const el = e.target.closest('[data-b]'); if (!el || !brKey) return;
  const a = (myBrands[brKey] || []).slice(), b = el.dataset.b, i = a.indexOf(b);
  if (i >= 0) a.splice(i, 1); else a.push(b);
  if (a.length) myBrands[brKey] = a; else delete myBrands[brKey];
  renderBrands();
});
$('brSearch').addEventListener('input', renderBrands);
$('brAll').onclick = () => { if (brKey) { delete myBrands[brKey]; renderBrands(); } };
$('brDone').onclick = closeBrands;

/* ====== admin report ====== */
let lastRep = null;
const pct = (a, b) => b ? Math.round(a * 100 / b) : 0;
const cut = (s, n) => { s = String(s || ''); return s.length > n ? s.slice(0, n - 1) + '…' : s; };
function repDayName(R) { return DAY_AR[R.day] || R.day; }
function missLine(x) {
  const d = x.sys - x.act;
  return cut(x.d, 45) + ' · ' + x.i + (x.s ? ' · ' + x.s : '') + (x.sys > 1 || x.act > 0 ? ' · مطلوب ' + x.sys + ' اتعد ' + x.act : ' · لم يُجرد');
}
function repText(R, full) {
  const T = R.totals, L = [];
  L.push('📊 تقرير جرد Dream 2000 - ' + (R.branchName || ''));
  L.push('اليوم: ' + repDayName(R) + ' | آخر استوك: ' + (R.stockAt || '—'));
  L.push('التقدم: ' + T.done + '/' + T.units + ' (' + pct(T.done, T.units) + '%)');
  if (R.day === 'Week' && R.days.length) L.push('حسب اليوم: ' + R.days.map(d => (DAY_AR[d.d] || d.d) + ' ' + d.done + '/' + d.total).join(' | '));
  L.push('✅ مطابق: ' + T.match + ' | ❌ عجز: ' + T.short + ' (' + T.shortQty + ' قطعة، منها ' + T.uncounted + ' لم يُجرد) | ⚠️ زيادة: ' + T.over + ' (' + T.overQty + ' قطعة)');
  if (R.held && R.held.n) L.push('🟠 زيادة محجوزة للمراجعة (ما اتعدتش): ' + R.held.q + ' قطعة في ' + R.held.n + ' سكان (' + R.held.items + ' صنف)');
  L.push('');
  L.push('— حسب التصنيف —');
  R.groups.forEach(g => {
    L.push('• ' + g.name + ': ' + g.done + '/' + g.units + ' (' + pct(g.done, g.units) + '%)' + (g.shortQty ? ' | ناقص ' + g.shortQty : '') + (g.overQty ? ' | زيادة ' + g.overQty : ''));
    if (full) {
      g.miss.slice(0, 10).forEach(x => L.push('   - ' + missLine(x)));
      if (g.miss.length > 10 || g.missMore) L.push('   ... و ' + (g.short - 10) + ' صنف تاني');
    }
  });
  if (full && R.groups.some(g => g.overs.length)) {
    L.push(''); L.push('— الزيادات —');
    R.groups.forEach(g => g.overs.slice(0, 5).forEach(x => L.push('• ' + cut(x.d, 45) + ' · ' + x.i + ' · مطلوب ' + x.sys + ' اتعد ' + x.act)));
  }
  if (R.notInSystem.length) {
    L.push(''); L.push('— اتسكن وهو مش في السيستم (' + R.notInSystem.length + ') —');
    R.notInSystem.slice(0, full ? 20 : 5).forEach(x => L.push('• ' + x.v + ' × ' + x.q));
  }
  if (R.emps.length) { L.push(''); L.push('👥 الموظفين: ' + R.emps.map(x => x.e + ' (' + x.q + ')').join('، ')); }
  L.push('آخر تحديث: ' + R.at);
  return L.join('\n');
}
function renderRep() {
  const R = lastRep, T = R.totals;
  $('repTitle').textContent = 'تقرير جرد ' + repDayName(R) + (R.branchName ? ' · ' + R.branchName : '');
  $('repNote').textContent = 'آخر استوك: ' + (R.stockAt || '—') + ' · تحديث: ' + R.at;
  let h = '<div class="kpi">' +
    '<div><b>' + pct(T.done, T.units) + '%</b><span>' + T.done + ' / ' + T.units + ' اتعد</span></div>' +
    '<div class="g"><b>' + T.match + '</b><span>مطابق</span></div>' +
    '<div class="r"><b>' + T.shortQty + '</b><span>ناقص (' + T.uncounted + ' لم يُجرد)</span></div>' +
    '<div class="w"><b>' + T.overQty + '</b><span>زيادة (' + T.over + ' صنف)</span></div>' +
    '<div class="w"><b>' + (R.held ? R.held.q : 0) + '</b><span>زائد محجوز للمراجعة (' + (R.held ? R.held.n : 0) + ' سكان)</span></div>' +
    '<div><b>' + R.notInSystem.length + '</b><span>مش في السيستم</span></div>' +
    '<div><b>' + R.emps.length + '</b><span>موظف</span></div></div>';
  if (R.days.length) h += '<div class="sub">التقدم حسب اليوم (الأسبوع كله)</div><div>' + R.days.map(d => '<span class="pc' + (d.total && d.done >= d.total ? ' ok' : '') + '">' + (DAY_AR[d.d] || d.d) + ' ' + d.done + '/' + d.total + '</span>').join('') + '</div>';
  h += '<div class="sub">حسب التصنيف</div>';
  h += R.groups.length ? R.groups.map(g =>
    '<details class="grp"><summary>' + esc(g.name) + ' · ' + g.done + '/' + g.units + ' (' + pct(g.done, g.units) + '%)' +
    (g.shortQty ? ' · <span style="color:#f87171">ناقص ' + g.shortQty + '</span>' : ' · ✅') + (g.overQty ? ' · <span style="color:#fbbf24">زيادة ' + g.overQty + '</span>' : '') +
    '</summary><div class="pbar"><i style="width:' + pct(g.done, g.units) + '%"></i></div>' +
    (g.miss.length ? '<div class="sub">العجز / لم يُجرد</div>' + g.miss.map(x => '<div class="it bad"><div class="v">' + esc(x.d) + '</div><div class="m">' + esc(x.i) + (x.s ? ' · ' + esc(x.s) : '') + ' · مطلوب ' + x.sys + ' · اتعد ' + x.act + '</div></div>').join('') + (g.missMore ? '<p class="note">+ ' + g.missMore + ' صنف تاني مش ظاهرين</p>' : '') : '') +
    (g.overs.length ? '<div class="sub">الزيادة</div>' + g.overs.map(x => '<div class="it warn"><div class="v">' + esc(x.d) + '</div><div class="m">' + esc(x.i) + (x.s ? ' · ' + esc(x.s) : '') + ' · مطلوب ' + x.sys + ' · اتعد ' + x.act + '</div></div>').join('') : '') +
    '</details>').join('') : '<p class="note">مفيش أصناف في جرد اليوم ده.</p>';
  if (R.notInSystem.length) h += '<div class="sub">اتسكن وهو مش في السيستم</div>' + R.notInSystem.map(x => '<div class="it bad"><div class="v">' + esc(x.v) + ' × ' + x.q + '</div></div>').join('');
  if (R.emps.length) h += '<div class="sub">الموظفين (كل سكانات الأسبوع)</div><div>' + R.emps.map(x => '<span class="pc">' + esc(x.e) + ' · ' + x.q + '</span>').join('') + '</div>';
  $('repBody').innerHTML = h;
  $('repMsg').textContent = '';
}
async function copyText(t) {
  try { await navigator.clipboard.writeText(t); return true; }
  catch (e) {
    const a = document.createElement('textarea'); a.value = t; a.style.cssText = 'position:fixed;opacity:0'; document.body.appendChild(a); a.select();
    let ok = false; try { ok = document.execCommand('copy'); } catch (_) {} a.remove(); return ok;
  }
}
$('repBtn').onclick = async () => {
  const r = await adm({ action: 'report', day: $('selRepDay').value }, () => 'التقرير جاهز ✓');
  if (r && r.report) { lastRep = r.report; renderRep(); $('rep').classList.remove('hide'); }
};
$('repCopy').onclick = async () => { $('repMsg').textContent = (await copyText(repText(lastRep, false))) ? 'اتنسخ ✓ الصقه في واتساب' : 'النسخ فشل: استخدم زرار واتساب'; };
$('repCopyFull').onclick = async () => { $('repMsg').textContent = (await copyText(repText(lastRep, true))) ? 'اتنسخ التقرير التفصيلي ✓' : 'النسخ فشل: استخدم زرار واتساب'; };
$('repWa').onclick = () => { window.open('https://wa.me/?text=' + encodeURIComponent(repText(lastRep, false)), '_blank'); };
$('repClose').onclick = () => $('rep').classList.add('hide');

/* ====== employee performance (admin only) ====== */
$('perfWeek').innerHTML = ['الأسبوع الحالي', 'الأسبوع اللي فات'].concat([2, 3, 4, 5, 6, 7].map(n => 'من ' + n + ' أسابيع')).map((t, i) => '<option value="' + i + '">' + t + '</option>').join('');
const perfTime = m => m >= 60 ? Math.floor(m / 60) + ' س ' + (m % 60) + ' د' : m + ' د';
function renderPerf(P) {
  $('perfOut').innerHTML = '<p class="note">' + esc(P.branchName) + ' · من ' + P.from + ' إلى ' + P.to + ' · تقرير الاسكرين اتأكد ' + P.confirmed + ' يوم</p>' +
    (P.list.length ? P.list.map(x =>
      '<details class="grp"><summary><b>' + esc(x.name || x.id) + '</b> · ' + (x.score === null ? 'من غير تقييم' : '<b>' + x.score + '</b> / 100') + '<br><span class="note">' + x.qty + ' قطعة · ' + x.days.length + ' يوم · اسكرين ' + x.conf + ' يوم</span></summary>' +
      (x.score === null ? '' : '<div class="note">الدقة ' + x.pa + ' من 60 (أكواد اتعادت ' + x.bad + ' من ' + x.codes + ')<br>الكمية ' + x.pq + ' من 25<br>السرعة ' + x.ps + ' من 15 (' + x.rate + ' سكان في الساعة)<br>' + x.scans + ' سكان · وقت الشغل ' + perfTime(x.min) + '</div>') +
      x.days.map(d => '<div class="note">' + d.d + ' · من ' + d.first + ' إلى ' + d.last + ' · شغل ' + perfTime(d.min) + '</div>').join('') +
      '</details>').join('') : '<p class="note">مفيش سكانات في الأسبوع ده.</p>');
}
$('perfBtn').onclick = async () => {
  $('perfOut').innerHTML = ''; $('perfBtn').disabled = true;
  const r = await adm({ action: 'perfReport', back: Number($('perfWeek').value) }, () => '');
  $('perfBtn').disabled = false;
  if (r && r.perf) renderPerf(r.perf); else $('perfOut').innerHTML = '<p class="note">' + esc($('admMsg').textContent) + '</p>';
};

/* ====== employees + admin security ====== */
let emps = [];
async function loadEmps() {
  const r = await adm({ action: 'empList' }, () => '');
  if (r) { emps = r.list; renderEmps(); }
}
function renderEmps() {
  const fsel = $('eFilt'), sup = adminScope === 'super';
  fsel.classList.toggle('hide', !sup);
  if (sup) {   // branch filter (super admin only): all / one branch / supervisors
    const cur = fsel.value || '*', cnt = {};
    emps.forEach(x => { const k = x.role === 'supervisor' ? '#sup' : x.branch; cnt[k] = (cnt[k] || 0) + 1; });
    fsel.innerHTML = '<option value="*">كل الفروع (' + emps.length + ')</option>' +
      branchesList.map(b => '<option value="' + esc(b.c) + '">' + esc(b.n) + ' (' + (cnt[b.c] || 0) + ')</option>').join('') +
      '<option value="#sup">Supervisor (' + (cnt['#sup'] || 0) + ')</option>';
    fsel.value = Array.prototype.some.call(fsel.options, o => o.value === cur) ? cur : '*';
  }
  const f = sup ? fsel.value : '*';
  const shown = emps.map((x, i) => ({ x, i })).filter(o => f === '*' || (f === '#sup' ? o.x.role === 'supervisor' : (o.x.role !== 'supervisor' && o.x.branch === f)));
  $('empList').innerHTML = shown.length ? shown.map(({ x, i }) =>
    '<div class="rule" data-ei="' + i + '"><span>' + esc(x.id) + ' · ' + esc(x.name) + ' · ' + esc(brName(x.branch)) + ' · ' + (ROLE_AR[x.role] || '') + (x.active ? '' : ' (موقوف)') + '</span>' +
    '<button class="remBtn" data-tg="' + i + '">' + (x.active ? 'إيقاف' : 'تفعيل') + '</button>' +
    '<button class="danger remBtn" data-del="' + i + '">حذف</button></div>').join('')
    : '<p class="note">' + (emps.length ? 'مفيش موظفين في الفلتر ده.' : 'مفيش موظفين.') + '</p>';
}
$('eFilt').onchange = () => {
  const v = $('eFilt').value;
  if (adminScope === 'super' && v && v !== '*' && v !== '#sup' && Array.prototype.some.call($('eBr').options, o => o.value === v)) $('eBr').value = v;   // new employee defaults to the filtered branch
  renderEmps();
};
$('empList').addEventListener('click', async e => {
  const t = e.target.closest('[data-tg]'), d = e.target.closest('[data-del]'), row = e.target.closest('[data-ei]');
  if (t) { const x = emps[Number(t.dataset.tg)]; if (await adm({ action: 'empSave', id: x.id, name: x.name, active: !x.active }, () => 'اتحفظ ✓')) loadEmps(); return; }
  if (d) { const x = emps[Number(d.dataset.del)]; if (confirm('حذف الموظف ' + x.id + '؟') && await adm({ action: 'empDelete', id: x.id }, () => 'اتحذف ✓')) loadEmps(); return; }
  if (row) { const x = emps[Number(row.dataset.ei)]; $('eId').value = x.id; $('eName').value = x.name; $('ePin').value = ''; if (adminScope === 'super') $('eBr').value = x.branch; $('eRole').value = x.role === 'stock' ? 'staff' : x.role; }
});
$('eSave').onclick = async () => {
  const id = $('eId').value.trim(), name = $('eName').value.trim(), pin = $('ePin').value.trim();
  const ex = emps.find(x => x.id === id);
  if (!id || !name) { $('admMsg').textContent = 'اكتب الرقم والاسم'; return; }
  if (!ex && !pin) { $('admMsg').textContent = 'الموظف الجديد لازم له PIN'; return; }
  if (pin && !/^\d{4,8}$/.test(pin)) { $('admMsg').textContent = 'الـ PIN لازم 4 إلى 8 أرقام'; return; }
  if (await adm({ action: 'empSave', id, name, empPin: pin, active: ex ? ex.active : true, empBranch: adminScope === 'super' ? $('eBr').value : '', role: $('eRole').value }, () => 'اتحفظ ✓')) {
    $('eId').value = ''; $('eName').value = ''; $('ePin').value = ''; loadEmps();
  }
};
$('admPinBtn').onclick = async () => {
  const n = $('newAdm').value.trim();
  if (!/^\d{6,12}$/.test(n)) { $('admMsg').textContent = 'PIN الأدمن 6 إلى 12 رقم'; return; }
  if (!confirm('تغيير PIN الأدمن؟')) return;
  if (await adm({ action: 'setAdminPin', newPin: n }, () => 'اتغير ✓')) { adminPin = n; $('newAdm').value = ''; }
};
$('lkBtn').onclick = async () => {
  const r = await adm({ action: 'lockStats' }, x => x.stats.n ? 'تم ✓' : 'مفيش بيانات لسه، اشتغل بالتطبيق شوية وجرّب تاني');
  if (!r || !r.stats) return;
  const s = r.stats, ms = v => v + ' م.ث';
  $('lkOut').textContent = s.n ? 'آخر ' + s.n + ' عملية (من ' + s.since + ')\nانتهت مهلة الانتظار: ' + s.timeouts +
    '\nالانتظار: متوسط ' + ms(s.wait.avg) + ' · 95% ' + ms(s.wait.p95) + ' · أقصى ' + ms(s.wait.max) +
    '\nالاحتجاز: متوسط ' + ms(s.hold.avg) + ' · 95% ' + ms(s.hold.p95) + ' · أقصى ' + ms(s.hold.max) +
    '\nالأبطأ: ' + s.slow.map(x => x.tag + ' (' + x.n + ' مرة، متوسط ' + ms(x.avg) + '، أقصى ' + ms(x.max) + ')').join(' · ') : 'مفيش بيانات لسه';
  $('lkOut').classList.remove('hide');
};
$('resClrBtn').onclick = async () => { if (await adm({ action: 'releaseAllRes' }, () => 'الحجوزات اتفكت ✓')) loadCatalog(); };


/* ====== super admin: branches ====== */
$('bAdd').onclick = async () => {
  const code = $('bCode').value.trim().toUpperCase(), name = $('bName').value.trim(), sheetId = $('bSheet').value.trim();
  if (!code || !name || !sheetId) { $('admMsg').textContent = 'اكتب كود واسم ورابط الشيت'; return; }
  if (await adm({ action: 'addBranch', code, name, sheetId }, r => 'اتضاف فرع ' + r.result.name + ' ✓')) {
    $('bCode').value = ''; $('bName').value = ''; $('bSheet').value = ''; await loadBranches(); applyScope();
  }
};
$('bPinBtn').onclick = async () => {
  const t = $('bPinBr').value, n = $('bPin').value.trim();
  if (!/^\d{6,12}$/.test(n)) { $('admMsg').textContent = 'PIN الفرع 6 إلى 12 رقم'; return; }
  if (await adm({ action: 'setBranchPin', target: t, newPin: n }, () => 'اتغير PIN أدمن الفرع ✓')) $('bPin').value = '';
};


/* ====== review & corrections (admin / branch manager / supervisor) ====== */
const RV_ACT = { ignore: 'تجاهل', correct: 'تصحيح', add: 'إضافة', recount: 'إعادة جرد', restore: 'استرجاع', approve: 'اعتماد زيادة' };
const RV_ST = { Ignored: 'متجاهل', Recount: 'إعادة جرد', Corrected: 'مصحّح', Manual: 'يدوي', Excess: 'زائد محجوز للمراجعة', Dismissed: 'زيادة مستبعدة', Approved: 'زيادة معتمدة' };
const RV_REASONS = ['سكان غلط', 'منتج تاني', 'كود تالف', 'اتعد مرتين', 'سبب تاني'];
let rvScans = [], rvItem = null, rvAct = null, rvLog = null, rvType = 'all', rvPeriod = 'today', rvTabNow = 'scans';
async function rvApi(body) { const r = await apiRead(body); if (!r || !r.ok) throw new Error((r && r.error) || 'فشل'); return r.result; }
const rvMsg = t => { $('rvMsg').textContent = t || ''; };
function rvTab(t) {
  rvTabNow = t;
  $('rvScans').classList.toggle('hide', t !== 'scans'); $('rvLog').classList.toggle('hide', t !== 'log');
  $('rvTabs').querySelectorAll('[data-rt]').forEach(c => c.classList.toggle('on', c.dataset.rt === t));
  if (t === 'log') rvLoadLog();
}
async function rvSearch() {
  rvMsg('جاري البحث...');
  try {
    const r = await rvApi({ action: 'scanList', q: $('rvQ').value.trim(), limit: 60 });
    rvScans = r.list || []; rvItem = r.item || null; rvRender(); rvMsg(rvScans.length ? '' : 'مفيش سكانات مطابقة');
  } catch (e) { rvMsg('فشل: ' + e.message); }
}
function rvRender() {
  let h = '';
  if (rvItem) {
    const it = rvItem;
    h += '<div class="rule" style="cursor:default"><span>' + esc(it.d) + '</span><b>السيستم ' + it.sys + ' · اتعد ' + it.act + '</b>' +
      '<span class="note">' + esc(it.i) + (it.hs ? ' · بسيريال' : '') + ' · ' + it.scans + ' سكان' + (it.rc ? ' · ⏳ إعادة جرد مطلوبة' : '') + '</span>' +
      '<div class="row" style="margin:6px 0 0;flex-wrap:wrap"><button data-ra="add">' + ic('plus') + 'إضافة عدد يدوي</button><button class="danger" data-ra="recount">' + ic('refresh') + 'إعادة جرد للكود</button></div></div>';
  } else h += '<div class="row"><button data-ra="add">' + ic('plus') + 'إضافة عدد يدوي لصنف</button></div>';
  h += rvScans.map(s => {
    const dead = s.q <= 0, label = RV_ST[s.st] || (STATUS[s.st] ? STATUS[s.st][0] : s.st);
    let b = '';
    if (!dead) b = '<button class="danger" data-ra="ignore" data-id="' + esc(s.id) + '">' + ic('ban') + 'تجاهل</button>' + (!s.s && s.i ? '<button data-ra="correct" data-id="' + esc(s.id) + '">' + ic('edit') + 'تصحيح</button>' : '');
    else if (s.st === 'Excess') b = '<button data-ra="approve" data-id="' + esc(s.id) + '">' + ic('plus') + 'اعتماد الزيادة</button><button class="danger" data-ra="ignore" data-id="' + esc(s.id) + '">' + ic('ban') + 'استبعاد</button>';
    else if (s.st === 'Dismissed' && s.h > 0) b = '<button data-ra="approve" data-id="' + esc(s.id) + '">' + ic('plus') + 'اعتماد الزيادة</button>';
    else if (s.st === 'Ignored' || s.st === 'Recount') b = '<button data-ra="restore" data-id="' + esc(s.id) + '">' + ic('undo') + 'استرجاع</button>';
    return '<div class="rule" style="cursor:default' + (dead ? ';opacity:.65' : '') + '"><span>' + esc(s.d || s.v) + '</span><b>' + (s.st === 'Excess' ? 'زائد × ' + s.h : s.st === 'Dismissed' && s.h ? 'مستبعد × ' + s.h : dead ? 'متجاهل' : 'الكمية ' + s.q) + '</b>' +
      '<span class="note">' + esc(s.t) + ' · ' + esc(s.e) + ' · ' + esc(s.v) + (s.s ? ' · سيريال ' + esc(s.s) : '') + ' · ' + esc(label) + (s.ty === 'Check' ? ' · بالتشيك' : '') + '</span>' +
      (b ? '<div class="row" style="margin:6px 0 0;flex-wrap:wrap">' + b + '</div>' : '') + '</div>';
  }).join('');
  $('rvList').innerHTML = h;
}
function raOpen(kind, id) {
  const s = rvScans.find(x => x.id === id) || null;
  rvAct = { kind: kind, id: id, reason: '' };
  const code = kind === 'correct' ? (s ? s.i : '') : (rvItem ? rvItem.i : (s ? s.i : ''));
  $('raTitle').textContent = kind === 'ignore' && s && s.st === 'Excess' ? 'استبعاد الزيادة' : { ignore: 'تجاهل السكان', correct: 'تصحيح السكان', add: 'إضافة عدد يدوي', recount: 'إعادة جرد للكود' }[kind];
  $('raInfo').textContent = kind === 'ignore' && s.st === 'Excess' ? (s.d || s.v) + ' · زيادة ' + s.h + ' · ' + s.e + '. هتفضل برة العدد، وتقدر تعتمدها بعدين لو اتضح إنها صح.'
    : kind === 'ignore' ? (s.d || s.v) + ' · الكمية ' + s.q + ' · ' + s.e + '. هيتشال من الحساب ويفضل في السجل وتقدر تسترجعه.'
    : kind === 'correct' ? 'غيّر الكمية أو كود الصنف. السكان الأصلي بيتسجل في تقرير المراجعة.'
    : kind === 'recount' ? 'هيتجاهل كل سكانات الكود ده' + (rvItem ? ' (' + rvItem.scans + ' سكان · ' + rvItem.act + ' قطعة)' : '') + ' ويرجع للمتبقي من الصفر.'
    : 'ضيف عدد لصنف من غير سكان. لو الصنف بسيريال اكتب السيريال بس.';
  $('raItemRow').classList.toggle('hide', kind === 'ignore');
  $('raItem').value = code; $('raItem').disabled = kind === 'recount';
  $('raQtyRow').classList.toggle('hide', kind === 'ignore' || kind === 'recount'); $('raQty').value = kind === 'correct' && s ? s.q : '';
  $('raSerRow').classList.toggle('hide', kind !== 'add'); $('raSer').value = '';
  $('raNote').value = ''; $('raMsg').textContent = '';
  $('raReasons').innerHTML = RV_REASONS.map(r => '<span class="chip" data-rr="' + esc(r) + '">' + esc(r) + '</span>').join('');
  $('raGo').className = kind === 'ignore' || kind === 'recount' ? 'danger' : 'pri';
  $('rvAct').classList.remove('hide');
}
$('raReasons').addEventListener('click', e => {
  const c = e.target.closest('[data-rr]'); if (!c || !rvAct) return;
  rvAct.reason = rvAct.reason === c.dataset.rr ? '' : c.dataset.rr;
  $('raReasons').querySelectorAll('[data-rr]').forEach(x => x.classList.toggle('on', x.dataset.rr === rvAct.reason));
});
$('raCancel').onclick = () => $('rvAct').classList.add('hide');
$('raGo').onclick = async () => {
  const a = rvAct; if (!a) return;
  const base = { reason: a.reason, note: $('raNote').value.trim() };
  let body;
  if (a.kind === 'ignore') body = { action: 'scanIgnore', ids: [a.id] };
  else if (a.kind === 'correct') body = { action: 'scanCorrect', id: a.id, qty: $('raQty').value, item: $('raItem').value.trim() };
  else if (a.kind === 'add') body = { action: 'scanAdd', item: $('raItem').value.trim(), qty: $('raQty').value, serial: $('raSer').value.trim() };
  else body = { action: 'itemRecount', item: $('raItem').value.trim() };
  $('raGo').disabled = true; $('raMsg').textContent = 'جاري التنفيذ...';
  try {
    const r = await rvApi(Object.assign(body, base));
    $('rvAct').classList.add('hide'); toast('اتنفذ ✓ (' + (r.changed || 0) + ')');
    if (rvTabNow === 'log') rvLoadLog(); else rvSearch();
  } catch (e) { $('raMsg').textContent = 'فشل: ' + e.message; } finally { $('raGo').disabled = false; }
};
async function rvLoadLog() {
  rvMsg('جاري التحميل...');
  try {
    let since = '';
    if (rvPeriod === 'today') since = todayTxt(); else if (rvPeriod === 'week') { const d = new Date(); d.setDate(d.getDate() - 6); since = d.toLocaleDateString('en-CA'); }
    rvLog = await rvApi({ action: 'revReport', since: since }); rvRenderLog(); rvMsg('');
  } catch (e) { rvMsg('فشل: ' + e.message); }
}
const rvRows = () => !rvLog ? [] : (rvType === 'all' ? rvLog.rows : rvLog.rows.filter(r => r.a === rvType));
function rvRenderLog() {
  const L = rvLog; if (!L) return;
  $('rvPeriod').innerHTML = [['today', 'اليوم'], ['week', 'آخر 7 أيام'], ['all', 'الكل']].map(p => '<span class="chip' + (p[0] === rvPeriod ? ' on' : '') + '" data-rpd="' + p[0] + '">' + p[1] + '</span>').join('');
  $('rvType').innerHTML = ['all', 'ignore', 'correct', 'add', 'recount', 'restore', 'approve'].map(t => '<span class="chip' + (t === rvType ? ' on' : '') + '" data-rtp="' + t + '">' + (t === 'all' ? 'الكل' : RV_ACT[t] + (L.sum[t] ? ' (' + L.sum[t].n + ')' : '')) + '</span>').join('');
  const rows = rvRows(), net = rows.reduce((a, r) => a + ((Number(r.qa) || 0) - (Number(r.qb) || 0)), 0);
  $('rvSum').innerHTML = '<p class="note">' + rows.length + ' تعديل · الأثر الصافي على العدد: ' + (net > 0 ? '+' : '') + net + ' قطعة' + (L.rows.length >= 400 ? ' · ظاهر آخر 400' : '') + '</p>';
  $('rvLogList').innerHTML = rows.length ? rows.map(r => '<div class="it"><div class="v"><span class="tag">' + esc(RV_ACT[r.a] || r.a) + '</span> ' + esc(r.i || '—') + (r.ib ? ' (كان ' + esc(r.ib) + ')' : '') + '</div><div class="m">' + esc(r.t) + ' · ' + esc(r.by) + (r.sc ? ' · السكان من ' + esc(r.sc) : '') +
    ' · كمية ' + (r.qb === '' ? '—' : r.qb) + ' ← ' + (r.qa === '' ? '—' : r.qa) + (r.s ? ' · سيريال ' + esc(r.s) : '') + (r.rs ? ' · السبب: ' + esc(r.rs) : '') + (r.nt ? ' · ' + esc(r.nt) : '') + '</div></div>').join('') : '<p class="note">مفيش تعديلات.</p>';
}
function rvText() {
  const rows = rvRows();
  return ['📝 تقرير مراجعة الجرد · ' + todayTxt(), rows.length + ' تعديل', ''].concat(rows.map(r => '• ' + r.t + ' · ' + r.by + ': ' + (RV_ACT[r.a] || r.a) + ' ' + (r.i || '') + (r.ib ? ' (كان ' + r.ib + ')' : '') + (r.s ? ' سيريال ' + r.s : '') + ' ' + (r.qb === '' ? '—' : r.qb) + '←' + (r.qa === '' ? '—' : r.qa) + (r.rs ? ' · ' + r.rs : '') + (r.nt ? ' · ' + r.nt : ''))).join('\n');
}
$('repRv').onclick = () => { rvScans = []; rvItem = null; rvRender(); rvMsg(''); $('rv').classList.remove('hide'); rvTab('scans'); };
$('rvBack').onclick = () => $('rv').classList.add('hide');
$('rvTabs').addEventListener('click', e => { const c = e.target.closest('[data-rt]'); if (c) rvTab(c.dataset.rt); });
$('rvGo').onclick = rvSearch;
$('rvQ').addEventListener('keydown', e => { if (e.key === 'Enter') rvSearch(); });
$('rvList').addEventListener('click', async e => {
  const b = e.target.closest('[data-ra]'); if (!b) return;
  if (b.dataset.ra === 'restore' || b.dataset.ra === 'approve') {
    if (!confirm(b.dataset.ra === 'approve' ? 'تعتمد الزيادة دي وتتحسب في العدد؟' : 'تسترجع السكان ده؟')) return;
    try { const r = await rvApi({ action: 'scanRestore', ids: [b.dataset.id] }); toast((b.dataset.ra === 'approve' ? 'اتعتمدت الزيادة ✓ (' : 'اتسترجع ✓ (') + (r.changed || 0) + ')'); rvSearch(); } catch (err) { rvMsg('فشل: ' + err.message); }
  } else raOpen(b.dataset.ra, b.dataset.id);
});
$('rvPeriod').addEventListener('click', e => { const c = e.target.closest('[data-rpd]'); if (c) { rvPeriod = c.dataset.rpd; rvLoadLog(); } });
$('rvType').addEventListener('click', e => { const c = e.target.closest('[data-rtp]'); if (c) { rvType = c.dataset.rtp; rvRenderLog(); } });
$('rvCopy').onclick = async () => toast((await copyText(rvText())) ? 'اتنسخ التقرير ✓' : 'مقدرتش أنسخ');
$('rvWa').onclick = () => { window.open('https://wa.me/?text=' + encodeURIComponent(rvText()), '_blank'); };


/* ====== private control sheet (super admin) ====== */
async function loadCtl() {
  try {
    const r = await apiPost({ action: 'ctlStatus', pin: adminPin, branch: adminBranch });
    if (!r.ok) throw new Error(r.error);
    const s = r.result;
    $('ctlMove').classList.toggle('hide', s.moved);
    $('ctlClean').classList.toggle('hide', !(s.moved && s.leftInHome.length));
    $('ctlNote').textContent = !s.moved ? '✗ الموظفين وملخص الفروع لسه في شيت السيوف' : s.leftInHome.length ? '✓ اتنقلوا لشيت خاص، فاضل نسخ قديمة في شيت السيوف: ' + s.leftInHome.join('، ') : '✓ الموظفين وملخص الفروع في شيت خاص، وشيت السيوف فيه بيانات السيوف بس';
  } catch (e) { $('admMsg').textContent = 'فشل تحميل حالة الشيت الخاص: ' + e.message; }
}
$('ctlMoveBtn').onclick = async () => {
  if (!confirm('هيتنسخ الموظفين وملخص الفروع وسجل العمليات للشيت الجديد، وبعدها التطبيق يشتغل منه. النسخ القديمة بتفضل لحد ما تمسحها بنفسك. متأكد؟')) return;
  $('ctlMoveBtn').disabled = true;
  try { if (await adm({ action: 'ctlMove', url: $('ctlUrl').value }, r => 'اتنقل ✓ موظفين: ' + (r.result.Employees || 0))) { $('ctlUrl').value = ''; loadCtl(); } } finally { $('ctlMoveBtn').disabled = false; }
};
$('ctlCleanBtn').onclick = async () => {
  if (!confirm('هيتمسح تاب الموظفين وملخص الفروع وسجل العمليات من شيت السيوف (النسخة الجديدة في الشيت الخاص). متأكد إنك راجعت الشيت الجديد؟')) return;
  if (await adm({ action: 'ctlClean' }, r => 'اتمسح من شيت السيوف: ' + (r.result.join('، ') || 'مفيش حاجة'))) loadCtl();
};

/* ====== stock upload from the staff UI (any staff, before the count page) ====== */
$('stkBtn').onclick = () => {
  $('stkMsg').textContent = '';
  $('stkNote').textContent = 'آخر استوك: ' + ((cat && cat.stockAt) || 'مفيش') + (cat && cat.stockBy ? ' (رفعه ' + cat.stockBy + ')' : '') + '. ارفع تقرير Inventory Balance الجديد (xlsx). بيستبدل القديم.';
  $('stkUp').classList.remove('hide');
};
$('stkClose').onclick = () => $('stkUp').classList.add('hide');
$('stkGo').onclick = () => {
  const f = $('stkFile').files[0];
  if (!f) { $('stkMsg').textContent = 'اختار الملف الأول'; return; }
  if (!confirm('هيتم استبدال استوك فرعك بالملف ده. متأكد؟')) return;
  $('stkGo').disabled = true; $('stkMsg').textContent = 'جاري الرفع... (ممكن ياخد نص دقيقة)';
  const fr = new FileReader();
  fr.onload = async () => {
    try {
      const r = await apiPost({ action: 'import', name: f.name, b64: String(fr.result).split(',')[1] });
      if (!r.ok) throw new Error(r.error);
      $('stkMsg').textContent = 'تم ✓ ' + r.summary.items + ' صنف، منهم ' + r.summary.serialItems + ' بسيريال' + (r.summary.supplies ? ' · ' + r.summary.supplies + ' كود IT مستبعد من الجرد' : '');
      $('stkFile').value = '';
      await loadCatalog();
      if (isValidCat(cat)) { showPick(); loadProgress(); $('stkNote').textContent = 'آخر استوك: ' + (cat.stockAt || ''); }
    } catch (e) { $('stkMsg').textContent = 'فشل: ' + e.message; }
    finally { $('stkGo').disabled = false; }
  };
  fr.readAsDataURL(f);
};

/* ====== supervisor: read-only overview + report for all branches ====== */
let supData = [];
function openSup() {
  $('login').classList.add('hide'); $('sup').classList.remove('hide');
  $('supDay').innerHTML = '<option value="">اليوم الحالي</option><option value="Week">الأسبوع كله</option>' + ADM_DAYS.map(d => '<option value="' + d + '">' + DAY_AR[d] + '</option>').join('');
  loadOverview();
}
async function loadOverview(force) {
  $('supMsg').textContent = force === true ? 'جاري تحديث كل الفروع الآن... (ممكن ياخد شوية)' : 'جاري تحميل ملخص الفروع...';
  try {
    const r = await apiRead({ action: 'overview', force: force === true });
    if (!r || !r.ok) throw new Error((r && r.error) || 'error');
    supData = r.list; renderSup();
    const t = r.at ? new Date(r.at) : null, hh = t ? String(t.getHours()).padStart(2, '0') + ':' + String(t.getMinutes()).padStart(2, '0') : '';
    $('supMsg').textContent = t ? 'آخر تحديث للملخص: ' + hh + (r.cached ? ' (من الشيت الرئيسي). اضغط تحديث الآن لو عايز أحدث أرقام' : ' (لحظي)') : '';
  } catch (e) { $('supMsg').textContent = 'فشل: ' + e.message; }
}
const SUP_SORTS = { name: 'الاسم', prog: 'الأقل إنجازًا', short: 'أعلى عجز فعلي', over: 'أعلى زيادة' };
let supSort = LS.get('supSort', 'name'); if (!SUP_SORTS[supSort]) supSort = 'name';
// عجز فعلي = الناقص من اللي اتعد فعلًا (من غير الأصناف اللي لسه ما اتعدتش). لو الملخص قديم ومفيهوش الرقم ده نرجع للناقص الكلي
const realShort = T => T.uncountedQty === undefined ? null : Math.max(0, (T.shortQty || 0) - (T.uncountedQty || 0));
const supVal = x => ({ prog: -pct(x.totals.done, x.totals.units), short: realShort(x.totals) === null ? x.totals.shortQty : realShort(x.totals), over: x.totals.overQty })[supSort];
const SUP_START_H = 13;   // a branch with scheduled items and 0 counted after this hour is flagged "not started"
const DAY_ORD = ['Sat', 'Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
function supAlerts() {
  const h = new Date().getHours(), out = [];
  supData.forEach(x => {
    if (x.err) { out.push({ c: x.c, n: x.n, why: 'خطأ في قراءة الفرع: ' + x.err }); return; }
    const D = x.daily;
    if (D && D.on) {   // تقرير جرد الاسكرين اليومي: ما اتأكدش بعد الساعة، أو متأكد وفيه فرق
      if (!D.conf && h >= SUP_START_H) out.push({ c: x.c, n: x.n, why: D.n ? 'ما أكّدش تقرير جرد الاسكرين اليومي (سجّل ' + D.done + ' من ' + D.n + ')' : 'ما رفعش ملف تقرير جرد الاسكرين اليومي' });
      else if (D.conf && D.bad > 0) out.push({ c: x.c, n: x.n, why: 'تقرير جرد الاسكرين اليومي فيه فرق في ' + D.bad + ' صنف (إجمالي ' + (D.diff > 0 ? '+' : '') + D.diff + ')' });
    }
    if (D && D.m && D.m.st === 'bad') {
      out.push({ c: x.c, n: x.n, why: 'نسبة هالك الاسكرين ' + D.m.pct + '% (فوق 10%): هالك ' + D.m.waste + ' من مبيعات ' + D.m.sales });
    }
    const T = x.totals;
    if (!T || !(T.units > 0)) return;
    if (!(T.done > 0) && h >= SUP_START_H) out.push({ c: x.c, n: x.n, why: 'ما بدأش الجرد (لسه 0 من ' + T.units + ')' });
    if (x.held && x.held.n > 0) out.push({ c: x.c, n: x.n, why: 'زائد محجوز للمراجعة: ' + x.held.q + ' قطعة في ' + x.held.n + ' سكان' });
  });
  return out;
}
function weekStrip(x) {   // per-day progress of the week (Sat..Fri): green >= 95%, amber = a past day still behind, outlined = today
  const ds = (x.days || []).filter(d => d.total > 0);
  if (!ds.length) return '';
  const ti = DAY_ORD.indexOf(x.day);
  return '<div class="wk">' + ds.map(d => {
    const p = pct(d.done, d.total), di = DAY_ORD.indexOf(d.d), behind = ti >= 0 && di >= 0 && di < ti && p < 95;
    return '<span class="' + (p >= 95 ? 'ok' : behind ? 'no' : '') + (d.d === x.day ? ' now' : '') + '">' + (DAY_AR[d.d] || esc(d.d)) + ' ' + p + '%</span>';
  }).join('') + '</div>';
}
function renderSup() {
  const live = supData.filter(x => !x.err && x.totals && x.totals.units > 0), idle = supData.filter(x => x.err || !x.totals || !(x.totals.units > 0));
  const sd = live.reduce((a, x) => a + x.totals.done, 0), su = live.reduce((a, x) => a + x.totals.units, 0);
  const sShort = live.reduce((a, x) => a + (supVal0(x)), 0), sOver = live.reduce((a, x) => a + (x.totals.overQty || 0), 0);
  function supVal0(x) { const r = realShort(x.totals); return r === null ? (x.totals.shortQty || 0) : r; }
  $('supKpi').innerHTML = live.length || idle.length
    ? '<div class="kpi"><div class="g"><b>' + pct(sd, su) + '%</b><span>متوسط الإنجاز</span></div><div class="r"><b>' + sShort + '</b><span>عجز فعلي</span></div><div class="w"><b>' + sOver + '</b><span>زيادة</span></div></div>' +
      '<p class="note">' + live.length + ' فرع فيه جرد · ' + idle.length + ' من غير جرد اليوم أو فيه خطأ</p>'
    : '';
  const al = supAlerts();
  $('supAlert').innerHTML = al.length
    ? '<div class="rule top" style="display:block;cursor:default"><b>⚠ فروع محتاجة متابعة (' + al.length + ')</b>' + al.map(a => '<div class="note" data-sb="' + esc(a.c) + '" style="cursor:pointer;margin-top:6px"><b>' + esc(a.n) + '</b> · ' + esc(a.why) + '</div>').join('') + '</div>'
    : (live.length ? '<p class="note">✅ مفيش فروع محتاجة متابعة دلوقتي</p>' : '');
  $('supSort').innerHTML = Object.keys(SUP_SORTS).map(k => '<span class="chip' + (k === supSort ? ' on' : '') + '" data-ss="' + k + '">' + SUP_SORTS[k] + '</span>').join('');
  const sorted = live.slice().sort((a, b) => supSort === 'name' ? String(a.n).localeCompare(String(b.n), 'ar') : (supSort === 'prog' ? 0 : supVal(b) - supVal(a)));
  if (supSort === 'prog') sorted.sort((a, b) => pct(a.totals.done, a.totals.units) - pct(b.totals.done, b.totals.units));
  const row = (x, i) => {
    const T = x.totals, p = pct(T.done, T.units), rs = realShort(T), top = supSort !== 'name' && i < 3;
    const main = supSort === 'short' ? 'عجز فعلي ' + (rs === null ? T.shortQty : rs) : supSort === 'over' ? 'زيادة ' + T.overQty : T.done + ' / ' + T.units + ' (' + p + '%)';
    return '<div class="rule' + (top ? ' top' : '') + '" data-sb="' + esc(x.c) + '"><span>' + (supSort !== 'name' ? '<span class="tag' + (top ? ' warn' : '') + '">#' + (i + 1) + '</span> ' : '') + esc(x.n) + '</span><b>' + main + '</b>' +
      '<div class="pbar"><i style="width:' + p + '%"></i></div>' +
      '<span class="note">' + T.done + '/' + T.units + ' (' + p + '%) · عجز فعلي ' + (rs === null ? '—' : rs) + ' · لسه ما اتعدش ' + (T.uncounted || 0) + ' · زيادة ' + T.overQty + ' · ' + (x.held && x.held.q ? 'زائد محجوز ' + x.held.q + ' · ' : '') + x.emps + ' موظف · استوك: ' + esc(x.stockAt || '—') + '</span>' + weekStrip(x) + '</div>';
  };
  const idleRow = x => x.err
    ? '<div class="rule" data-sb="' + esc(x.c) + '"><span>' + esc(x.n) + '</span><b>خطأ: ' + esc(x.err) + '</b></div>'
    : '<div class="rule" data-sb="' + esc(x.c) + '"><span>' + esc(x.n) + '</span><b>مفيش جرد النهاردة</b></div>';
  $('supBody').innerHTML = (sorted.map(row).join('') + idle.map(idleRow).join('')) || '<p class="note">مفيش فروع.</p>';
  if (!$('supSendBox').classList.contains('hide')) renderSend();
}
/* ---- one-tap WhatsApp reports (free: opens WhatsApp with the text ready; the supervisor presses Send) ---- */
const todayTxt = () => new Date().toLocaleDateString('en-CA');
function waTextBranch(x) {
  const T = x.totals, rs = realShort(T);
  return ['📋 تقرير جرد Dream 2000', 'فرع ' + x.n + ' · ' + todayTxt(), 'الإنجاز: ' + pct(T.done, T.units) + '% (' + T.done + '/' + T.units + ')', 'مطابق: ' + (T.match || 0) + ' صنف',
    'عجز فعلي: ' + (rs === null ? T.shortQty : rs) + ' قطعة', 'زيادة: ' + (T.overQty || 0) + ' قطعة'].concat(x.held && x.held.q ? ['زائد محجوز للمراجعة: ' + x.held.q + ' قطعة'] : []).concat([ 'لم يُجرد بعد: ' + (T.uncounted || 0) + ' صنف', 'آخر استوك: ' + (x.stockAt || '—')]).join('\n');
}
function waTextAll(live) {
  let sd = 0, su = 0, ss = 0, so = 0;
  live.forEach(x => { sd += x.totals.done; su += x.totals.units; const r = realShort(x.totals); ss += r === null ? (x.totals.shortQty || 0) : r; so += x.totals.overQty || 0; });
  return ['📊 ملخص جرد Dream 2000 · ' + todayTxt(), 'متوسط الإنجاز: ' + pct(sd, su) + '% · عجز فعلي: ' + ss + ' · زيادة: ' + so, ''].concat(live.map(x => {
    const r = realShort(x.totals);
    return '• ' + x.n + ': ' + pct(x.totals.done, x.totals.units) + '% · عجز فعلي ' + (r === null ? x.totals.shortQty : r) + ' · زيادة ' + (x.totals.overQty || 0);
  })).join('\n');
}
const supLive = () => supData.filter(x => !x.err && x.totals && x.totals.units > 0).sort((a, b) => String(a.n).localeCompare(String(b.n), 'ar'));
function renderSend() {
  const live = supLive();
  if (!live.length) { $('supSendBox').innerHTML = '<p class="note">مفيش فروع فيها جرد النهاردة.</p>'; return; }
  $('supSendBox').innerHTML = '<p class="note">دوس على زرار الفرع هيفتح واتساب والتقرير جاهز، وإنت بتختار المدير وتدوس إرسال.</p>' +
    live.map(x => {
      const btns = '<button class="pri" data-sw="' + esc(x.c) + '"><i data-ic="send"></i>فتح واتساب</button>';
      return '<div class="rule" style="cursor:default"><span>' + esc(x.n) + '</span><b>' + pct(x.totals.done, x.totals.units) + '%</b><div class="row" style="margin:6px 0 0;flex-wrap:wrap">' + btns + '</div></div>';
    }).join('') +
    '<div class="rule" style="cursor:default"><span>ملخص كل الفروع</span><div class="row" style="margin:6px 0 0"><button id="swAll"><i data-ic="send"></i>فتح واتساب</button><button id="swCopy"><i data-ic="copy"></i>نسخ</button></div></div>';
  $('supSendBox').querySelectorAll('i[data-ic]').forEach(e => { e.outerHTML = ic(e.dataset.ic); });
}
$('supSendBtn').onclick = () => { const b = $('supSendBox'); b.classList.toggle('hide'); if (!b.classList.contains('hide')) renderSend(); };
$('supSendBox').addEventListener('click', async e => {
  const t = e.target.closest('button'); if (!t) return;
  if (t.dataset.sw) {
    const x = supData.find(v => v.c === t.dataset.sw);
    if (x) window.open('https://wa.me/?text=' + encodeURIComponent(waTextBranch(x)), '_blank');
  } else if (t.id === 'swAll') window.open('https://wa.me/?text=' + encodeURIComponent(waTextAll(supLive())), '_blank');
  else if (t.id === 'swCopy') toast((await copyText(waTextAll(supLive()))) ? 'اتنسخ الملخص ✓' : 'مقدرتش أنسخ');
});
$('supSort').addEventListener('click', e => { const c = e.target.closest('[data-ss]'); if (!c) return; supSort = c.dataset.ss; LS.set('supSort', supSort); renderSup(); });
$('supAlert').addEventListener('click', e => { const el = e.target.closest('[data-sb]'); if (!el) return; const t = $('supBody').querySelector('[data-sb="' + el.dataset.sb + '"]'); if (t) t.click(); });
$('supBody').addEventListener('click', async e => {
  const el = e.target.closest('[data-sb]'); if (!el) return;
  supBranch = el.dataset.sb; $('supMsg').textContent = 'جاري تحميل التقرير...';
  try {
    const r = await apiRead({ action: 'report', day: $('supDay').value });
    if (!r || !r.ok) throw new Error((r && r.error) || 'error');
    lastRep = r.report; renderRep(); $('rep').classList.remove('hide'); $('supMsg').textContent = '';
  } catch (e2) { $('supMsg').textContent = 'فشل: ' + e2.message; }
});
$('supRefresh').onclick = () => loadOverview(true);
$('supOut').onclick = () => { pushStop(); forgetPhone(); supBranch = ''; token = ''; emp = ''; role = ''; $('sup').classList.add('hide'); $('login').classList.remove('hide'); };


/* ====== تقرير جرد الاسكرين اليومي: entry + confirm + WhatsApp image + admin list + supervisor table ====== */
const DLY_NAME = 'تقرير جرد الاسكرين اليومي';
const localDay = () => { const d = new Date(); d.setMinutes(d.getMinutes() - d.getTimezoneOffset()); return d.toISOString().slice(0, 10); };
let dlyRows = [], dlyDel = [], dlyDirty = false, dlyD = null, dlyBlob = null, dlyUrl = '', dlyStat = null;
const dlyNum = v => (v === '' || v == null) ? '' : Number(v);
const dlyDiff = r => (r.a === '' || r.a == null) ? null : Number(r.a) - ((Number(r.q) || 0) - (Number(r.w) || 0));   // الفعلي − (الكمية − الهالك)
const dlyFmt = d => d === null ? '—' : (d > 0 ? '+' + d : String(d));
const dlyCls = d => 'df ' + (d === null ? '' : d === 0 ? 'ok' : 'bad');
const dlyDir = s => /[\u0600-\u06FF]/.test(String(s)) ? 'rtl' : 'ltr';
const dlyTime = c => c ? String(c.at).slice(11) : '';
function dlyStats(rows) {   // مطابق (أصناف) / عجز (قطع) / زيادة (قطع)
  const o = { m: 0, s: 0, o: 0 };
  rows.forEach(r => { const df = dlyDiff(r); if (df === null) return; if (df === 0) o.m++; else if (df < 0) o.s -= df; else o.o += df; });
  return o;
}
function dlyRender() {
  $('dlyList').innerHTML = dlyRows.length ? dlyRows.map((r, i) => {
    if (r.x) {
      return '<div class="dli" data-i="' + i + '" style="border-color:rgba(245,158,11,.7)"><div class="t">صنف زيادة <span class="tag warn">خارج السيستم</span></div>' +
        '<div class="g" style="grid-template-columns:1fr 1fr"><div><label>الكود</label><input type="text" dir="ltr" autocomplete="off" data-f="id" value="' + esc(r.id || '') + '"></div>' +
        '<div><label>العدد</label><input type="number" inputmode="numeric" min="1" data-f="a" value="' + (r.a === '' || r.a == null ? '' : r.a) + '"></div></div>' +
        '<div class="row"><input type="text" autocomplete="off" data-f="d" placeholder="الاسم (اختياري)" value="' + esc(r.d || '') + '"><button class="danger remBtn" data-delx="' + i + '">حذف</button></div></div>';
    }
    const d = dlyDiff(r);
    return '<div class="dli" data-i="' + i + '"><div class="t">' + esc(r.d || '—') + '</div><div class="c">' + esc(r.id) + ' · الكمية بالسيستم: <b>' + r.q + '</b></div>' +
      '<div class="g"><div><label>هالك (من أول الشهر)</label><input type="number" inputmode="numeric" min="0" data-f="w" value="' + (r.w === '' || r.w == null ? '' : r.w) + '"></div>' +
      '<div><label>فعلي</label><input type="number" inputmode="numeric" min="0" data-f="a" value="' + (r.a === '' || r.a == null ? '' : r.a) + '"></div>' +
      '<div><label>الفرق</label><div class="' + dlyCls(d) + '">' + dlyFmt(d) + '</div></div></div></div>';
  }).join('') : '<p class="note">مفيش أصناف النهارده. ارفع ملف Inventory Balance بتاع النهارده.</p>';
}
const WST = { ok: ['#4ade80', '🟢 تمام'], bad: ['#f87171', '🔴 مشكلة (فوق 10%)'], na: ['#8fa3b8', ''] };
function dlyMonthRender(m, day) {
  const el = $('dlyMonth');
  if (!m) { el.classList.add('hide'); return; }
  el.classList.remove('hide');
  const c = WST[m.st] || WST.na;
  let h = '<b>هالك الشهر · ' + esc(m.ym) + '</b><div style="margin-top:6px;line-height:1.9">';
  if (m.hasSales) {
    h += 'مبيعات الاسكرين: <b>' + m.sales + '</b> · الهالك: <b>' + m.waste + '</b> · النسبة: <b style="color:' + c[0] + '">' + (m.pct === null ? '—' : m.pct + '%') + '</b> ' + c[1] +
      '<div class="note">الفترة: ' + esc(m.from) + ' ← ' + esc(m.to) + ' · أيام متأكدة ' + m.days.rec + ' من ' + m.days.tot + (day && m.to < day ? ' · ⚠ تقرير المبيعات قديم، ارفع الأحدث' : '') + '</div>' +
      '<details class="grp"><summary>المبيعات حسب البائع (' + m.by.length + ')</summary>' + m.by.map(p => '<div class="note">' + esc(p.n) + ' · ' + p.q + '</div>').join('') + '</details>';
  } else h += 'تقرير مبيعات الاسكرين لسه ما اترفعش. الهالك لحد دلوقتي: <b>' + m.waste + '</b>. ارفع التقرير (من أول الشهر) عشان تظهر النسبة.';
  el.innerHTML = h + '</div>';
}
function dlySet(d) {
  dlyD = d; dlyRows = (d.rows || []).map(r => Object.assign({}, r)); dlyDel = []; dlyDirty = false;
  const empty = d.cfg && !d.cfg.kw.length && !d.cfg.ids.length;
  $('dlyNote').textContent = 'تقرير يوم ' + d.day + (empty ? ' · قايمة الأصناف فاضية: مدير الفرع يحددها من شاشة الأدمن (قسم 9).' : '. ارفع ملف Inventory Balance بتاع النهارده، وبعدين دخّل الهالك والفعلي. الهالك تراكمي من أول الشهر (بيتكمل من آخر تسجيل): زوّد عليه لو زاد، وصفّره لو اتحوّل في السيستم. الفرق = الفعلي − (الكمية − الهالك).');
  $('dlyConf').innerHTML = d.conf ? '✅ اتأكد بواسطة ' + esc(d.conf.by) + ' الساعة ' + esc(dlyTime(d.conf)) + (d.conf.n > 1 ? ' (تأكيد رقم ' + d.conf.n + ')' : '') : '';
  $('dlyConfirm').textContent = d.conf ? 'تأكيد تاني بعد التعديل' : 'إنهاء وتأكيد التقرير';
  $('dlyMakeRow').classList.toggle('hide', !d.conf);
  $('dlyRepBox').classList.add('hide');
  dlyMonthRender(d.m, d.day);
  dlyRender();
}
const dlyPayload = () => dlyRows.map(x => x.x ? { x: 1, rid: x.rid, id: String(x.id || '').trim(), d: String(x.d || '').trim(), a: x.a } : { id: x.id, w: x.w, a: x.a })
  .concat(dlyDel.map(rid => ({ x: 1, rid: rid, del: 1 })));
async function dlyOpen() {
  $('dly').classList.remove('hide'); $('dlyMsg').textContent = 'جاري التحميل...';
  try { const r = await apiPost({ action: 'dailyGet' }); if (!r.ok) throw new Error(r.error); dlySet(r.daily); $('dlyMsg').textContent = ''; }
  catch (e) { $('dlyMsg').textContent = 'فشل: ' + e.message; }
}
$('dlyBtn').onclick = dlyOpen;
$('dlyClose').onclick = () => {
  if (dlyDirty && !confirm('فيه أرقام ما اتحفظتش. تقفل من غير حفظ؟')) return;
  $('dly').classList.add('hide'); loadDlyStat();
};
$('dlyList').addEventListener('input', e => {
  const inp = e.target.closest('input[data-f]'); if (!inp) return;
  const card = inp.closest('.dli'), r = dlyRows[Number(card.dataset.i)]; if (!r) return;
  const f = inp.dataset.f;
  r[f] = (f === 'id' || f === 'd') ? inp.value : dlyNum(inp.value); dlyDirty = true;
  if (!r.x) { const d = dlyDiff(r), el = card.querySelector('.df'); el.textContent = dlyFmt(d); el.className = dlyCls(d); }
});
$('dlyList').addEventListener('click', e => {
  const b = e.target.closest('[data-delx]'); if (!b) return;
  const i = Number(b.dataset.delx), r = dlyRows[i]; if (!r) return;
  if (r.rid && r.rid.charAt(0) === 'x') dlyDel.push(r.rid);   // صف اتحفظ على السيرفر قبل كده: لازم نبلّغه بالحذف
  dlyRows.splice(i, 1); dlyDirty = true; dlyRender();
});
$('dlyAddX').onclick = () => {
  dlyRows.push({ x: true, rid: 'n' + Date.now(), id: '', d: '', q: 0, w: '', a: '' }); dlyDirty = true; dlyRender();
  const cards = $('dlyList').querySelectorAll('.dli'), last = cards[cards.length - 1];
  if (last) { last.scrollIntoView({ block: 'center' }); const inp = last.querySelector('input'); if (inp) inp.focus(); }
};
$('dlyGo').onclick = () => {
  const f = $('dlyFile').files[0];
  if (!f) { $('dlyMsg').textContent = 'اختار الملف الأول'; return; }
  if (dlyDirty) { $('dlyMsg').textContent = 'احفظ الأرقام الأول وبعدين ارفع الملف'; return; }
  $('dlyGo').disabled = true; $('dlyMsg').textContent = 'جاري الرفع... (ممكن ياخد نص دقيقة)';
  const fr = new FileReader();
  fr.onload = async () => {
    try {
      const r = await apiPost({ action: 'dailyUpload', name: f.name, b64: String(fr.result).split(',')[1] });
      if (!r.ok) throw new Error(r.error);
      dlySet(r.daily); $('dlyFile').value = '';
      $('dlyMsg').textContent = 'تم ✓ ' + r.daily.rows.length + ' صنف (جديد ' + r.daily.added + '، اتحدّث ' + r.daily.updated + ')';
    } catch (e) { $('dlyMsg').textContent = 'فشل: ' + e.message; }
    finally { $('dlyGo').disabled = false; }
  };
  fr.onerror = () => { $('dlyMsg').textContent = 'ماقدرتش أقرا الملف'; $('dlyGo').disabled = false; };
  fr.readAsDataURL(f);
};
$('dsGo').onclick = () => {
  const f = $('dsFile').files[0];
  if (!f) { $('dlyMsg').textContent = 'اختار ملف تقرير المبيعات الأول'; return; }
  if (dlyDirty) { $('dlyMsg').textContent = 'احفظ الأرقام الأول وبعدين ارفع التقرير'; return; }
  $('dsGo').disabled = true; $('dlyMsg').textContent = 'جاري قراءة التقرير... (ممكن ياخد نص دقيقة)';
  const fr = new FileReader();
  fr.onload = async () => {
    try {
      const r = await apiPost({ action: 'salesUpload', name: f.name, b64: String(fr.result).split(',')[1] });
      if (!r.ok) throw new Error(r.error);
      const si = r.daily.salesInfo || {};
      dlySet(r.daily); $('dsFile').value = '';
      $('dlyMsg').textContent = 'تم ✓ مبيعات الاسكرين ' + si.sales + ' قطعة' + (si.other ? ' (اتستبعد ' + si.other + ' من مخزن تاني)' : '');
    } catch (e) { $('dlyMsg').textContent = 'فشل: ' + e.message; }
    finally { $('dsGo').disabled = false; }
  };
  fr.onerror = () => { $('dlyMsg').textContent = 'ماقدرتش أقرا الملف'; $('dsGo').disabled = false; };
  fr.readAsDataURL(f);
};
$('dlySave').onclick = async () => {
  if (!dlyRows.length) { $('dlyMsg').textContent = 'مفيش أصناف'; return; }
  $('dlySave').disabled = true; $('dlyMsg').textContent = 'جاري الحفظ...';
  try {
    const r = await apiPost({ action: 'dailySave', items: dlyPayload() });
    if (!r.ok) throw new Error(r.error);
    dlySet(r.daily); $('dlyMsg').textContent = 'اتحفظ ✓';
  } catch (e) { $('dlyMsg').textContent = 'فشل: ' + e.message; }
  finally { $('dlySave').disabled = false; }
};

/* ---- الصورة: بتترسم على موبايل الموظف (canvas) وبتتبعت من قايمة المشاركة ---- */
function dlyDraw(d) {
  const rows = d.rows || [], W = 1080, PAD = 40, RH = 92, HH = 176, TH = 168, THR = 66, FH = 96, BH = d.m ? 320 : 0;
  const H = HH + TH + BH + THR + rows.length * RH + FH;
  const cv = document.createElement('canvas'); cv.width = W; cv.height = H;
  const g = cv.getContext('2d'), FONT = '"Segoe UI",Tahoma,Arial,sans-serif';
  const T = (s, x, y, size, color, weight, align, dir) => { g.font = (weight || 400) + ' ' + size + 'px ' + FONT; g.fillStyle = color; g.textAlign = align || 'right'; g.direction = dir || 'rtl'; g.textBaseline = 'middle'; g.fillText(String(s), x, y); };
  const RR = (x, y, w, h, r, c) => { g.fillStyle = c; g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); g.fill(); };
  const fit = (s, maxW, size, weight) => { g.font = (weight || 400) + ' ' + size + 'px ' + FONT; s = String(s); if (g.measureText(s).width <= maxW) return s; while (s.length > 1 && g.measureText(s + '…').width > maxW) s = s.slice(0, -1); return s + '…'; };
  const C = { red: ['#FCEBEB', '#791F1F'], green: ['#EAF3DE', '#27500A'], amber: ['#FAEEDA', '#633806'], gray: ['#EFEFEF', '#444444'] };
  g.fillStyle = '#ffffff'; g.fillRect(0, 0, W, H);
  g.fillStyle = '#185FA5'; g.fillRect(0, 0, W, HH);
  T(DLY_NAME, W - PAD, 66, 52, '#ffffff', 700);
  T('فرع ' + (d.bn || '') + ' · ' + d.day, W - PAD, 126, 32, '#B5D4F4', 400);
  T('Dream 2000', PAD, 66, 32, '#B5D4F4', 700, 'left', 'ltr');
  const st = dlyStats(rows), gap = 20, tw = (W - 2 * PAD - 2 * gap) / 3;
  [['مطابق (أصناف)', st.m, C.green], ['عجز (قطعة)', st.s, C.red], ['زيادة (قطعة)', st.o, C.amber]].forEach((t, k) => {
    const x = W - PAD - (k + 1) * tw - k * gap;
    RR(x, HH + 24, tw, 120, 18, t[2][0]);
    T(t[0], x + tw / 2, HH + 56, 26, t[2][1], 600, 'center');
    T(t[1], x + tw / 2, HH + 108, 54, t[2][1], 800, 'center', 'ltr');
  });
  const mm = d.m;
  if (mm) {   // مبيعات الاسكرين + نسبة هالك الشهر (لحد 10% تمام، أكتر مشكلة)
    const yB = HH + TH, tw2 = (W - 2 * PAD - gap) / 2, cm = mm.st === 'bad' ? C.red : mm.st === 'ok' ? C.green : C.gray, bl = ['#E6F1FB', '#0C447C'];
    RR(W - PAD - tw2, yB, tw2, 166, 18, bl[0]);
    T('مبيعات الاسكرين', W - PAD - tw2 / 2, yB + 34, 26, bl[1], 600, 'center');
    T(mm.hasSales ? mm.sales : '—', W - PAD - tw2 / 2, yB + 88, 56, bl[1], 800, 'center', 'ltr');
    T('قطعة', W - PAD - tw2 / 2, yB + 140, 22, bl[1], 400, 'center');
    RR(PAD, yB, tw2, 166, 18, cm[0]);
    T('نسبة هالك الشهر', PAD + tw2 / 2, yB + 34, 26, cm[1], 600, 'center');
    T(mm.pct === null ? '—' : mm.pct + '%', PAD + tw2 / 2, yB + 88, 56, cm[1], 800, 'center', 'ltr');
    T('الهالك ' + mm.waste + (mm.hasSales ? ' من ' + mm.sales : ''), PAD + tw2 / 2, yB + 140, 22, cm[1], 400, 'center');
    const by = yB + 202, bw = W - 2 * PAD, mx = 15, pc = mm.pct === null ? 0 : Math.min(mm.pct, mx), tx = PAD + bw * 10 / mx;
    RR(PAD, by, bw, 18, 9, '#E4E4E4');
    if (pc > 0) RR(PAD, by, Math.max(18, bw * pc / mx), 18, 9, mm.st === 'bad' ? '#A32D2D' : '#3B6D11');
    g.fillStyle = '#A32D2D'; g.fillRect(tx - 2, by - 8, 4, 34);
    T('0%', PAD, by + 46, 22, '#5E5E5E', 400, 'left', 'ltr');
    T('10%', tx, by + 46, 24, '#A32D2D', 700, 'center', 'ltr');
    T('15%', W - PAD, by + 46, 22, '#5E5E5E', 400, 'right', 'ltr');
    T(mm.hasSales ? 'الفترة: ' + mm.from + ' ← ' + mm.to + ' · أيام متأكدة ' + mm.days.rec + ' من ' + mm.days.tot : 'تقرير مبيعات الاسكرين لسه ما اترفعش: النسبة هتظهر بعد رفعه', W - PAD, yB + 292, 24, '#5E5E5E', 400, 'right');
  }
  const NC = [503, 373, 243, 113], yh = HH + TH + BH + THR / 2;   // مراكز الأعمدة الرقمية: سيستم، هالك، فعلي، الفرق
  T('الصنف', W - PAD - 18, yh, 26, '#5E5E5E', 600, 'right');
  ['سيستم', 'هالك', 'فعلي', 'الفرق'].forEach((l, k) => T(l, NC[k], yh, 26, '#5E5E5E', 600, 'center'));
  rows.forEach((r, i) => {
    const y = HH + TH + BH + THR + i * RH, df = dlyDiff(r), col = df === null ? C.gray : df === 0 ? C.green : df < 0 ? C.red : C.amber;
    RR(PAD, y + 5, W - 2 * PAD, RH - 10, 16, col[0]);
    const nm = r.d || r.id;
    T(fit(nm, 450, 28, 600), W - PAD - 18, y + 34, 28, col[1], 600, 'right', dlyDir(nm));
    T(r.x ? 'خارج السيستم · ' + r.id : r.id, W - PAD - 18, y + 69, 22, col[1], 400, 'right', r.x ? 'rtl' : 'ltr');
    T(r.q, NC[0], y + 46, 32, col[1], 600, 'center', 'ltr');
    T(r.w === '' || r.w == null ? 0 : r.w, NC[1], y + 46, 32, col[1], 600, 'center', 'ltr');
    T(r.a === '' || r.a == null ? '—' : r.a, NC[2], y + 46, 32, col[1], 600, 'center', 'ltr');
    T(dlyFmt(df), NC[3], y + 46, 38, col[1], 800, 'center', 'ltr');
  });
  g.fillStyle = '#D1D1D1'; g.fillRect(PAD, H - FH, W - 2 * PAD, 2);
  T(d.conf ? 'أكّده الموظف ' + d.conf.by + ' · ' + dlyTime(d.conf) : '', W - PAD, H - FH / 2 + 2, 26, '#5E5E5E', 400);
  T('Dream 2000 · Inventory', PAD, H - FH / 2 + 2, 24, '#878787', 400, 'left', 'ltr');
  return cv;
}
function dlyText(d, full) {
  const rows = d.rows || [], st = dlyStats(rows);
  const L = ['📋 ' + DLY_NAME, 'فرع ' + (d.bn || '') + ' · ' + d.day + (d.conf ? ' · اتأكد ' + dlyTime(d.conf) + ' (' + d.conf.by + ')' : ''), '🟢 مطابق ' + st.m + ' · 🔴 عجز ' + st.s + ' · 🟡 زيادة ' + st.o];
  if (d.m) L.push('📦 مبيعات الاسكرين: ' + (d.m.hasSales ? d.m.sales : '—') + ' · 🗑 هالك الشهر: ' + d.m.waste + (d.m.pct === null ? '' : ' (' + d.m.pct + '% ' + (d.m.st === 'ok' ? '🟢' : '🔴') + ')'));
  if (full) {
    L.push('');
    rows.forEach(r => { const df = dlyDiff(r); L.push((df === null ? '⚪' : df === 0 ? '🟢' : df < 0 ? '🔴' : '🟡') + ' ' + (r.d || r.id) + ' [' + r.id + ']' + (r.x ? ' (خارج السيستم)' : '') + ': كمية ' + r.q + ' · هالك ' + (r.w === '' || r.w == null ? 0 : r.w) + ' · فعلي ' + (r.a === '' || r.a == null ? '—' : r.a) + ' · فرق ' + dlyFmt(df)); });
  }
  return L.join('\n');
}
async function dlyBuild() {
  if (!dlyD) return;
  const cv = dlyDraw(dlyD);
  dlyBlob = await new Promise(ok => cv.toBlob(ok, 'image/png'));
  if (dlyUrl) { URL.revokeObjectURL(dlyUrl); dlyUrl = ''; }
  if (!dlyBlob) { $('dlyMsg').textContent = 'مقدرتش أجهّز الصورة. استخدم "نسخ النص".'; }
  else { dlyUrl = URL.createObjectURL(dlyBlob); $('dlyImg').src = dlyUrl; }
  $('dlyRepBox').classList.remove('hide');
  $('dlyRepBox').scrollIntoView({ block: 'start' });
}
function dlyDownload() {
  if (!dlyUrl || !dlyD) return;
  const a = document.createElement('a'); a.href = dlyUrl; a.download = 'screens-' + dlyD.day + '.png';
  document.body.appendChild(a); a.click(); a.remove();
}
async function dlyShareImg(auto) {
  if (!dlyBlob || !dlyD) return;
  const file = new File([dlyBlob], 'screens-' + dlyD.day + '.png', { type: 'image/png' });
  const can = !!(navigator.canShare && navigator.canShare({ files: [file] }));
  if (auto && !can) return;
  if (can) {
    try { await navigator.share({ files: [file], title: DLY_NAME, text: dlyText(dlyD, false) }); return; }
    catch (e) {
      if (e && e.name === 'AbortError') return;
      if (auto) { $('dlyMsg').textContent = 'اتأكد ✓ دوس "إرسال على واتساب" عشان تبعت الصورة'; return; }
    }
  }
  dlyDownload();
  window.open('https://wa.me/?text=' + encodeURIComponent(dlyText(dlyD, false)), '_blank');
  $('dlyMsg').textContent = 'الصورة اتحمّلت على الموبايل. ابعتها في واتساب من المعرض (المتصفح ده مش بيدعم مشاركة الصور مباشرة).';
}
$('dlyConfirm').onclick = async () => {
  if (!dlyRows.length) { $('dlyMsg').textContent = 'مفيش أصناف'; return; }
  const miss = dlyRows.filter(r => !r.x && (r.a === '' || r.a == null));
  if (miss.length) { $('dlyMsg').textContent = 'لسه ما دخلتش "الفعلي" لـ ' + miss.length + ' صنف: ' + miss.slice(0, 3).map(r => cut(r.d || r.id, 28)).join('، ') + (miss.length > 3 ? ' ...' : ''); return; }
  if (dlyRows.some(r => r.x && (!String(r.id || '').trim() || !(Number(r.a) >= 1)))) { $('dlyMsg').textContent = 'صنف الزيادة لازم له كود وعدد (1 أو أكتر)، أو احذفه'; return; }
  if (!confirm('تأكيد ' + DLY_NAME + '؟ الأرقام هتتحفظ وتتجهز صورة التقرير للنشر على واتساب.')) return;
  $('dlyConfirm').disabled = true; $('dlyMsg').textContent = 'جاري التأكيد...';
  try {
    const r = await apiPost({ action: 'dailyConfirm', items: dlyPayload() });
    if (!r.ok) throw new Error(r.error);
    dlySet(r.daily);
    await dlyBuild();
    $('dlyMsg').textContent = 'اتأكد ✓ ابعت الصورة على جروب الفرع';
    dlyShareImg(true);
  } catch (e) {
    $('dlyMsg').textContent = 'فشل: ' + e.message;
    try { const g = await apiPost({ action: 'dailyGet' }); if (g && g.ok) dlySet(g.daily); } catch (e2) { /* keep what is on screen */ }
  } finally { $('dlyConfirm').disabled = false; }
};
$('dlyMake').onclick = async () => {
  if (dlyDirty) { $('dlyMsg').textContent = 'فيه أرقام ما اتحفظتش. اضغط حفظ أو تأكيد الأول'; return; }
  await dlyBuild(); $('dlyMsg').textContent = '';
};
$('dlyShare').onclick = () => dlyShareImg(false);
$('dlySaveImg').onclick = dlyDownload;
$('dlyCopyTxt').onclick = async () => { $('dlyMsg').textContent = (dlyD && await copyText(dlyText(dlyD, true))) ? 'اتنسخ النص ✓' : 'النسخ فشل'; };
/* شاشة الفئات: حالة تقرير النهارده (تنبيه بس، والموظف يقدر يتخطاه) */
async function loadDlyStat() {
  dlyStat = null;
  try { const r = await apiPost({ action: 'dailyStatus' }); if (r && r.ok) dlyStat = r.daily; } catch (e) { /* offline: no warning */ }
  renderTasks();
}
/* admin: which items are "daily" (keywords + extra IDs) */
async function loadDailyCfg() {
  const r = await adm({ action: 'dailyCfg' }, () => '');
  if (r && r.cfg) { $('dKw').value = r.cfg.kw.join(', '); $('dIds').value = r.cfg.ids.join(', '); }
}
$('dCfgSave').onclick = () => adm({ action: 'dailyCfg', set: true, kw: $('dKw').value, ids: $('dIds').value }, () => 'اتحفظت قايمة الأصناف اليومية ✓');
/* supervisor: all branches, one day */
let sdData = [], sdDay = '';
const sdSum = rows => { let done = 0, bad = 0; rows.forEach(r => { if (r.a !== '' && r.a != null) { done++; if (r.df) bad++; } }); return { n: rows.length, done, bad }; };
const supMonthTxt = m => !m ? '' : ' · هالك الشهر ' + (m.pct === null ? m.waste + (m.hasSales ? '' : ' (من غير تقرير مبيعات)') : '<b style="color:' + (m.st === 'bad' ? '#f87171' : '#4ade80') + '">' + m.pct + '%</b> (' + m.waste + ' من ' + m.sales + ')');
function renderSupDaily() {
  $('sdList').innerHTML = sdData.map(b => {
    if (b.err) return '<div class="sdb"><b>' + esc(b.n) + '</b> <span class="note">خطأ: ' + esc(b.err) + '</span></div>';
    const s = sdSum(b.rows);
    const head = '<b>' + esc(b.n) + '</b> <span class="note">' + (!b.on ? 'القايمة مش متحددة' : !s.n ? 'لسه ما رفعش ملف اليوم' : s.done + ' من ' + s.n + ' اتسجل' + (s.bad ? ' · فرق في ' + s.bad : '') + (b.conf ? ' · ✅ اتأكد ' + esc(dlyTime(b.conf)) + ' (' + esc(b.conf.by) + ')' : ' · لسه ما اتأكدش')) + supMonthTxt(b.m) + '</span>';
    if (!b.rows.length) return '<div class="sdb">' + head + '</div>';
    return '<div class="sdb">' + head + '<div class="sdw"><table class="dt"><tr><th>الكود</th><th>الصنف</th><th>كمية</th><th>هالك</th><th>فعلي</th><th>فرق</th></tr>' +
      b.rows.map(r => { const pend = r.a === '' || r.a == null; return '<tr class="' + (pend ? 'pend' : r.df ? 'bad' : '') + '"><td>' + esc(r.id) + '</td><td>' + esc(r.d) + (r.x ? ' <span class="tag warn">خارج السيستم</span>' : '') + '</td><td>' + r.q + '</td><td>' + (r.w === '' ? 0 : r.w) + '</td><td>' + (pend ? '—' : r.a) + '</td><td>' + (pend ? '—' : dlyFmt(r.df)) + '</td></tr>'; }).join('') + '</table></div></div>';
  }).join('') || '<p class="note">مفيش فروع.</p>';
}
async function loadSupDaily() {
  $('sdMsg').textContent = 'جاري التحميل...';
  try {
    const r = await apiPost({ action: 'dailyOverview', day: sdDay });
    if (!r.ok) throw new Error(r.error);
    sdData = r.daily.list; sdDay = r.daily.day; $('sdDay').value = sdDay; renderSupDaily(); $('sdMsg').textContent = '';
  } catch (e) { $('sdMsg').textContent = 'فشل: ' + e.message; }
}
function waDailyText() {
  const L = ['📋 ' + DLY_NAME + ' - ' + sdDay];
  sdData.forEach(b => {
    if (b.err || !b.on) return;
    const s = sdSum(b.rows);
    L.push('', '🏬 ' + b.n + (s.n ? ' (' + s.done + '/' + s.n + ')' : ' — لسه ما رفعش') + (s.n ? (b.conf ? ' ✅ مؤكد ' + dlyTime(b.conf) : ' ⏳ لسه ما اتأكدش') : ''));
    if (b.m && b.m.hasSales) L.push('📦 مبيعات الاسكرين ' + b.m.sales + ' · هالك الشهر ' + b.m.waste + ' (' + (b.m.pct === null ? '—' : b.m.pct + '%') + ' ' + (b.m.st === 'bad' ? '🔴' : '🟢') + ')');
    b.rows.forEach(r => { const pend = r.a === '' || r.a == null; L.push('• ' + (r.d || r.id) + ' [' + r.id + ']' + (r.x ? ' (خارج السيستم)' : '') + ': كمية ' + r.q + ' · هالك ' + (r.w === '' ? 0 : r.w) + ' · فعلي ' + (pend ? '—' : r.a) + ' · فرق ' + (pend ? '—' : dlyFmt(r.df))); });
  });
  return L.join('\n');
}
$('supDlyBtn').onclick = () => { $('supDly').classList.remove('hide'); sdDay = sdDay || localDay(); loadSupDaily(); };
$('sdRefresh').onclick = () => { sdDay = $('sdDay').value || localDay(); loadSupDaily(); };
$('sdClose').onclick = () => $('supDly').classList.add('hide');
$('sdWa').onclick = () => window.open('https://wa.me/?text=' + encodeURIComponent(waDailyText()), '_blank');

/* ====== الإشعارات (OneSignal) ====== */
let OSig = null, pushLoading = false;
async function pushStart() {
  if (OSig) { OSig.login(emp); return; }
  if (pushLoading) return;
  pushLoading = true;
  try {
    const c = await apiPost({ action: 'pushCfg' });
    if (!c.ok || !c.appId) { pushLoading = false; return; }
    const base = location.pathname.replace(/[^/]*$/, '');
    window.OneSignalDeferred = window.OneSignalDeferred || [];
    window.OneSignalDeferred.push(async O => {
      await O.init({ appId: c.appId, serviceWorkerPath: base.slice(1) + 'sw.js', serviceWorkerParam: { scope: base } });
      OSig = O;
      if (emp) await O.login(emp);
      document.querySelectorAll('.pushBtns').forEach(x => x.classList.remove('hide'));
    });
    const s = document.createElement('script');
    s.src = 'https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.page.js'; s.defer = true;
    s.onerror = () => { pushLoading = false; s.remove(); };
    document.head.appendChild(s);
  } catch (e) { pushLoading = false; }
}
function pushStop() { if (OSig) OSig.logout(); }
document.querySelectorAll('.pushOn').forEach(b => {
  b.onclick = async () => {
    if (!OSig) return;
    await OSig.Notifications.requestPermission();
    toast(OSig.Notifications.permission ? 'الإشعارات اتفعّلت ✓' : 'الإشعارات مقفولة: اسمح بيها من إعدادات المتصفح');
  };
});
document.querySelectorAll('.pushTry').forEach(b => {
  b.onclick = async () => {
    try { const r = await apiPost({ action: 'pushTest' }); toast(r.ok ? 'اتبعت، استنى ثواني' : r.error); } catch (e) { toast('مفيش نت'); }
  };
});

/* ====== PWA: install + service worker ====== */
let deferredInstall = null;
window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferredInstall = e; $('installBtn').classList.remove('hide'); });
window.addEventListener('appinstalled', () => { deferredInstall = null; $('installBtn').classList.add('hide'); });
$('installBtn').onclick = async () => {
  if (!deferredInstall) return;
  deferredInstall.prompt();
  try { await deferredInstall.userChoice; } catch (e) {}
  deferredInstall = null; $('installBtn').classList.add('hide');
};
if (/iphone|ipad|ipod/i.test(navigator.userAgent) && !(window.matchMedia('(display-mode: standalone)').matches || navigator.standalone)) $('iosHint').classList.remove('hide');
if ('serviceWorker' in navigator) window.addEventListener('load', () => { navigator.serviceWorker.register('sw.js').catch(() => {}); });

/* ====== boot ====== */
document.querySelectorAll('.logoImg').forEach(i => {
  i.onerror = () => { const d = document.createElement('div'); d.className = 'logoTxt'; d.textContent = 'DREAM 2000'; i.replaceWith(d); };
  i.src = 'logo.png';
});

document.querySelectorAll('i[data-ic]').forEach(e => { e.outerHTML = ic(e.dataset.ic); });
applyTheme();
cat = null; LS.set('cat', null); // مفيش كتالوج متخزن على الجهاز قبل تسجيل الدخول
autoLogin();   // الموبايل المحفوظ بيدخل لوحده
</script>
</body>
</html>
