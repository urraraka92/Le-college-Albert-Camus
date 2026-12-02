
"use strict";

document.addEventListener("DOMContentLoaded", () => {

  /* ======================================
     ANNÉE AUTOMATIQUE
  ====================================== */

  const yearElements = document.querySelectorAll("#current-year");

  yearElements.forEach((element) => {
    element.textContent = new Date().getFullYear();
  });


  /* ======================================
     MENU MOBILE ACCESSIBLE
  ====================================== */

  const menuButton = document.querySelector(".menu-toggle");
  const navigation = document.querySelector(".main-navigation");

  if (menuButton && navigation) {

    const closeMenu = () => {
      navigation.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Ouvrir le menu");
      menuButton.textContent = "☰";
    };

    menuButton.addEventListener("click", () => {
      const isOpen = navigation.classList.toggle("open");

      menuButton.setAttribute("aria-expanded", String(isOpen));
      menuButton.setAttribute(
        "aria-label",
        isOpen ? "Fermer le menu" : "Ouvrir le menu"
      );

      menuButton.textContent = isOpen ? "✕" : "☰";
    });

    navigation.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        closeMenu();
        menuButton.focus();
      }
    });

    document.addEventListener("click", (event) => {
      if (
        !navigation.contains(event.target) &&
        !menuButton.contains(event.target)
      ) {
        closeMenu();
      }
    });
  }


  /* ======================================
     ANIMATIONS AU DÉFILEMENT
  ====================================== */

  const revealElements = document.querySelectorAll(
    ".section-heading, .intro-main, .intro-stats, .feature-card, .news-card, .contact-summary"
  );

  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealElements.forEach((element) => {
      element.classList.add("visible");
    });
  } else {

    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            currentObserver.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -35px 0px"
      }
    );

    revealElements.forEach((element) => {
      element.classList.add("reveal");
      observer.observe(element);
    });
  }


  /* ======================================
     RECHERCHE ET FILTRES ACTUALITÉS
  ====================================== */

  const searchInput = document.querySelector("#news-search");
  const categorySelect = document.querySelector("#news-category");
  const newsCards = document.querySelectorAll("#news-list .news-card");
  const noNewsMessage = document.querySelector("#no-news");

  function filterNews() {

    if (!searchInput || !categorySelect || !newsCards.length) {
      return;
    }

    const searchValue = searchInput.value
      .trim()
      .toLocaleLowerCase("fr");

    const categoryValue = categorySelect.value;

    let visibleCount = 0;

    newsCards.forEach((card) => {

      const cardText = card.textContent.toLocaleLowerCase("fr");
      const cardCategory = card.dataset.category || "";

      const matchesSearch = cardText.includes(searchValue);

      const matchesCategory =
        categoryValue === "all" ||
        categoryValue === cardCategory;

      const isVisible = matchesSearch && matchesCategory;

      card.hidden = !isVisible;

      if (isVisible) {
        visibleCount++;
      }
    });

    if (noNewsMessage) {
      noNewsMessage.hidden = visibleCount !== 0;
    }
  }

  if (searchInput) {
    searchInput.addEventListener("input", filterNews);
  }

  if (categorySelect) {
    categorySelect.addEventListener("change", filterNews);
  }


  /* ======================================
     LIENS EXTERNES : OUVERTURE SÉCURISÉE
  ====================================== */

  document.querySelectorAll('a[target="_blank"]').forEach((link) => {
    link.setAttribute("rel", "noopener noreferrer");
  });

});
