const translations = {
  en: {
    brand: "JTC-technologies",
    nav_home: "Home",
    nav_details: "Details",
    nav_projects: "Projects",
    headline: "Electronics, Software & Smart Systems",
    subtitle: "Built, repaired and automated with precision.",
    cta: "Get Started",

    cat_electronics: "Electronics & Appliance Repair",
    cat_electronics_desc: "Diagnostics, repair and servicing of electronic devices.",
    cat_software: "Software Development",
    cat_software_desc: "Websites, applications and custom software solutions.",
    cat_automation: "Automation & Smart Home",
    cat_automation_desc: "Arduino, control systems and smart automation.",
    cat_other: "Other Technical Services",
    cat_other_desc: "Custom requests and special technical projects.",

    /* Electronics subcategories */
    elec_title: "Electronics & Appliance Repair",
    elec_subtitle: "Select the type of service you need",
    elec_audio: "Audio Systems",
    elec_audio_desc: "Speakers, amplifiers, sound systems",
    elec_power: "Power Supplies",
    elec_power_desc: "Adapters, chargers, internal PSUs",
    elec_appliances: "Home Appliances",
    elec_appliances_desc: "Small household electronics",
    elec_pcb: "Control Boards & PCB",
    elec_pcb_desc: "Diagnostics and board-level repair",
    elec_wiring: "Wiring & Diagnostics",
    elec_wiring_desc: "Fault finding and wiring fixes",
    elec_maintenance: "Preventive Maintenance",
    elec_maintenance_desc: "Inspection and long-term reliability",
    elec_other: "I don’t see what I need",
    elec_other_desc: "Describe your issue in detail",

    /* Software subcategories */
    soft_title: "Software Development",
    soft_subtitle: "Select the type of software service you need",
    soft_website: "Website Development",
    soft_website_desc: "Full websites, landing pages, web apps",
    soft_mobile: "Mobile Applications",
    soft_mobile_desc: "iOS, Android or cross-platform apps",
    soft_desktop: "Desktop Applications",
    soft_desktop_desc: "Windows, Mac, or Linux programs",
    soft_custom: "Custom Software Solutions",
    soft_custom_desc: "Tailor-made applications for your needs",
    soft_maintenance: "Maintenance & Support",
    soft_maintenance_desc: "Updates, bug fixes, improvements",
    soft_other: "I don’t see what I need",
    soft_other_desc: "Describe your software requirement",

    /* Automation subcategories */
    auto_title: "Automation & Smart Home",
    auto_subtitle: "Select the type of automation service you need",
    auto_home: "Home Automation",
    auto_home_desc: "Smart switches, lighting, and control",
    auto_arduino: "Arduino Projects",
    auto_arduino_desc: "Custom Arduino-based systems",
    auto_industrial: "Industrial Automation",
    auto_industrial_desc: "PLC, sensors, and automation systems",
    auto_security: "Security & Monitoring",
    auto_security_desc: "CCTV, alarms, and monitoring solutions",
    auto_integration: "Integration",
    auto_integration_desc: "Connecting devices for smart home",
    auto_other: "I don’t see what I need",
    auto_other_desc: "Describe your automation project",

    /* Other category placeholder */
    other_title: "Other Technical Services",
    other_subtitle: "Describe your request or project",
    other_other: "Submit your request",
    other_other_desc: "Provide details about your custom project"
  },

  mk: {
    brand: "JTC-технологии",
    nav_home: "Почетна",
    nav_details: "Детали",
    nav_projects: "Проекти",
    headline: "Електроника, софтвер и паметни системи",
    subtitle: "Професионално изработени, сервисирани и автоматизирани решенија.",
    cta: "Започни",

    cat_electronics: "Електроника и сервис на апарати",
    cat_electronics_desc: "Дијагностика, поправка и сервисирање на електронски уреди.",
    cat_software: "Развој на софтвер",
    cat_software_desc: "Веб-страници, апликации и прилагодени софтверски решенија.",
    cat_automation: "Автоматизација и паметен дом",
    cat_automation_desc: "Arduino, управувачки системи и паметна автоматизација.",
    cat_other: "Други технички услуги",
    cat_other_desc: "Прилагодени барања и специјални технички проекти.",

    /* Electronics subcategories */
    elec_title: "Електроника и сервис на апарати",
    elec_subtitle: "Изберете ја услугата што ви е потребна",
    elec_audio: "Аудио системи",
    elec_audio_desc: "Звучници, засилувачи и аудио опрема",
    elec_power: "Напојувања",
    elec_power_desc: "Адаптери, полначи и напојувачки модули",
    elec_appliances: "Домашни апарати",
    elec_appliances_desc: "Мали електрични и електронски уреди",
    elec_pcb: "Контролни плочи и PCB",
    elec_pcb_desc: "Дијагностика и поправка на плочи",
    elec_wiring: "Инсталации и дијагностика",
    elec_wiring_desc: "Пронаоѓање дефекти и поправки",
    elec_maintenance: "Превентивно одржување",
    elec_maintenance_desc: "Проверка и сигурна работа",
    elec_other: "Не ја гледам мојата услуга",
    elec_other_desc: "Опишете го вашиот проблем",

    /* Software subcategories */
    soft_title: "Развој на софтвер",
    soft_subtitle: "Изберете ја услугата што ви е потребна",
    soft_website: "Веб-страници",
    soft_website_desc: "Целосни веб-страници, лендинг и веб апликации",
    soft_mobile: "Мобилни апликации",
    soft_mobile_desc: "iOS, Android или крос-платформ апликации",
    soft_desktop: "Десктоп апликации",
    soft_desktop_desc: "Windows, Mac или Linux програми",
    soft_custom: "Прилагодени софтверски решенија",
    soft_custom_desc: "Апликации создадени по ваши потреби",
    soft_maintenance: "Oдржување и поддршка",
    soft_maintenance_desc: "Ажурирања, поправки и подобрувања",
    soft_other: "Не ја гледам мојата услуга",
    soft_other_desc: "Опишете го вашиот софтверски проблем",

    /* Automation subcategories */
    auto_title: "Автоматизација и паметен дом",
    auto_subtitle: "Изберете ја услугата што ви е потребна",
    auto_home: "Паметен дом",
    auto_home_desc: "Смарт прекинувачи, осветлување и контрола",
    auto_arduino: "Arduino проекти",
    auto_arduino_desc: "Прилагодени Arduino системи",
    auto_industrial: "Индустриска автоматизација",
    auto_industrial_desc: "PLC, сензори и автоматизациски системи",
    auto_security: "Сигурност и мониторинг",
    auto_security_desc: "CCTV, аларми и системи за мониторинг",
    auto_integration: "Интеграција",
    auto_integration_desc: "Поврзување на уреди за паметен дом",
    auto_other: "Не ја гледам мојата услуга",
    auto_other_desc: "Опишете го вашиот автоматизациски проект",

    /* Other category placeholder */
    other_title: "Други технички услуги",
    other_subtitle: "Опишете го вашето барање или проект",
    other_other: "Испратете го вашето барање",
    other_other_desc: "Детално опишете го вашиот прилагоден проект"
  }
};

function setLanguage(lang) {
  localStorage.setItem("siteLang", lang);
  applyLanguage(lang);
}

function applyLanguage(lang) {
  document.documentElement.lang = lang;

  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (translations[lang] && translations[lang][key]) {
      el.textContent = translations[lang][key];
    }
  });

  document.getElementById("btn-en")?.classList.toggle("active", lang === "en");
  document.getElementById("btn-mk")?.classList.toggle("active", lang === "mk");
}

document.addEventListener("DOMContentLoaded", () => {
  const savedLang = localStorage.getItem("siteLang") || "en";
  applyLanguage(savedLang);
});