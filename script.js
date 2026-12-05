/* ==========================================
   script.js - Website Functions & Interactions
   ========================================== */

document.addEventListener("DOMContentLoaded", function() {
  
  // 1. Get the App Button Click
  const getAppBtn = document.querySelector('.btn:not(.btn-outline)');
  if(getAppBtn) {
    getAppBtn.addEventListener('click', function(e) {
      e.preventDefault(); // Link ko rokne ke liye
      alert("📱 Suvron Money App jald hi Google Play Store par aane wala hai! Kripya wait karein.");
    });
  }

  // 2. See the Rates Button Click
  const ratesBtn = document.querySelector('.btn-outline');
  if(ratesBtn) {
    ratesBtn.addEventListener('click', function(e) {
      e.preventDefault();
      alert("💰 Loan Rates: ₹2,000 se ₹50,000 tak. Interest: 10% - 36% per year. APR: 10% - 120%.");
    });
  }

  // 3. Helpline Number Click (Mobile par direct call lagegi)
  const helplineLink = document.querySelector('a[href^="tel:"]');
  if(helplineLink) {
    helplineLink.addEventListener('click', function() {
      console.log("Calling helpline number...");
    });
  }

  // 4. Loan Repayment Button Click (Confirmation)
  const repayBtn = document.querySelector('.repay-btn');
  if(repayBtn) {
    repayBtn.addEventListener('click', function(e) {
      let confirmPay = confirm("Kya aap Loan Repayment page par jana chahte hain?");
      if(!confirmPay) {
        e.preventDefault(); // Agar cancel kiya toh link na khule
      }
    });
  }

  console.log("Suvron Money Page Loaded Successfully! ✅");
});
