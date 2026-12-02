(() => {
  "use strict";

  const PRICE = 300;
  const WHATSAPP_NUMBER = "212775700990";
  const STORAGE_KEY = "sos-order-v2";
  const LANG_KEY = "sos-language";
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

  const translations = {
    ar: {
      skipIntro:"تجاوز المقدمة", orderNow:"اطلب الآن", discover:"اكتشف القطعة", heroTitle:"دع أسلوبك<br><em>يتحدث بصمت.</em>",
      heroIntro:"بساطة في التفاصيل، حضور لا يحتاج إلى ضجيج. اكتشف أول قطعة من The Sound of Silence.",
      productHeading:"قطعة تعبّر عنك.", productSubheading:"تصميم هادئ. تفاصيل مختارة.",
      printedFront:"مزخرف · أمام", printedBack:"مزخرف · خلف", plainFront:"سادة · أمام", plainBack:"سادة · خلف",
      galleryHint:"اضغط على الصور الصغيرة لمشاهدة تفاصيل التصميم.",
      productDescription:"طقم أسود بطابع Streetwear واسع ومريح، متوفر بتصميم مزخرف أو سادة. قطعة بسيطة بتفاصيل تمنحك حضوراً مختلفاً.",
      currency:"درهم", available:"متاح للطلب", hoodieSize:"مقاس الهودي", sizeGuide:"دليل المقاسات", pantsWaist:"مقاس خصر البنطال",
      quantity:"الكمية", quantityHint:"من قطعة إلى 3 قطع", productTotal:"ثمن المنتجات", secureNote:"ستنتقل إلى صفحة إتمام الطلب لإدخال معلومات التوصيل.",
      brandStatement:"صوت الصمت ليس غياباً للكلام، بل أسلوب يعبّر عنك دون الحاجة إلى شرحه.",
      instagramTitle:"تابعنا على<br><em>Instagram.</em>", instagramText:"شاهد الفيديو واكتشف أجواء العلامة على إنستغرام.",
      watchInstagram:"شاهد الفيديو على Instagram ↗", openInstagram:"فتح الفيديو على Instagram ↗",
      footerLine:"Minimalist Streetwear · Morocco", sizeGuideTitle:"دليل المقاسات",
      sizeNote:"هذه قياسات الجسم المرجعية بالسنتيمتر وليست قياسات القطعة نفسها. لأن القصة Oversized، لا يمكن ضمان المقاس النهائي دون قياس العينة الفعلية.",
      chestGuide:"الهودي — محيط الصدر", chest:"محيط الصدر", waistGuide:"البنطال — محيط الخصر", waistSize:"مقاس الخصر", waist:"محيط الخصر",
      sizeSource:"مرجع استرشادي لمقاسات الجسم: ASOS Men’s Size Guide. يجب مقارنة القياس مع قطعة مشابهة لديك. المقاس الفعلي للمنتج يحتاج قياس العينة من المورد.",
      close:"إغلاق", backToProduct:"العودة للمنتج", checkoutTitle:"خطوة واحدة<br><em>تفصلك عن طلبك.</em>",
      checkoutIntro:"أدخل معلوماتك بدقة حتى يصلك الطقم إلى العنوان الصحيح.", personalInfo:"معلومات التوصيل",
      firstName:"الاسم الشخصي *", lastName:"النسب *", phone:"رقم الهاتف *", city:"المدينة *",
      cityHelp:"اكتب اسم المدينة. التوصيل إلى مراكش 20 درهماً، وإلى باقي المدن 35 درهماً.",
      address:"العنوان بالتفصيل *", itemsPrice:"ثمن المنتجات", delivery:"التوصيل", grandTotal:"المجموع الإجمالي",
      sendWhatsApp:"إرسال الطلب عبر واتساب ↗", whatsappNote:"سيتم فتح واتساب برسالة جاهزة. راجعها ثم اضغط إرسال لإتمام الطلب.",
      yourSelection:"اختياراتك", setName:"Oversized Hoodie & Baggy Pants", design:"التصميم", unitPrice:"سعر القطعة",
      editSelection:"تعديل الاختيارات ←", designPrinted:"مزخرف", designPlain:"سادة",
      errorMissing:"يرجى إكمال جميع المعلومات المطلوبة.", errorCity:"يرجى كتابة اسم المدينة."
    },
    fr: {
      skipIntro:"Passer l’introduction", orderNow:"Commander", discover:"Découvrir l’ensemble", heroTitle:"Votre style<br><em>parle en silence.</em>",
      heroIntro:"La simplicité dans les détails, une présence sans bruit. Découvrez la première pièce de The Sound of Silence.",
      productHeading:"Une pièce qui vous ressemble.", productSubheading:"Un design sobre. Des détails choisis.",
      printedFront:"Imprimé · Avant", printedBack:"Imprimé · Dos", plainFront:"Uni · Avant", plainBack:"Uni · Dos",
      galleryHint:"Touchez les petites images pour découvrir les détails.",
      productDescription:"Un ensemble noir streetwear à la coupe ample et confortable, disponible en version imprimée ou unie. Une pièce sobre avec une vraie personnalité.",
      currency:"MAD", available:"Disponible", hoodieSize:"Taille du hoodie", sizeGuide:"Guide des tailles", pantsWaist:"Tour de taille du pantalon",
      quantity:"Quantité", quantityHint:"De 1 à 3 ensembles", productTotal:"Sous-total", secureNote:"Vous passerez à la page de commande pour saisir vos coordonnées.",
      brandStatement:"Le silence n’est pas l’absence de mots, c’est un style qui s’exprime sans explication.",
      instagramTitle:"Suivez-nous sur<br><em>Instagram.</em>", instagramText:"Découvrez l’univers de la marque à travers notre vidéo Instagram.",
      watchInstagram:"Voir la vidéo sur Instagram ↗", openInstagram:"Ouvrir la vidéo sur Instagram ↗",
      footerLine:"Streetwear minimaliste · Maroc", sizeGuideTitle:"Guide des tailles",
      sizeNote:"Ce tableau indique des mensurations corporelles de référence en centimètres, et non les mesures du vêtement. La coupe étant oversize, seule la mesure de l’échantillon réel permet de confirmer l’ajustement.",
      chestGuide:"Hoodie — tour de poitrine", chest:"Poitrine", waistGuide:"Pantalon — tour de taille", waistSize:"Taille pantalon", waist:"Tour de taille",
      sizeSource:"Référence indicative des mensurations : guide homme ASOS. Comparez vos mesures à un vêtement similaire. Les dimensions exactes de cet ensemble doivent être relevées sur l’échantillon du fournisseur.",
      close:"Fermer", backToProduct:"Retour au produit", checkoutTitle:"Plus qu’une étape<br><em>pour commander.</em>",
      checkoutIntro:"Renseignez vos coordonnées afin que votre ensemble arrive à la bonne adresse.", personalInfo:"Informations de livraison",
      firstName:"Prénom *", lastName:"Nom *", phone:"Téléphone *", city:"Ville *",
      cityHelp:"Saisissez votre ville. Livraison à Marrakech : 20 MAD. Autres villes : 35 MAD.",
      address:"Adresse complète *", itemsPrice:"Sous-total", delivery:"Livraison", grandTotal:"Total à payer",
      sendWhatsApp:"Envoyer la commande sur WhatsApp ↗", whatsappNote:"WhatsApp s’ouvrira avec votre message prérempli. Vérifiez-le puis appuyez sur Envoyer.",
      yourSelection:"Votre sélection", setName:"Oversized Hoodie & Baggy Pants", design:"Modèle", unitPrice:"Prix unitaire",
      editSelection:"Modifier la sélection ←", designPrinted:"Imprimé", designPlain:"Uni",
      errorMissing:"Veuillez remplir tous les champs obligatoires.", errorCity:"Veuillez saisir le nom de votre ville."
    }
  };

  let language = localStorage.getItem(LANG_KEY) || "ar";
  if (!translations[language]) language = "ar";

  function applyLanguage(nextLanguage) {
    language = translations[nextLanguage] ? nextLanguage : "ar";
    localStorage.setItem(LANG_KEY, language);
    document.documentElement.lang = language;
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
    $$("[data-lang]").forEach(button => button.classList.toggle("active", button.dataset.lang === language));
    $$("[data-i18n]").forEach(element => {
      const key = element.dataset.i18n;
      if (translations[language][key]) element.textContent = translations[language][key];
    });
    $$("[data-i18n-html]").forEach(element => {
      const key = element.dataset.i18nHtml;
      if (translations[language][key]) element.innerHTML = translations[language][key];
    });
    const firstName = $('input[name="firstName"]');
    if (firstName) firstName.placeholder = language === "ar" ? "الاسم" : "Prénom";
    const lastName = $('input[name="lastName"]');
    if (lastName) lastName.placeholder = language === "ar" ? "النسب" : "Nom";
    const city = $("#cityInput");
    if (city) city.placeholder = language === "ar" ? "مراكش / Marrakech" : "Marrakech / Casablanca";
    const address = $('textarea[name="address"]');
    if (address) address.placeholder = language === "ar" ? "الحي، الشارع، رقم المنزل، علامة قريبة..." : "Quartier, rue, numéro, repère proche...";
    const phone = $('input[name="phone"]');
    if (phone) phone.placeholder = "+212 6XX XX XX XX";
    refreshOrderSummary();
  }

  $$("[data-lang]").forEach(button => button.addEventListener("click", () => applyLanguage(button.dataset.lang)));

  // Cinematic intro only appears on the product page.
  const intro = $("#introScreen");
  if (intro) {
    let ended = false;
    let shatterTimer;
    let finishTimer;
    const reveal = () => {
      if (ended) return;
      ended = true;
      clearTimeout(shatterTimer);
      clearTimeout(finishTimer);
      intro.classList.add("is-leaving");
      document.body.classList.remove("intro-lock");
      document.body.classList.add("site-ready");
      window.setTimeout(() => intro.remove(), 1100);
    };
    const shatter = () => {
      if (ended) return;
      intro.classList.add("is-shattering");
      finishTimer = window.setTimeout(reveal, 1050);
    };
    $("#introSkip")?.addEventListener("click", reveal);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      window.setTimeout(reveal, 700);
    } else {
      shatterTimer = window.setTimeout(shatter, 3100);
    }
  }

  let quantity = 1;
  const quantityOutput = $("#quantityOutput");
  const mainImage = $("#mainProductImage");
  const thumbs = $$(".thumb");

  function selectedThumb() {
    return $(".thumb.active");
  }
  function productState() {
    const active = selectedThumb();
    return {
      design: active && active.dataset.image.includes("plain") ? "plain" : "printed",
      image: active ? active.dataset.image : "assets/hoodie-printed.jpg",
      hoodieSize: $("#hoodieSize")?.value || "S",
      pantsWaist: $("#pantsWaist")?.value || "30",
      quantity
    };
  }
  function updateProductPrice() {
    if (quantityOutput) quantityOutput.textContent = String(quantity);
    const total = $("#productSubtotal");
    if (total) total.textContent = `${PRICE * quantity} ${language === "ar" ? "DH" : "MAD"}`;
  }

  thumbs.forEach(button => button.addEventListener("click", () => {
    thumbs.forEach(item => item.classList.toggle("active", item === button));
    if (mainImage) {
      mainImage.src = button.dataset.image;
      mainImage.alt = language === "ar" ? button.dataset.altAr : button.dataset.altFr;
    }
  }));
  $("#minusQty")?.addEventListener("click", () => { quantity = Math.max(1, quantity - 1); updateProductPrice(); });
  $("#plusQty")?.addEventListener("click", () => { quantity = Math.min(3, quantity + 1); updateProductPrice(); });

  const sizeDialog = $("#sizeGuideDialog");
  $("#openSizeGuide")?.addEventListener("click", () => sizeDialog?.showModal());
  $("#closeSizeGuide")?.addEventListener("click", () => sizeDialog?.close());
  $("#doneSizeGuide")?.addEventListener("click", () => sizeDialog?.close());
  sizeDialog?.addEventListener("click", event => {
    if (event.target === sizeDialog) sizeDialog.close();
  });

  $("#continueOrder")?.addEventListener("click", event => {
    event.preventDefault();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(productState()));
    window.location.href = "order.html";
  });

  function getSavedOrder() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
      return {
        design: saved.design === "plain" ? "plain" : "printed",
        image: typeof saved.image === "string" && saved.image.startsWith("assets/") ? saved.image : "assets/hoodie-printed.jpg",
        hoodieSize: saved.hoodieSize || "S",
        pantsWaist: saved.pantsWaist || "30",
        quantity: Math.min(3, Math.max(1, Number(saved.quantity) || 1))
      };
    } catch {
      return { design:"printed", image:"assets/hoodie-printed.jpg", hoodieSize:"S", pantsWaist:"30", quantity:1 };
    }
  }

  const savedOrder = getSavedOrder();
  quantity = savedOrder.quantity;

  function refreshOrderSummary() {
    const orderSummaryImage = $("#summaryImage");
    if (orderSummaryImage) {
      orderSummaryImage.src = savedOrder.image;
      orderSummaryImage.alt = language === "ar" ? "صورة الطقم المختار" : "Image de l’ensemble choisi";
    }
    const design = $("#summaryDesign");
    if (design) design.textContent = translations[language][savedOrder.design === "plain" ? "designPlain" : "designPrinted"];
    const hoodie = $("#summaryHoodieSize");
    if (hoodie) hoodie.textContent = savedOrder.hoodieSize;
    const pants = $("#summaryPantsWaist");
    if (pants) pants.textContent = savedOrder.pantsWaist;
    const qty = $("#summaryQuantity");
    if (qty) qty.textContent = String(savedOrder.quantity);
  }

  const cityInput = $("#cityInput");
  const deliveryElement = $("#delivery");
  const subtotalElement = $("#subtotal");
  const totalElement = $("#total");
  const deliveryNote = $("#deliveryNote");

  function isMarrakech(value) {
    const normalized = String(value || "").trim().toLocaleLowerCase("fr")
      .normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    return normalized === "marrakech" || normalized === "marrakesh" || normalized === "مراكش";
  }
  function updateCheckoutTotals() {
    if (!deliveryElement) return;
    const delivery = isMarrakech(cityInput?.value) ? 20 : 35;
    const subtotal = PRICE * savedOrder.quantity;
    const total = subtotal + delivery;
    const currency = language === "ar" ? "DH" : "MAD";
    subtotalElement.textContent = `${subtotal} ${currency}`;
    deliveryElement.textContent = `${delivery} ${currency}`;
    totalElement.textContent = `${total} ${currency}`;
    deliveryNote.textContent = language === "ar"
      ? (delivery === 20 ? "التوصيل إلى مراكش: 20 درهماً" : "التوصيل خارج مراكش: 35 درهماً")
      : (delivery === 20 ? "Livraison à Marrakech : 20 MAD" : "Livraison hors Marrakech : 35 MAD");
  }
  cityInput?.addEventListener("input", updateCheckoutTotals);

  $("#orderForm")?.addEventListener("submit", event => {
    event.preventDefault();
    const form = event.currentTarget;
    const error = $("#formError");
    error.textContent = "";
    if (!form.reportValidity()) {
      error.textContent = translations[language].errorMissing;
      return;
    }
    const data = new FormData(form);
    const firstName = String(data.get("firstName") || "").trim();
    const lastName = String(data.get("lastName") || "").trim();
    const phone = String(data.get("phone") || "").trim();
    const city = String(data.get("city") || "").trim();
    const address = String(data.get("address") || "").trim();
    if (!city) {
      error.textContent = translations[language].errorCity;
      cityInput?.focus();
      return;
    }

    const delivery = isMarrakech(city) ? 20 : 35;
    const subtotal = PRICE * savedOrder.quantity;
    const total = subtotal + delivery;
    const designText = translations[language][savedOrder.design === "plain" ? "designPlain" : "designPrinted"];
    const message = language === "ar" ? [
      "السلام عليكم، أريد تأكيد طلبي من The Sound of Silence:",
      "",
      `الاسم الكامل: ${firstName} ${lastName}`,
      `رقم الهاتف: ${phone}`,
      `المنتج: Oversized Hoodie & Baggy Pants`,
      `التصميم: ${designText}`,
      `مقاس الهودي: ${savedOrder.hoodieSize}`,
      `مقاس خصر البنطال: ${savedOrder.pantsWaist}`,
      `الكمية: ${savedOrder.quantity}`,
      `ثمن المنتجات: ${subtotal} درهم`,
      `المدينة: ${city}`,
      `العنوان: ${address}`,
      `التوصيل: ${delivery} درهم`,
      `المجموع الإجمالي: ${total} درهم`,
      "",
      "المرجو تأكيد الطلب. شكراً."
    ].join("\n") : [
      "Bonjour, je souhaite confirmer cette commande The Sound of Silence :",
      "",
      `Nom complet : ${firstName} ${lastName}`,
      `Téléphone : ${phone}`,
      `Produit : Oversized Hoodie & Baggy Pants`,
      `Modèle : ${designText}`,
      `Taille hoodie : ${savedOrder.hoodieSize}`,
      `Tour de taille pantalon : ${savedOrder.pantsWaist}`,
      `Quantité : ${savedOrder.quantity}`,
      `Sous-total : ${subtotal} MAD`,
      `Ville : ${city}`,
      `Adresse : ${address}`,
      `Livraison : ${delivery} MAD`,
      `Total : ${total} MAD`,
      "",
      "Merci de confirmer ma commande."
    ].join("\n");

    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.location.href = whatsappUrl;
  });

  const year = $("#year");
  if (year) year.textContent = String(new Date().getFullYear());

  applyLanguage(language);
  updateProductPrice();
  refreshOrderSummary();
  updateCheckoutTotals();
})();
