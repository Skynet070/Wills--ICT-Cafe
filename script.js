/* Wills ICT Services — interactions and course enquiry helpers */
"use strict";

const WHATSAPP_NUMBER = "2347043495153";
const ACCOUNT_NUMBER = "9167690125";
const ACCOUNT_NAME = "OSOABO GODSWILL";
const BANK_NAME = "OPay";
const currency = value => new Intl.NumberFormat("en-NG", {
  style: "currency", currency: "NGN", maximumFractionDigits: 0
}).format(value);

document.getElementById("year").textContent = new Date().getFullYear();

// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const primaryNav = document.getElementById("primaryNav");
menuToggle.addEventListener("click", () => {
  const isOpen = primaryNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});
primaryNav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  primaryNav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));

// Payment dialog
const paymentDialog = document.getElementById("paymentDialog");
const paymentTitle = document.getElementById("paymentTitle");
const totalFee = document.getElementById("totalFee");
const depositFee = document.getElementById("depositFee");
const balanceFee = document.getElementById("balanceFee");
const confirmPayment = document.getElementById("confirmPayment");

function openPayment(course, total) {
  const deposit = Math.round(total * 0.6);
  const balance = total - deposit;
  paymentTitle.textContent = course;
  totalFee.textContent = currency(total);
  depositFee.textContent = currency(deposit);
  balanceFee.textContent = currency(balance);
  const message = `Hello Wills ICT Services, I would like to enrol for ${course}. The course fee is ${currency(total)} and the 60% deposit is ${currency(deposit)}. Please confirm the payment details and next steps.`;
  confirmPayment.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  paymentDialog.showModal();
}

document.querySelectorAll("[data-course][data-price]").forEach(button => {
  button.addEventListener("click", () => {
    openPayment(button.dataset.course, Number(button.dataset.price));
  });
});
document.getElementById("dialogClose").addEventListener("click", () => paymentDialog.close());
paymentDialog.addEventListener("click", event => {
  if (event.target === paymentDialog) paymentDialog.close();
});

// Copy account number with a fallback for older browsers / non-secure previews.
const toast = document.getElementById("toast");
let toastTimer;
function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
}
document.getElementById("copyAccount").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(ACCOUNT_NUMBER);
    showToast("Account number copied.");
  } catch {
    const helper = document.createElement("textarea");
    helper.value = ACCOUNT_NUMBER;
    helper.setAttribute("readonly", "");
    helper.style.position = "absolute";
    helper.style.left = "-9999px";
    document.body.appendChild(helper);
    helper.select();
    const copied = document.execCommand("copy");
    helper.remove();
    showToast(copied ? "Account number copied." : `Account number: ${ACCOUNT_NUMBER}`);
  }
});

// Lightweight FAQ assistant. This is a scripted helper, not a connected generative AI service.
const chatLauncher = document.getElementById("chatLauncher");
const chatPanel = document.getElementById("chatPanel");
const chatClose = document.getElementById("chatClose");
const chatMessages = document.getElementById("chatMessages");
const chatForm = document.getElementById("chatForm");
const chatInput = document.getElementById("chatInput");

function toggleChat(open) {
  chatPanel.classList.toggle("open", open);
  chatPanel.setAttribute("aria-hidden", String(!open));
  if (open) chatInput.focus();
}
chatLauncher.addEventListener("click", () => toggleChat(!chatPanel.classList.contains("open")));
chatClose.addEventListener("click", () => toggleChat(false));

function addMessage(message, type) {
  const bubble = document.createElement("div");
  bubble.className = `chat-bubble ${type === "user" ? "user-message" : "assistant-message"}`;
  bubble.textContent = message;
  chatMessages.appendChild(bubble);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function getReply(question) {
  const q = question.toLowerCase();
  if (/web|website|html|css|javascript/.test(q))
    return "Our Web Development course covers HTML, CSS and JavaScript. It costs ₦100,000 and runs for 8–10 weeks. The 60% starting deposit is ₦60,000.";
  if (/data|power bi|excel analysis/.test(q))
    return "Data Analysis covers Excel, charts, Power BI basics and reporting. It costs ₦70,000 for 6 weeks, with a ₦42,000 starting deposit.";
  if (/virtual|assistant|remote work/.test(q))
    return "Our Virtual Assistant course covers email, calendar and meeting support, customer service and Google Workspace. It costs ₦50,000 for 4 weeks; the deposit is ₦30,000.";
  if (/basic|computer|office|word|powerpoint/.test(q))
    return "Computer Basics + Office covers computer use, Word, Excel, PowerPoint, internet and email. It costs ₦35,000 for 4 weeks; the deposit is ₦21,000.";
  if (/price|fee|cost|how much|payment|deposit|pay/.test(q))
    return "Course fees: Computer Basics ₦35,000; Web Development ₦100,000; Data Analysis ₦70,000; Virtual Assistant ₦50,000. Pay 60% to begin and the remaining 40% before your final project. Select a course on the page to view payment details.";
  if (/where|location|address|visit/.test(q))
    return "Wills ICT Services is located in Rumuekini, Port Harcourt, Rivers State. The listed opening days are Monday to Friday, from 8:00 AM.";
  if (/print|photocopy|scan|laminat|typing|registration/.test(q))
    return "We offer printing, photocopying, scanning, lamination, typing and online registration assistance.";
  if (/website for|business website/.test(q))
    return "We can help with simple professional websites for businesses, schools, churches and organisations. Please contact us on WhatsApp to discuss what you need.";
  if (/hello|hi|good morning|good afternoon/.test(q))
    return "Hello! What would you like to know about Wills ICT Services today?";
  return "I can answer common questions about our courses, fees, payment plan, services and location. For a personal enquiry, use the WhatsApp link below and our team can assist you.";
}

function submitQuestion(question) {
  const cleaned = question.trim();
  if (!cleaned) return;
  addMessage(cleaned, "user");
  chatInput.value = "";
  window.setTimeout(() => addMessage(getReply(cleaned), "assistant"), 250);
}
chatForm.addEventListener("submit", event => {
  event.preventDefault();
  submitQuestion(chatInput.value);
});
document.querySelectorAll(".quick-questions button").forEach(button => {
  button.addEventListener("click", () => submitQuestion(button.dataset.question));
});
