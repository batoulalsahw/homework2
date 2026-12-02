const config = window.clinicConfig;
const pageLanguage = localStorage.getItem("clinic-language") === "en" ? "en" : "ar";

function translate(language) {
  const suffix = language === "ar" ? "Ar" : "En";
  document.documentElement.lang = language;
  document.documentElement.dir = language === "ar" ? "rtl" : "ltr";

  document.querySelectorAll("[data-ar][data-en]").forEach((element) => {
    element.textContent = element.dataset[language];
  });

  document.querySelectorAll("[data-placeholder-ar][data-placeholder-en]").forEach((element) => {
    element.placeholder = element.dataset[`placeholder${suffix}`];
  });

  document.querySelectorAll("[data-label-ar][data-label-en]").forEach((element) => {
    element.setAttribute("aria-label", element.dataset[`label${suffix}`]);
  });

  document.querySelectorAll("[data-alt-ar][data-alt-en]").forEach((element) => {
    element.alt = element.dataset[`alt${suffix}`];
  });

  document.querySelectorAll("[data-description-ar][data-description-en]").forEach((element) => {
    element.setAttribute("content", element.dataset[`description${suffix}`]);
  });

  document.querySelectorAll("[data-title-ar][data-title-en]").forEach((element) => {
    element.textContent = element.dataset[`title${suffix}`];
  });

  const languageButton = document.querySelector("#language-toggle");
  if (languageButton) {
    languageButton.textContent = language === "ar" ? "English" : "العربية";
  }

  renderServices(language);
  renderHours(language);
  renderClinicDetails(language);
}

function renderServices(language) {
  const list = document.querySelector("#services-list");
  if (list) {
    list.replaceChildren();
    config.services.forEach((service) => {
      const article = document.createElement("article");
      article.className = "service-card";

      const title = document.createElement("h2");
      title.textContent = language === "ar" ? service.nameAr : service.nameEn;

      const description = document.createElement("p");
      description.textContent = language === "ar" ? service.descriptionAr : service.descriptionEn;

      const price = document.createElement("p");
      price.className = "service-price";
      price.textContent = service.price;

      article.append(title, description, price);
      list.append(article);
    });
  }

  const serviceSelect = document.querySelector("#appointment-service");
  if (serviceSelect) {
    const previousIndex = serviceSelect.selectedIndex;
    const prompt = language === "ar" ? "اختاري الخدمة" : "Choose a service";
    serviceSelect.replaceChildren(new Option(prompt, ""));
    serviceSelect.options[0].disabled = true;
    config.services.forEach((service) => {
      serviceSelect.add(new Option(language === "ar" ? service.nameAr : service.nameEn, language === "ar" ? service.nameAr : service.nameEn));
    });
    serviceSelect.selectedIndex = previousIndex > 0 && previousIndex < serviceSelect.options.length ? previousIndex : 0;
  }
}

function renderHours(language) {
  const list = document.querySelector("#hours-list");
  if (!list) return;

  list.replaceChildren();
  config.hours.forEach((entry) => {
    const row = document.createElement("tr");
    const day = document.createElement("th");
    const time = document.createElement("td");

    day.scope = "row";
    day.textContent = language === "ar" ? entry.dayAr : entry.dayEn;
    time.textContent = (language === "ar" ? entry.timeAr : entry.timeEn) || entry.time || "";
    row.append(day, time);
    list.append(row);
  });
}

function renderClinicDetails(language) {
  const details = {
    phone: config.phone,
    whatsapp: config.whatsapp,
    email: config.email,
    address: language === "ar" ? config.addressAr : config.addressEn,
    map: config.mapUrl
  };
  const placeholders = {
    phone: language === "ar" ? "أضيفي رقم العيادة في config.js" : "Add the clinic phone in config.js",
    whatsapp: language === "ar" ? "أضيفي رقم واتساب في config.js" : "Add the WhatsApp number in config.js",
    email: language === "ar" ? "أضيفي البريد الإلكتروني في config.js" : "Add the email address in config.js",
    address: language === "ar" ? "أضيفي عنوان العيادة في config.js" : "Add the clinic address in config.js",
    map: language === "ar" ? "أضيفي رابط الخرائط في config.js" : "Add the map link in config.js"
  };

  document.querySelectorAll("[data-clinic-detail]").forEach((element) => {
    const key = element.dataset.clinicDetail;
    const value = details[key];
    if (element instanceof HTMLAnchorElement) {
      element.hidden = !value;
      if (value) {
        element.href = value;
      }
    } else {
      element.textContent = value || placeholders[key];
    }
  });

  document.querySelectorAll("[data-clinic-action]").forEach((element) => {
    const key = element.dataset.clinicAction;
    const value = details[key];
    element.hidden = !value;
    if (value) {
      element.href = key === "phone" ? `tel:${value.replace(/[^\d+]/g, "")}` :
        key === "whatsapp" ? `https://wa.me/${value.replace(/\D/g, "")}` :
          `mailto:${value}`;
    }
  });

  const paymentLink = document.querySelector("#payment-link");
  if (paymentLink) {
    const securePaymentUrl = /^https:\/\/\S+$/i.test(config.paymentUrl);
    paymentLink.hidden = !securePaymentUrl;
    paymentLink.href = securePaymentUrl ? config.paymentUrl : "#";
  }
}

document.querySelector("#language-toggle")?.addEventListener("click", () => {
  const language = document.documentElement.lang === "ar" ? "en" : "ar";
  localStorage.setItem("clinic-language", language);
  translate(language);
});

document.querySelectorAll("[data-clinic-form]").forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const language = document.documentElement.lang;
    const feedback = form.querySelector(".form-feedback");
    const channel = form.dataset.clinicForm;
    let destination;
    let message;

    if (channel === "booking") {
      const values = new FormData(form);
      const service = values.get("service");
      const date = values.get("date");
      const time = values.get("time");
      message = language === "ar"
        ? `طلب موعد جديد\nالاسم: ${values.get("name")}\nرقم الهاتف: ${values.get("phone")}\nالخدمة: ${service}\nالتاريخ: ${date}\nالوقت: ${time}`
        : `New appointment request\nName: ${values.get("name")}\nPhone: ${values.get("phone")}\nService: ${service}\nDate: ${date}\nTime: ${time}`;
      const channelChoice = values.get("channel");
      const whatsappNumber = config.whatsapp.replace(/\D/g, "");

      if (channelChoice === "whatsapp" && whatsappNumber) {
        destination = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
      } else if (channelChoice === "email" && config.email) {
        destination = `mailto:${encodeURIComponent(config.email)}?subject=${encodeURIComponent(language === "ar" ? "طلب حجز موعد" : "Appointment request")}&body=${encodeURIComponent(message)}`;
      } else {
        feedback.textContent = language === "ar"
          ? `وسيلة التواصل غير مفعّلة بعد. أضيفي ${channelChoice === "whatsapp" ? "رقم واتساب" : "البريد الإلكتروني"} إلى ملف config.js.`
          : `This contact method is not set up yet. Add the clinic ${channelChoice} to config.js.`;
        return;
      }
    } else {
      const values = new FormData(form);
      message = language === "ar"
        ? `رسالة من: ${values.get("name")}\nالبريد: ${values.get("email")}\nالرسالة: ${values.get("message")}`
        : `Message from: ${values.get("name")}\nEmail: ${values.get("email")}\nMessage: ${values.get("message")}`;
      if (!config.email) {
        feedback.textContent = language === "ar"
          ? "البريد الإلكتروني غير مضاف بعد. أضيفيه في ملف config.js."
          : "The clinic email is not set up yet. Add it to config.js.";
        return;
      }
      destination = `mailto:${encodeURIComponent(config.email)}?subject=${encodeURIComponent(language === "ar" ? "رسالة إلى العيادة" : "Message to the clinic")}&body=${encodeURIComponent(message)}`;
    }

    const sendLink = form.querySelector(".send-link");
    sendLink.href = destination;
    sendLink.hidden = false;
    feedback.textContent = language === "ar"
      ? "راجعي التفاصيل ثم اضغطي رابط الإرسال لفتح واتساب أو البريد. الموعد غير مؤكد حتى ترد العيادة."
      : "Review the details, then use the send link to open WhatsApp or email. The clinic must confirm your appointment.";
  });
});

translate(pageLanguage);

const appointmentDate = document.querySelector("#appointment-date");
if (appointmentDate) {
  const localToday = new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  appointmentDate.min = localToday;
}
