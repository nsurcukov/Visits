  const CONTACTS = {
      avito: "https://www.avito.ru/brands/i20652868/all?iid=8268101151&src=search_seller_info&sellerId=533c7c45d21c80c1e574cd987003d5ce",

      telegram: "https://t.me/velo_guru_64",

      instagram: "https://instagram.com/electrotransport_",

      website: "https://eletrans.ru/",

      phone: "+79962674045",

      max: ""
    };

    // Устанавливаем ссылки
    for (const [id, url] of Object.entries(CONTACTS)) {
      const element = document.getElementById(id);

      if (!element || !url) continue;

      element.href = id === "phone"
        ? `tel:${url}`
        : url;
    }

  