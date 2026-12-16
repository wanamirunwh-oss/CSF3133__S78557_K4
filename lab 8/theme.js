document.addEventListener("DOMContentLoaded", function () {
  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  const navLinks = document.querySelectorAll(".navbar-nav .nav-link");
  const navbarCollapse = document.getElementById("mainNavbar");

  navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      if (navbarCollapse && navbarCollapse.classList.contains("show")) {
        const bsCollapse = bootstrap.Collapse.getOrCreateInstance(navbarCollapse);
        bsCollapse.hide();
      }
    });
  });

  const sections = document.querySelectorAll("main section[id]");
  window.addEventListener("scroll", function () {
    const scrollPos = window.scrollY + 120;
    sections.forEach(function (section) {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute("id");
      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach(function (link) {
          link.classList.remove("active");
          if (link.getAttribute("href") === "#" + id) {
            link.classList.add("active");
          }
        });
      }
    });
  });

  const roomButtons = document.querySelectorAll(".select-room-btn");
  const roomSelect = document.getElementById("roomType");
  roomButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const chosenRoom = btn.getAttribute("data-room");
      if (roomSelect && chosenRoom) {
        roomSelect.value = chosenRoom;
      }
      const contactSection = document.getElementById("contact");
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: "smooth" });
      }
    });
  });

  const bookingForm = document.getElementById("bookingForm");
  const successAlert = document.getElementById("formSuccessAlert");

  if (bookingForm) {
    bookingForm.addEventListener("submit", function (event) {
      event.preventDefault();
      event.stopPropagation();

      if (bookingForm.checkValidity()) {
        successAlert.classList.remove("d-none");
        bookingForm.reset();
        bookingForm.classList.remove("was-validated");
      } else {
        successAlert.classList.add("d-none");
        bookingForm.classList.add("was-validated");
      }
    });
  }
});