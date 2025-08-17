 // ===== Global Scope Variable =====
    let globalMessage = "Welcome to the Function Demo!";

    // ===== Function with Parameter and DOM Change =====
    function changeMessage(newMessage) {
      let messageElement = document.getElementById("message"); // local scope
      messageElement.textContent = newMessage;

      // update global variable
      globalMessage = newMessage;
      console.log("Global message updated to:", globalMessage);
    }

    // ===== Function that Calculates and Returns a Value =====
    function calculateArea(radius) {
      let area = Math.PI * radius * radius; // local scope
      return area;
    }

    function calculateAndDisplayArea(radius) {
      let areaValue = calculateArea(radius);
      document.getElementById("area-result").textContent =
        `The area of the circle is: ${areaValue.toFixed(2)}`;
    }

    // ===== Function that Controls Animation =====
    function togglePulse() {
      let pulseBox = document.getElementById("pulse-box");
      if (pulseBox.classList.contains("pulse")) {
        pulseBox.classList.remove("pulse"); // stop animation
      } else {
        pulseBox.classList.add("pulse"); // start animation
      }
    }