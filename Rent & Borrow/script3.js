document.addEventListener("DOMContentLoaded", function() {
  const rentButtons = document.querySelectorAll(".item-card button");

  rentButtons.forEach(button => {
    button.addEventListener("click", function() {
      const card = this.parentElement;
      const itemName = card.querySelector("h3").textContent;
      const priceText = card.querySelector("p").textContent; // "Price per day: ₹800"
      const price = parseInt(priceText.replace(/\D/g, "")); // extract number

      const days = prompt(`How many days do you want to rent "${itemName}"?`);
      if (!days || isNaN(days) || days <= 0) {
        alert("Please enter a valid number of days.");
        return;
      }

      const total = price * parseInt(days);
      alert(`You rented "${itemName}" for ${days} days. Total cost: ₹${total}`);

      let rentedItems = JSON.parse(localStorage.getItem("rentedItems")) || [];
      rentedItems.push({ itemName, price, days: parseInt(days), total });
      localStorage.setItem("rentedItems", JSON.stringify(rentedItems));
    });
  });
});
