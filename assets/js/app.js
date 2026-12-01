// Asaan Pay demo logic. Demo data only. No real money, no real accounts.
// Balance and history live in this browser only (localStorage).

var KNOWN = {
  "03012345678": "Ahmed Raza",
  "03217654321": "Fatima Khan",
  "03331112233": "Bilal Ahmed"
};

function fmt(n){ return "Rs. " + Number(n).toLocaleString("en-PK"); }
function digits(s){ return (s || "").replace(/\D/g, ""); }
function groupNum(d){
  var out = [];
  for (var i = 0; i < d.length; i += 4) out.push(d.slice(i, i + 4));
  return out.join(" ");
}

// Amount in words, up to 999,999. Simple and honest about its range.
function amountWords(n){
  var ones = ["zero","one","two","three","four","five","six","seven","eight","nine","ten",
    "eleven","twelve","thirteen","fourteen","fifteen","sixteen","seventeen","eighteen","nineteen"];
  var tens = ["","","twenty","thirty","forty","fifty","sixty","seventy","eighty","ninety"];
  function under1000(x){
    var s = "";
    if (x >= 100){ s += ones[Math.floor(x/100)] + " hundred"; x = x % 100; if (x) s += " "; }
    if (x >= 20){ s += tens[Math.floor(x/10)]; if (x % 10) s += "-" + ones[x % 10]; }
    else if (x > 0){ s += ones[x]; }
    return s || "zero";
  }
  n = Math.floor(Number(n) || 0);
  if (n === 0) return "zero rupees";
  if (n > 999999) return "more than nine hundred and ninety-nine thousand rupees";
  var parts = [];
  if (n >= 1000){ parts.push(under1000(Math.floor(n/1000)) + " thousand"); n = n % 1000; }
  if (n > 0) parts.push(under1000(n));
  return parts.join(" ") + " rupees";
}

function getBalance(){
  var b = localStorage.getItem("asaan_balance");
  if (b === null){ localStorage.setItem("asaan_balance", "25000"); return 25000; }
  return Number(b);
}
function setBalance(n){ localStorage.setItem("asaan_balance", String(n)); }
function getHistory(){
  try { return JSON.parse(localStorage.getItem("asaan_history") || "[]"); } catch(e){ return []; }
}
function addHistory(tx){
  var h = getHistory(); h.unshift(tx); localStorage.setItem("asaan_history", JSON.stringify(h));
}
function refNo(){
  return "AP-" + String(Date.now()).slice(-8);
}

// ---- Display / accessibility toggles (saved on this device) ----
function applyPrefs(){
  var html = document.documentElement;
  html.classList.toggle("large-text", localStorage.getItem("asaan_large") === "1");
  document.body.classList.toggle("high-contrast", localStorage.getItem("asaan_contrast") === "1");
  document.body.classList.toggle("reduce-motion", localStorage.getItem("asaan_calm") === "1");
  document.querySelectorAll("[data-pref]").forEach(function(b){
    var key = b.getAttribute("data-pref");
    b.setAttribute("aria-pressed", localStorage.getItem("asaan_" + key) === "1" ? "true" : "false");
  });
}
function bindPrefs(){
  document.querySelectorAll("[data-pref]").forEach(function(b){
    b.addEventListener("click", function(){
      var key = "asaan_" + b.getAttribute("data-pref");
      localStorage.setItem(key, localStorage.getItem(key) === "1" ? "0" : "1");
      applyPrefs();
    });
  });
}

// ---- Urdu toggle: navigation, headings and main buttons only ----
var URDU = {
  "Home": "ہوم", "Send Money": "پیسے بھیجیں", "Pay Bill": "بل ادا کریں",
  "History": "تاریخ", "Principles Map": "اصولوں کا نقشہ", "Methods & Sources": "طریقے اور ذرائع",
  "Send money": "پیسے بھیجیں", "Pay a bill": "بل ادا کریں",
  "Your demo balance": "آپ کا ڈیمو بیلنس"
};
function applyLang(){
  var lang = localStorage.getItem("asaan_lang") || "en";
  document.documentElement.lang = lang;
  document.documentElement.dir = (lang === "ur") ? "rtl" : "ltr";
  document.querySelectorAll("[data-i18n]").forEach(function(el){
    var key = el.getAttribute("data-i18n");
    if (lang === "ur" && URDU[key]) el.textContent = URDU[key];
    else el.textContent = key;
  });
  var t = document.getElementById("langToggle");
  if (t) t.textContent = (lang === "ur") ? "English" : "اردو";
  if (t) t.setAttribute("aria-pressed", lang === "ur" ? "true" : "false");
}
function bindLang(){
  var t = document.getElementById("langToggle");
  if (t) t.addEventListener("click", function(){
    localStorage.setItem("asaan_lang", (localStorage.getItem("asaan_lang") || "en") === "ur" ? "en" : "ur");
    applyLang();
  });
}

function initChrome(){
  applyPrefs(); bindPrefs(); applyLang(); bindLang();
  document.querySelectorAll(".balance-amount").forEach(function(el){ el.textContent = fmt(getBalance()); });
  // Balance hide/show (pattern borrowed from wallet apps: an eye control
  // on the balance card). Hiding only masks the figure on this screen.
  var bt = document.getElementById("balanceToggle");
  var hidden = localStorage.getItem("asaan_hidebal") === "1";
  function showBal(){
    document.querySelectorAll(".balance-amount").forEach(function(el){ el.textContent = hidden ? "Rs. • • • • •" : fmt(getBalance()); });
    if (bt){ bt.textContent = hidden ? "Show balance" : "Hide balance"; bt.setAttribute("aria-pressed", hidden ? "true" : "false"); }
  }
  if (bt) bt.addEventListener("click", function(){ hidden = !hidden; localStorage.setItem("asaan_hidebal", hidden ? "1" : "0"); showBal(); });
  showBal();
  // Persistent bottom bar on phones: the same four places, always in reach.
  if (!document.querySelector(".bottombar")){
    var bar = document.createElement("nav");
    bar.className = "bottombar"; bar.setAttribute("aria-label", "Quick menu");
    var here = (window.location.pathname.split("/").pop() || "index.html");
    [["index.html","Home","⌂"],["send.html","Send","➔"],["bills.html","Bills","⚡"],["history.html","History","◷"]].forEach(function(l){
      var a = document.createElement("a"); a.href = l[0];
      if (here === l[0]) a.setAttribute("aria-current", "page");
      var ic = document.createElement("span"); ic.className = "bi"; ic.setAttribute("aria-hidden","true"); ic.textContent = l[2];
      a.appendChild(ic); a.appendChild(document.createTextNode(l[1])); bar.appendChild(a);
    });
    document.body.appendChild(bar);
  }
  var menuBtn = document.getElementById("menuBtn");
  if (menuBtn) menuBtn.addEventListener("click", function(){
    var nav = document.getElementById("mainNav");
    var open = nav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
  });
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
}
document.addEventListener("DOMContentLoaded", initChrome);
