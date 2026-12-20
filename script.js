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

// Build an email inquiry without storing form entries on this website.
const inquiryForm = document.querySelector("#inquiryForm");
if (inquiryForm) {
  inquiryForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!inquiryForm.reportValidity()) return;
    const data = new FormData(inquiryForm);
    const subject = "Here to Listen — " + (data.get("interest") || "General inquiry");
    const body = [
      "Here to Listen inquiry",
      "",
      "Name: " + data.get("name"),
      "Email: " + data.get("email"),
      "Interested in: " + data.get("interest"),
      "",
      "Message:",
      data.get("message") || "(No additional message)",
      "",
      "I understand this is a non-clinical service and this form is not for emergencies or crisis support."
    ].join("\n");
    const mailto = "mailto:dial.in.listen@gmail.com?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
    window.location.href = mailto;
  });
}
