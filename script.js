
document.addEventListener("DOMContentLoaded", () => {

  // --------------------------------
  // MENU MOBILE
  // --------------------------------

  const menuButton = document.querySelector(".menu-toggle");
  const navigation = document.querySelector(".main-navigation");

  if (menuButton && navigation) {
    menuButton.addEventListener("click", () => {
      const isOpen = navigation.classList.toggle("open");

      menuButton.setAttribute("aria-expanded", String(isOpen));
      menuButton.setAttribute(
        "aria-label",
        isOpen ? "Fermer le menu" : "Ouvrir le menu"
      );
    });

    navigation.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navigation.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Ouvrir le menu");
      });
    });
  }

  // --------------------------------
  // SOUS-MENUS
  // --------------------------------

  const dropdownButtons = document.querySelectorAll(".dropdown-trigger");

  dropdownButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const parent = button.closest(".nav-group");
      const isOpen = parent.classList.toggle("dropdown-open");

      button.setAttribute("aria-expanded", String(isOpen));

      dropdownButtons.forEach((otherButton) => {
        if (otherButton !== button) {
          otherButton.closest(".nav-group").classList.remove("dropdown-open");
          otherButton.setAttribute("aria-expanded", "false");
        }
      });
    });
  });

  // --------------------------------
  // ANIMATIONS AU DEFILEMENT
  // --------------------------------

  const revealElements = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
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
      observer.observe(element);
    });
  } else {
    revealElements.forEach((element) => {
      element.classList.add("visible");
    });
  }

  // --------------------------------
  // ANNEE AUTOMATIQUE
  // --------------------------------

  const year = document.getElementById("current-year");

  if (year) {
    year.textContent = new Date().getFullYear();
  }

  // --------------------------------
  // LIEN ACTIF DANS LA NAVIGATION
  // --------------------------------

  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(
    '.main-navigation a[href^="#"]'
  );

  if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            navLinks.forEach((link) => {
              link.classList.toggle(
                "active",
                link.getAttribute("href") === "#" + entry.target.id
              );
            });
          }
        });
      },
      {
        rootMargin: "-30% 0px -60% 0px"
      }
    );

    sections.forEach((section) => {
      sectionObserver.observe(section);
    });
  }

  // --------------------------------
  // FERMETURE DU MENU AU CLIC EXTERIEUR
  // --------------------------------

  document.addEventListener("click", (event) => {
    if (
      navigation &&
      menuButton &&
      !navigation.contains(event.target) &&
      !menuButton.contains(event.target)
    ) {
      navigation.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Ouvrir le menu");
    }

    dropdownButtons.forEach((button) => {
      const group = button.closest(".nav-group");

      if (!group.contains(event.target)) {
        group.classList.remove("dropdown-open");
        button.setAttribute("aria-expanded", "false");
      }
    });
  });

  // --------------------------------
  // NAVIGATION AU CLAVIER
  // --------------------------------

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      navigation?.classList.remove("open");
      menuButton?.setAttribute("aria-expanded", "false");

      dropdownButtons.forEach((button) => {
        button.closest(".nav-group").classList.remove("dropdown-open");
        button.setAttribute("aria-expanded", "false");
      });
    }
  });

});
