// Cinematic flower intro: bloom, break into fragments, then reveal the store.
(() => {
  const screen = document.getElementById("introScreen");
  const skip = document.getElementById("introSkip");
  if (!screen) {
    document.body.classList.add("site-ready");
    return;
  }

  let finished = false;
  let shatterTimer;
  let finishTimer;

  function revealSite() {
    if (finished) return;
    finished = true;
    clearTimeout(shatterTimer);
    clearTimeout(finishTimer);
    screen.classList.add("is-leaving");
    document.body.classList.remove("intro-lock");
    document.body.classList.add("site-ready");
    window.setTimeout(() => screen.remove(), 1200);
  }

  function startExit() {
    if (finished || screen.classList.contains("is-shattering")) return;
    screen.classList.add("is-shattering");
    finishTimer = window.setTimeout(revealSite, 1050);
  }

  skip.addEventListener("click", revealSite);

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    window.setTimeout(revealSite, 900);
  } else {
    shatterTimer = window.setTimeout(startExit, 3650);
  }
})();

const PRICE = 300;
const WHATSAPP_NUMBER = "212775700990";
let quantity = 1;

const mainImage = document.getElementById("mainProductImage");
document.querySelectorAll(".thumb").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".thumb").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    mainImage.src = button.dataset.image;
    mainImage.alt = button.dataset.alt;
  });
});

const quantityOutput = document.getElementById("quantityOutput");
const cityChoice = document.getElementById("cityChoice");
const otherCityField = document.getElementById("otherCityField");
const otherCityInput = document.getElementById("otherCity");
const deliveryElement = document.getElementById("delivery");
const subtotalElement = document.getElementById("subtotal");
const totalElement = document.getElementById("total");
const deliveryNote = document.getElementById("deliveryNote");

function deliveryCost() {
  return cityChoice.value === "Marrakech" ? 20 : 35;
}

function updateSummary() {
  const subtotal = PRICE * quantity;
  const delivery = deliveryCost();
  quantityOutput.textContent = String(quantity);
  subtotalElement.textContent = `${subtotal} DH`;
  deliveryElement.textContent = `${delivery} DH`;
  totalElement.textContent = `${subtotal + delivery} DH`;
  deliveryNote.textContent = cityChoice.value === "Marrakech"
    ? "التوصيل إلى مراكش: 20 درهماً"
    : "التوصيل خارج مراكش: 35 درهماً";
}

document.getElementById("minusQty").addEventListener("click", () => {
  quantity = Math.max(1, quantity - 1);
  updateSummary();
});
document.getElementById("plusQty").addEventListener("click", () => {
  quantity = Math.min(3, quantity + 1);
  updateSummary();
});

cityChoice.addEventListener("change", () => {
  const isOther = cityChoice.value === "Other";
  otherCityField.hidden = !isOther;
  otherCityInput.required = isOther;
  updateSummary();
});

document.getElementById("orderForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const error = document.getElementById("formError");
  error.textContent = "";

  if (!form.reportValidity()) return;

  const data = new FormData(form);
  const firstName = String(data.get("firstName")).trim();
  const lastName = String(data.get("lastName")).trim();
  const phone = String(data.get("phone")).trim();
  const city = cityChoice.value === "Marrakech"
    ? "مراكش"
    : String(data.get("otherCity")).trim();
  const address = String(data.get("address")).trim();

  if (!city) {
    error.textContent = "يرجى كتابة اسم المدينة.";
    return;
  }

  const delivery = deliveryCost();
  const subtotal = PRICE * quantity;
  const total = subtotal + delivery;

  const message = [
    "السلام عليكم، أريد تأكيد هذا الطلب من The Sound of Silence:",
    "",
    `الاسم الكامل: ${firstName} ${lastName}`,
    `رقم الهاتف: ${phone}`,
    `المنتج: Oversized Hoodie & Baggy Pants`,
    `التصميم: ${document.querySelector(".thumb.active span")?.textContent || "المزخرف"}`,
    `الكمية: ${quantity}`,
    `ثمن المنتجات: ${subtotal} درهم`,
    `المدينة: ${city}`,
    `العنوان: ${address}`,
    `التوصيل: ${delivery} درهم`,
    `المجموع الإجمالي: ${total} درهم`,
    "",
    "المرجو تأكيد الطلب. شكراً."
  ].join("\n");

  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank", "noopener,noreferrer");
});

document.getElementById("year").textContent = new Date().getFullYear();
updateSummary();
