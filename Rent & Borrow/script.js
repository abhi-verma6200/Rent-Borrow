// Wait for the page to load
document.addEventListener("DOMContentLoaded", () => {
  const searchInput = document.getElementById("searchInput");
  const searchBtn = document.getElementById("searchBtn");
  const itemCards = document.querySelectorAll(".item-card");

  // Function to filter items
  function filterItems() {
    const query = searchInput.value.toLowerCase();
    itemCards.forEach(card => {
      const itemName = card.querySelector("h3").textContent.toLowerCase();
      if (itemName.includes(query)) {
        card.style.display = "block";
      } else {
        card.style.display = "none";
      }
    });
  }

  // Run filter on click or typing
  searchBtn.addEventListener("click", filterItems);
  searchInput.addEventListener("keyup", filterItems);
});
