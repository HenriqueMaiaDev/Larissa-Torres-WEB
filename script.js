document.addEventListener("DOMContentLoaded", () => {
  /* =========================
     INTRO DO HERO
     Faz o nome e o texto entrarem assim que a página carrega
  ========================== */
  const heroContent = document.querySelector(".hero-content");
  if (heroContent) {
    requestAnimationFrame(() => {
      heroContent.classList.add("intro-on");
    });
  }

  /* =========================
     REVEAL ON SCROLL
     Faz os blocos entrarem suavemente ao aparecer na tela
  ========================== */
  const revealElements = document.querySelectorAll(".reveal");

  const showAll = () => {
    revealElements.forEach((el) => el.classList.add("is-visible"));
  };

  if (!("IntersectionObserver" in window)) {
    showAll();
  } else {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14 });

    revealElements.forEach((el) => observer.observe(el));

    /* fallback de segurança */
    setTimeout(() => {
      const anyVisible = document.querySelector(".reveal.is-visible");
      if (!anyVisible) showAll();
    }, 1200);
  }

  /* =========================
     FORMULÁRIO -> WHATSAPP
     Pega os dados do formulário e abre o WhatsApp com a mensagem pronta
  ========================== */
  const form = document.getElementById("contactForm");

  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();

      const nome = document.getElementById("nome").value.trim();
      const idade = document.getElementById("idade").value.trim();
      const ajuda = document.getElementById("ajuda").value.trim();

      const mensagem =
        `Olá! Meu nome é ${nome}.%0A` +
        `Idade: ${idade}.%0A` +
        `Como posso te ajudar:%0A${encodeURIComponent(ajuda)}`;

      const numero = "5516992500807";
      const url = `https://wa.me/${numero}?text=${mensagem}`;

      window.open(url, "_blank");
    });
  }

  /* =========================
   MENU DROPDOWN
   Abre abaixo do botão e fecha ao clicar
========================= */
const menuBtn = document.getElementById("menuBtn");
const menuDropdown = document.getElementById("menuDropdown");

if (menuBtn && menuDropdown) {
  menuBtn.addEventListener("click", () => {
    const isActive = menuDropdown.classList.toggle("active");
    menuBtn.classList.toggle("active", isActive);
    menuBtn.setAttribute("aria-expanded", String(isActive));
  });

  // fecha o menu ao clicar em um link
  menuDropdown.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menuDropdown.classList.remove("active");
      menuBtn.classList.remove("active");
      menuBtn.setAttribute("aria-expanded", "false");
    });
  });

  // fecha ao clicar fora
  document.addEventListener("click", (event) => {
    const clickedInside = event.target.closest(".menu-wrap");
    if (!clickedInside) {
      menuDropdown.classList.remove("active");
      menuBtn.classList.remove("active");
      menuBtn.setAttribute("aria-expanded", "false");
    }
  });
}

  
});