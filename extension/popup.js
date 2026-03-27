chrome.tabs.query({ active: true, currentWindow: true }, tabs => {
  const url = tabs[0].url.toLowerCase();
  document.getElementById("urlBox").textContent = url;
  analyze(url);
});

function analyze(url) {
  let score = 0;

  if (url.length > 60) score++;
  if (url.includes("@") || url.includes("-")) score++;
  if ((url.match(/\./g) || []).length > 3) score++;
  if (!url.startsWith("https")) score++;

  const keywords = ["login", "verify", "secure", "account", "bank", "paypal"];
  keywords.forEach(k => { if (url.includes(k)) score++; });

  const risk = Math.min(score * 15, 100); // risk %
  const bar = document.getElementById("bar");
  bar.style.width = risk + "%";

  const status = document.getElementById("status");
  const conf = document.getElementById("confidence");

  if (risk > 70) {
    bar.style.background = "red";
    status.textContent = "🚨 High Risk Phishing";
  } else if (risk > 40) {
    bar.style.background = "orange";
    status.textContent = "⚠ Suspicious Website";
  } else {
    bar.style.background = "lime";
    status.textContent = "✅ Safe Website";
  }

  conf.textContent = "AI Confidence: " + (100 - risk) + "% safe";
}
