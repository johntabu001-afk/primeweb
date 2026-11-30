document.addEventListener("DOMContentLoaded", () => {
  const menuButton = document.querySelector(".menu-toggle");
  const navigation = document.querySelector(".nav-links");

  if (menuButton && navigation) {
    menuButton.addEventListener("click", () => {
      const isOpen = navigation.classList.toggle("show");
      menuButton.setAttribute("aria-expanded", String(isOpen));
      menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
    });

    navigation.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        navigation.classList.remove("show");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Open navigation");
      });
    });
  }

  const currentPage = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-links a").forEach(link => {
    if (link.getAttribute("href") === currentPage) link.classList.add("active");
  });

  const year = document.querySelector("#year");
  if (year) year.textContent = new Date().getFullYear();

  const forms = document.querySelectorAll("#contact-form, #training-form");

  forms.forEach(form => {
    form.addEventListener("submit", async event => {
      event.preventDefault();

      const submitButton = form.querySelector('[type="submit"]');
      const status = form.querySelector(".form-status");
      submitButton.disabled = true;
      status.textContent = "Submitting your enquiry...";
      status.style.color = "#16834a";

      try {
        const response = await fetch(form.action, {
          method: "POST",
          body: new FormData(form),
          headers: { Accept: "application/json" }
        });

        if (!response.ok) {
          throw new Error(`Form submission failed with status ${response.status}`);
        }

        form.reset();
        status.textContent = "Thank you. Your enquiry has been submitted.";
      } catch (error) {
        console.error("Could not submit enquiry:", error);
        status.textContent = "Could not submit your enquiry. Please try again or contact us directly.";
        status.style.color = "#b42318";
      } finally {
        submitButton.disabled = false;
      }
    });
  });
});
