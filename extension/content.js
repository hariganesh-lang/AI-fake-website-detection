const url = window.location.href.toLowerCase();

let score = 0;
if (url.length > 60) score++;
if (url.includes("@") || url.includes("-")) score++;
if ((url.match(/\./g) || []).length > 3) score++;
if (!url.startsWith("https")) score++;

const keywords = ["login", "verify", "secure", "bank", "paypal"];
keywords.forEach(k => { if (url.includes(k)) score++; });

if (score >= 4) {
  const overlay = document.createElement("div");
  overlay.innerHTML = "⚠ AI WARNING: This site may be a phishing attack!";
  overlay.style.position = "fixed";
  overlay.style.top = "0";
  overlay.style.left = "0";
  overlay.style.width = "100%";
  overlay.style.background = "red";
  overlay.style.color = "white";
  overlay.style.textAlign = "center";
  overlay.style.padding = "10px";
  overlay.style.zIndex = "999999";
  overlay.style.fontWeight = "bold";
  document.body.appendChild(overlay);
}