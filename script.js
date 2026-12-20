const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".nav");

if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  });

  navigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navigation.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation");
    });
  });
}

const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();


// Submit inquiries through Formspree without leaving the page.
const inquiryForm = document.querySelector("#inquiryForm");
if (inquiryForm) {
  const submitButton = inquiryForm.querySelector('button[type="submit"]');
  const statusMessage = inquiryForm.querySelector("#inquiry-status");
  const originalButtonText = submitButton ? submitButton.innerHTML : "";

  inquiryForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!inquiryForm.reportValidity()) return;

    if (submitButton) {
      submitButton.disabled = true;
      submitButton.textContent = "Sending...";
    }
    if (statusMessage) {
      statusMessage.textContent = "Sending your inquiry…";
      statusMessage.setAttribute("aria-live", "polite");
    }

    try {
      const response = await fetch(inquiryForm.action, {
        method: "POST",
        body: new FormData(inquiryForm),
        headers: { Accept: "application/json" }
      });

      if (!response.ok) {
        let message = "Something went wrong. Please try again in a moment.";
        try {
          const result = await response.json();
          if (result.errors && result.errors.length) {
            message = result.errors.map((error) => error.message).join(" ");
          }
        } catch (_) {}
        throw new Error(message);
      }

      inquiryForm.reset();
      if (statusMessage) {
        statusMessage.textContent = "Thank you! Your inquiry has been sent successfully. I'll be in touch as soon as I can.";
        statusMessage.dataset.state = "success";
      }
    } catch (error) {
      if (statusMessage) {
        statusMessage.textContent = error.message || "We couldn't send your inquiry. Please check your connection and try again.";
        statusMessage.dataset.state = "error";
      }
    } finally {
      if (submitButton) {
        submitButton.disabled = false;
        submitButton.innerHTML = originalButtonText;
      }
    }
  });
}
