const menuBtn = document.getElementById("menu-btn");
const navLinks = document.getElementById("nav-links");
const menuBtnIcon = menuBtn.querySelector("i");

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("open");

  const isOpen = navLinks.classList.contains("open");
  menuBtnIcon.setAttribute("class", isOpen ? "ri-close-line" : "ri-menu-line");
});

navLinks.addEventListener("click", () => {
  navLinks.classList.remove("open");
  menuBtnIcon.setAttribute("class", "ri-menu-line");
});

const scrollRevealOption = {
  distance: "50px",
  origin: "bottom",
  duration: 1000,
};

// header container
ScrollReveal().reveal(".header__container p", {
  ...scrollRevealOption,
});

ScrollReveal().reveal(".header__container h1", {
  ...scrollRevealOption,
  delay: 500,
});

// about container
ScrollReveal().reveal(".about__image img", {
  ...scrollRevealOption,
  origin: "left",
});

ScrollReveal().reveal(".about__content .section__subheader", {
  ...scrollRevealOption,
  delay: 500,
});

ScrollReveal().reveal(".about__content .section__header", {
  ...scrollRevealOption,
  delay: 1000,
});

ScrollReveal().reveal(".about__content .section__description", {
  ...scrollRevealOption,
  delay: 1500,
});

ScrollReveal().reveal(".about__btn", {
  ...scrollRevealOption,
  delay: 2000,
});

// room container
ScrollReveal().reveal(".room__card", {
  ...scrollRevealOption,
  interval: 500,
});

// service container
ScrollReveal().reveal(".service__list li", {
  ...scrollRevealOption,
  interval: 500,
  origin: "right",
});


// Booking form: all buttons labelled "Book Now" open the same modal.
const bookingModal = document.getElementById("booking-modal");
const bookingForm = document.getElementById("booking-form");
const bookingRoom = document.getElementById("booking-room");
const bookingCheckin = document.getElementById("booking-checkin");
const bookingCheckout = document.getElementById("booking-checkout");
const bookingSuccess = document.getElementById("booking-success");

const today = new Date();
const todayString = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
bookingCheckin.min = todayString;
bookingCheckout.min = todayString;

function openBookingModal(button) {
  const roomCard = button.closest(".room__card");
  const roomName = roomCard?.querySelector(".room__card__details h4")?.textContent.trim();
  if (roomName) bookingRoom.value = roomName;
  bookingModal.classList.add("is-open");
  bookingModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("booking-modal-open");
  bookingSuccess.textContent = "";
  document.getElementById("booking-name").focus();
}

function closeBookingModal() {
  bookingModal.classList.remove("is-open");
  bookingModal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("booking-modal-open");
}

document.querySelectorAll("button").forEach((button) => {
  if (button.textContent.trim().toLowerCase() === "book now") {
    button.addEventListener("click", () => openBookingModal(button));
  }
});

bookingModal.querySelectorAll("[data-close-booking]").forEach((element) => {
  element.addEventListener("click", closeBookingModal);
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && bookingModal.classList.contains("is-open")) closeBookingModal();
});

bookingCheckin.addEventListener("change", () => {
  bookingCheckout.min = bookingCheckin.value || todayString;
  if (bookingCheckout.value && bookingCheckout.value <= bookingCheckin.value) {
    bookingCheckout.value = "";
  }
});

bookingForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!bookingForm.reportValidity()) return;
  if (bookingCheckout.value <= bookingCheckin.value) {
    bookingCheckout.setCustomValidity("Check-out must be after check-in.");
    bookingCheckout.reportValidity();
    bookingCheckout.setCustomValidity("");
    return;
  }
  const guestName = bookingForm.elements.name.value.trim();
  bookingSuccess.textContent = `Thank you, ${guestName}! Your booking request has been received. Our team will contact you soon.`;
  bookingForm.reset();
  bookingCheckin.min = todayString;
  bookingCheckout.min = todayString;
});

// Check availability form validation and confirmation.
const checkoutForm = document.getElementById("checkout-form");
if (checkoutForm) {
  const checkin = document.getElementById("check-in");
  const checkout = document.getElementById("check-out");
  const checkoutSuccess = document.getElementById("checkout-success");
  const now = new Date();
  const minDate = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  checkin.min = minDate;
  checkout.min = minDate;
  checkin.addEventListener("change", () => {
    checkout.min = checkin.value || minDate;
    if (checkout.value && checkout.value <= checkin.value) checkout.value = "";
  });
  checkoutForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (checkout.value <= checkin.value) {
      checkout.setCustomValidity("Check-out must be after check-in.");
      checkout.reportValidity();
      checkout.setCustomValidity("");
      return;
    }
    checkoutSuccess.textContent = "Thanks! Your availability request has been recorded. Please use Book Now to complete your booking details.";
    checkoutForm.reset();
    checkin.min = minDate;
    checkout.min = minDate;
  });
}

// Contact form front-end confirmation (connect a backend/email service to deliver messages).
const contactForm = document.getElementById("contact-form");
if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!contactForm.reportValidity()) return;
    const sender = contactForm.elements.name.value.trim();
    document.getElementById("contact-success").textContent = `Thank you, ${sender}! Your message has been received.`;
    contactForm.reset();
  });
}
