document.addEventListener("DOMContentLoaded", () => {
  const radioGroups = document.querySelectorAll('input[type="radio"][name]');

  radioGroups.forEach((input) => {
    input.addEventListener("change", () => {
      const groupName = input.name;
      const groupOptions = document.querySelectorAll(`input[type="radio"][name="${groupName}"]`);

      groupOptions.forEach((radio) => {
        const card = radio.closest(".option-block, .payment-card");
        if (card) {
          card.classList.toggle("selected", radio.checked);
        }
      });
    });
  });

  const qtyButtons = document.querySelectorAll(".qty-box button");
  qtyButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const qtyLabel = button.parentElement.querySelector("span");
      let currentQty = parseInt(qtyLabel.textContent, 10);

      if (button.textContent.trim() === "+") {
        currentQty += 1;
      } else if (currentQty > 1) {
        currentQty -= 1;
      }

      qtyLabel.textContent = currentQty;
    });
  });

  const applyPromo = document.querySelector(".promo-row button");
  applyPromo?.addEventListener("click", () => {
    const promoInput = document.querySelector(".promo-row input");
    const discountLine = document.querySelector(".summary-line.discount strong");
    const totalAmount = document.querySelector(".summary-total strong");

    if (promoInput && discountLine && totalAmount) {
      const promoValue = promoInput.value.trim().toUpperCase();

      if (promoValue === "SAVE10") {
        discountLine.textContent = "-$72.80";
        totalAmount.textContent = "$710.79";
        promoInput.style.borderColor = "#099661";
      } else {
        discountLine.textContent = "-$0.00";
        totalAmount.textContent = "$783.59";
        promoInput.style.borderColor = "#ef4444";
      }
    }
  });
});
