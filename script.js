// Simple JavaScript for interaction

document.addEventListener("DOMContentLoaded", () => {

  console.log("Portfolio Loaded!");

  // Smooth scrolling effect for section navigation (future use if nav menu is added)

  const links = document.querySelectorAll("a[href^='#']");

  links.forEach(link => {

    link.addEventListener("click", e => {

      e.preventDefault();

      document.querySelector(link.getAttribute("href")).scrollIntoView({

        behavior: "smooth"

      });

    });

  });

});