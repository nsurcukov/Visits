const CONTACTS = {
  avito: "https://www.avito.ru/brands/i20652868/all?iid=8268101151&src=search_seller_info&sellerId=533c7c45d21c80c1e574cd987003d5ce",
  telegram: "https://t.me/velo_guru_64",
  instagram: "https://instagram.com/electrotransport_",
  website: "https://eletrans.ru/",
  phone: "+79962674045",
  max: "" // вставьте ссылку на ваш MAX-аккаунт
};

for (const [id, value] of Object.entries(CONTACTS)) {
  const el = document.getElementById(id);
  if (!el) continue;

  if (!value) {
    // Ссылка не задана: карточка выглядит неактивной
    el.classList.add("is-disabled");
    el.removeAttribute("target");
    el.setAttribute("aria-disabled", "true");
    el.addEventListener("click", (e) => e.preventDefault());
    continue;
  }

  el.href = id === "phone" ? `tel:${value}` : value;
}

// Показываем номер телефона в карточке
const phoneText = document.getElementById("phone-text");
if (phoneText && CONTACTS.phone) {
  const d = CONTACTS.phone.replace(/\D/g, "");
  phoneText.textContent = d.length === 11
    ? `+${d[0]} ${d.slice(1, 4)} ${d.slice(4, 7)}-${d.slice(7, 9)}-${d.slice(9)}`
    : CONTACTS.phone;
}

// ===== Анимации для телефона =====
const cards = document.querySelectorAll(".link-card");

// Отклик на касание: вспышка и лёгкая вибрация (где поддерживается)
cards.forEach((card) => {
  card.addEventListener("pointerdown", () => {
    card.classList.add("tap");
    if (navigator.vibrate) navigator.vibrate(12);
    setTimeout(() => card.classList.remove("tap"), 220);
  });
});

// Плавное появление блоков при прокрутке
const reveal = [...document.querySelectorAll(".rv")];
reveal.forEach((el) => {
  const i = [...el.parentNode.children].indexOf(el);
  el.style.setProperty("--d", `${Math.min(i, 5) * 0.09}s`);
});
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    });
  }, { threshold: 0.12 });
  reveal.forEach((el) => io.observe(el));
} else {
  reveal.forEach((el) => el.classList.add("in"));
}

// Сетка на фоне чуть смещается при скролле
let ticking = false;
addEventListener("scroll", () => {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => {
    document.body.style.setProperty("--gy", scrollY);
    ticking = false;
  });
}, { passive: true });
