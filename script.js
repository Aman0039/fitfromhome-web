 // --- Get all the necessary elements from the DOM ---
      const loginBtn = document.getElementById("login-btn");
      const modalOverlay = document.getElementById("modal-overlay");
      const closeBtn = document.querySelector(".close-btn");

      const modalTitle = document.getElementById("modal-title");
      const loginForm = document.getElementById("login-form");
      const signupForm = document.getElementById("signup-form");

      const showSignupLink = document.getElementById("show-signup");
      const showLoginLink = document.getElementById("show-login");

      // --- Functions to open and close the modal ---
      function openModal() {
        modalOverlay.classList.add("active");
      }

      function closeModal() {
        modalOverlay.classList.remove("active");
      }

      // --- Event Listeners ---

      // Open the modal
      loginBtn.addEventListener("click", openModal);

      // Close the modal using the 'X' button
      closeBtn.addEventListener("click", closeModal);

      // Close the modal by clicking on the overlay background
      modalOverlay.addEventListener("click", (event) => {
        if (event.target === modalOverlay) {
          closeModal();
        }
      });

      // Close the modal by pressing the 'Escape' key
      document.addEventListener("keydown", (event) => {
        if (
          event.key === "Escape" &&
          modalOverlay.classList.contains("active")
        ) {
          closeModal();
        }
      });

      // --- Logic to switch between Login and Signup forms ---

      // Switch to Signup form
      showSignupLink.addEventListener("click", () => {
        loginForm.classList.add("hidden");
        signupForm.classList.remove("hidden");
        modalTitle.textContent = "Sign Up";
      });

      // Switch back to Login form
      showLoginLink.addEventListener("click", () => {
        signupForm.classList.add("hidden");
        loginForm.classList.remove("hidden");
        modalTitle.textContent = "Login";
      });