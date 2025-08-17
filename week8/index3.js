 // 1. Animate Box
    function triggerBoxAnimation() {
      let box = document.getElementById("anim-box");
      box.classList.remove("animate"); // reset animation
      void box.offsetWidth; // force reflow
      box.classList.add("animate");
    }

    // 2. Card Flip
    function flipCard(card) {
      card.classList.toggle("flipped");
    }

    // 3. Loading Animation
    function toggleLoading() {
      let spinner = document.getElementById("loading-spinner");
      spinner.classList.toggle("hidden");
    }

    // 4. Popup Modal
    function showModal() {
      let modal = document.getElementById("modal");
      modal.classList.remove("hidden");
      modal.classList.add("slide-in");
    }

    function hideModal() {
      let modal = document.getElementById("modal");
      modal.classList.remove("slide-in");
      modal.classList.add("fade-out");

      // Wait for fade-out animation before hiding
      modal.addEventListener("animationend", function handler() {
        modal.classList.add("hidden");
        modal.classList.remove("fade-out");
        modal.removeEventListener("animationend", handler);
      });
    }