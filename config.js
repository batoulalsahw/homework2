// Edit these values with the clinic's real details before publishing the site.
// Use the full international format for WhatsApp, without spaces (for example: 9639...).
window.clinicConfig = {
  phone: "",
  whatsapp: "",
  email: "",
  addressAr: "",
  addressEn: "",
  mapUrl: "",
  // Paste a hosted HTTPS checkout link from your payment provider, never card details.
  paymentUrl: "",
  services: [
    {
      nameAr: "فحص الأسنان",
      nameEn: "Dental check-up",
      descriptionAr: "فحص أولي للتعرّف على احتياجات الأسنان.",
      descriptionEn: "An initial check-up to discuss your dental care needs.",
      // These sample prices are for the demo only. Replace them with clinic prices.
      price: "10 USD"
    },
    {
      nameAr: "تنظيف الأسنان",
      nameEn: "Teeth cleaning",
      descriptionAr: "تنظيف الأسنان وتقييم صحة اللثة.",
      descriptionEn: "A cleaning and gum-health assessment.",
      price: "20 USD"
    },
    {
      nameAr: "حشوة أسنان",
      nameEn: "Dental filling",
      descriptionAr: "يعتمد العلاج والسعر النهائي على الفحص.",
      descriptionEn: "Treatment and final price depend on the examination.",
      price: "25 USD"
    },
    {
      nameAr: "تبييض الأسنان",
      nameEn: "Teeth whitening",
      descriptionAr: "اسألي العيادة عن الخيارات المناسبة لحالتك.",
      descriptionEn: "Ask the clinic about options suitable for you.",
      price: "30 USD"
    }
  ],
  hours: [
    { dayAr: "السبت", dayEn: "Saturday", time: "09:00" },
    { dayAr: "الأحد", dayEn: "Sunday", time: "12:30" },
    { dayAr: "الاثنين", dayEn: "Monday", time: "12:30" },
    { dayAr: "الثلاثاء", dayEn: "Tuesday", time: "13:00" },
    { dayAr: "الأربعاء", dayEn: "Wednesday", time: "13:00" },
    { dayAr: "الخميس", dayEn: "Thursday", time: "13:15" },
    { dayAr: "الجمعة", dayEn: "Friday", timeAr: "مغلقة", timeEn: "Closed" }
  ]
};
