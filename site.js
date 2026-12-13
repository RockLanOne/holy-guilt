(() => {
  "use strict";
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");
  const closeMenu = () => {
    toggle?.setAttribute("aria-expanded", "false");
    nav?.classList.remove("is-open");
  };
  toggle?.addEventListener("click", () => {
    const open = toggle.getAttribute("aria-expanded") !== "true";
    toggle.setAttribute("aria-expanded", String(open));
    nav.classList.toggle("is-open", open);
  });
  document.addEventListener("keydown", (event) => {
    if (
      event.key === "Escape" &&
      toggle?.getAttribute("aria-expanded") === "true"
    ) {
      closeMenu();
      toggle.focus();
    }
  });
  document.addEventListener("click", (event) => {
    if (!event.target.closest(".site-header")) closeMenu();
  });
  nav
    ?.querySelectorAll("a")
    .forEach((a) => a.addEventListener("click", closeMenu));
  const media = window.matchMedia("(min-width: 901px)");
  media.addEventListener("change", closeMenu);

  const form = document.querySelector("#contact-form");
  if (!form) return;
  const inquiry = document.querySelector("#cf-inquiry");
  const subject = form.querySelector('[name="_subject"]');
  const updateSubject = () => {
    subject.value = "Holy Guilt: " + inquiry.value;
  };
  inquiry.addEventListener("change", updateSubject);
  updateSubject();
  const errorBox = document.querySelector("#form-error");
  const button = form.querySelector('button[type="submit"]');
  const showError = (message) => {
    errorBox.textContent = message;
    errorBox.hidden = false;
  };
  let sending = false;
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (sending || !form.reportValidity()) return;
    errorBox.hidden = true;
    const payload = new FormData(form);
    if (!payload.get("cf-turnstile-response")) {
      showError(
        "Please complete the security check. If it does not load, please try again in a moment.",
      );
      return;
    }
    sending = true;
    button.disabled = true;
    button.textContent = "Sending Message";
    form.setAttribute("aria-busy", "true");
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 25000);
    try {
      const response = await fetch(form.action, {
        method: "POST",
        body: payload,
        headers: { Accept: "application/json" },
        signal: controller.signal,
      });
      if (!response.ok) throw new Error("send failed");
      const result = await response.json();
      if (String(result.success) !== "true") throw new Error("send failed");
      form.hidden = true;
      const intro = document.querySelector(".form-intro");
      if (intro) intro.hidden = true;
      const thanks = document.querySelector("#form-thanks");
      thanks.hidden = false;
      thanks.focus();
    } catch (error) {
      showError(
        error.name === "AbortError"
          ? "Delivery could not be confirmed. Please try again in a moment."
          : "Something went wrong sending your message. Please try again.",
      );
      sending = false;
      button.disabled = false;
      button.textContent = "Send Message";
      form.removeAttribute("aria-busy");
    } finally {
      clearTimeout(timeout);
    }
  });
})();
