// Reference to the booking modal element (expected to have id="bookingModal")
const modal = document.getElementById("bookingModal");

// Button that opens the booking modal (expected to have id="bookNowBtn")
const btn = document.getElementById("bookNowBtn");

// Close button inside the modal (expected to have a class of "close-btn")
const closeBtn = document.querySelector(".close-btn");

// Open modal when clicked
if (btn) {
  btn.onclick = function () {
    modal.style.display = "block";
  };
}

// Close the modal
if (closeBtn) {
  closeBtn.onclick = function () {
    modal.style.display = "none";
  };
}

// Close the modal when clicking out side
window.onclick = function (event) {
  if (event.target == modal) {
    modal.style.display = "none";
  }
};

//Hamburger
// Hamburger menu toggle
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");

hamburger.addEventListener("click", function () {
  navLinks.classList.toggle("active");
});
console.log("Script loaded!");

// ---------- Phone normalization for +27 ----------
function normalizeSAPhone(raw) {
  if (!raw) return "";

  // Keep digits and a possible leading +
  let c = String(raw)
    .trim()
    .replace(/[^\d+]/g, "");
  // Remove any + that isn't the first character
  c = c.replace(/(?!^)\+/g, "");

  if (c.startsWith("+27")) return "+27" + c.slice(3).replace(/\D/g, "");
  if (c.startsWith("0027")) return "+27" + c.slice(4);
  if (c.startsWith("27") && c.length >= 11) return "+" + c;
  if (c.startsWith("0")) return "+27" + c.slice(1);
  if (/^\d{9}$/.test(c)) return "+27" + c; // zero already lost
  if (/^\d{10}$/.test(c)) return "+27" + c.slice(1);
  return c;
}

//Saving form — Combined version
const bookingForm = document.getElementById("bookingForm");
if (bookingForm) {
  bookingForm.onsubmit = function (e) {
    e.preventDefault();

    const rawPhone = document.getElementById("phone").value;
    const phone = normalizeSAPhone(rawPhone);

    // Validate SA number: +27 followed by 9 digits
    if (!/^\+27\d{9}$/.test(phone)) {
      alert(
        "Please enter a valid South African phone number, e.g. 0821234567 or +27821234567.",
      );
      document.getElementById("phone").focus();
      return;
    }

    const formData = {
      name: document.getElementById("name").value,
      phone: phone, // <-- normalized +27 number
      date: document.getElementById("date").value,
      guests: document.getElementById("guests").value,
      message: document.getElementById("message").value,
    };

    // Send data to Google Sheets
    fetch(
      "https://script.google.com/macros/s/AKfycbxzmmtEjMobeR_WgEf7JqtmfiRRrmBu_08lHLGtuONRKeJvBG1_NNPZ9JsFO6ToHK0jNg/exec",
      {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      },
    );

    alert(
      "Booking submitted! Please be patient we'll contact you shortly to confirm.",
    );
    document.getElementById("bookingForm").reset();
    document.getElementById("bookingModal").style.display = "none";
  };
}

// Scroll fade-in animation
const fadeElements = document.querySelectorAll(".fade-in");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  {
    threshold: 0.1,
  },
);

fadeElements.forEach((el) => observer.observe(el));

// Hide loading screen when page is fully loaded
window.addEventListener("load", function () {
  const loadingScreen = document.getElementById("loading-screen");
  if (loadingScreen) {
    loadingScreen.classList.add("hidden");
  }
});

let deferredPrompt;

window.addEventListener("beforeinstallprompt", (e) => {
  //Prevent chrom from showing its banner
  e.preventDefault();
  deferredPrompt = e;

  //trigger native install
  deferredPrompt.prompt();

  deferredPrompt.userChoice.then((choiceResult) => {
    if (choiceResult.outcome === "accepted") {
      console.log("User accepted the Slageng app install");
    }

    deferredPrompt = null;
  });
});
// Back to Top button
const backToTopBtn = document.getElementById("backToTop");

if (backToTopBtn) {
  window.addEventListener("scroll", function () {
    if (window.scrollY > 300) {
      backToTopBtn.classList.add("show");
    } else {
      backToTopBtn.classList.remove("show");
    }
  });

  backToTopBtn.addEventListener("click", function () {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });
}
