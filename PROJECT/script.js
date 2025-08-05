function checkScam() {
  const message = document.getElementById('message').value.toLowerCase();
  const resultElement = document.getElementById('result');

  const scamKeywords = [
    "send money", "urgent help", "lottery", "click link", "gift card",
    "atm blocked", "free recharge", "account hacked", "otp", "prize", "you won",
    "declaration of love","requests for financial assistance due to fabricated emergencies",
    "Get 1GB Data Loan 1 Day validity at NO EXTRA COST! 1GB will be deducted from your next Data Recharge.Replay 1 or dial USSD *567*3# to avail.to avail ",

  ];

  const isScam = scamKeywords.some(keyword => message.includes(keyword));

  if (message.trim() === "") {
    resultElement.textContent = "⚠️ Please enter a message!";
    resultElement.style.backgroundColor = "#fff8c6";
    resultElement.style.color = "#cc7a00";
  } else {
    resultElement.textContent = isScam
      ? "🚨 SCAM ALERT! This message looks suspicious to be ALERT."
      : "✅ All clear! This message looks safe.";
    resultElement.style.backgroundColor = isScam ? "#ffdddd" : "#ddffdd";
    resultElement.style.color = isScam ? "#a80000" : "#006600";
  }

  resultElement.style.display = "block";
}
