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
  const successDialog = document.querySelector("#inquiry-success");
  const closeSuccessDialog = document.querySelector("#close-success-dialog");

  if (successDialog && closeSuccessDialog) {
    closeSuccessDialog.addEventListener("click", () => successDialog.close());
    successDialog.addEventListener("click", (event) => {
      if (event.target === successDialog) successDialog.close();
    });
  }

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
        statusMessage.textContent = "Your inquiry was sent successfully.";
        statusMessage.dataset.state = "success";
      }
      if (successDialog && typeof successDialog.showModal === "function") {
        successDialog.showModal();
        closeSuccessDialog?.focus();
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

 
// Booking acknowledgement: this is an on-site reminder, not a legal signature.
const bookingAcknowledgment = document.getElementById("booking-ack");
const bookingAcknowledgmentHelp = document.getElementById("booking-ack-help");
document.querySelectorAll("[data-booking-link]").forEach((link) => {
  link.addEventListener("click", (event) => {
    if (!bookingAcknowledgment || !bookingAcknowledgment.checked) {
      event.preventDefault();
      if (bookingAcknowledgmentHelp) bookingAcknowledgmentHelp.textContent = "Please review the Service Terms and Privacy Notice, then check the box to continue.";
      if (bookingAcknowledgment) {
        bookingAcknowledgment.focus();
        bookingAcknowledgment.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }
  });
});
if (bookingAcknowledgment) bookingAcknowledgment.addEventListener("change", () => {
  if (bookingAcknowledgmentHelp) bookingAcknowledgmentHelp.textContent = bookingAcknowledgment.checked
    ? "Thank you. You can now continue to the booking page."
    : "Please check this box before opening a booking link.";
});
