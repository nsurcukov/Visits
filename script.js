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
