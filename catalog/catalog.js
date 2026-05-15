const authorFilter = document.getElementById("authorFilter");
const clearFilters = document.getElementById("clearFilters");
const emptyState = document.getElementById("emptyState");
const cards = Array.from(document.querySelectorAll(".book-card"));

function applyFilters() {
  const query = authorFilter.value.trim().toLowerCase();

  let visibleCount = 0;

  cards.forEach((card) => {
    const authorValue = (card.dataset.author || "").toLowerCase();
    const isVisible = query === "" || authorValue.includes(query);
    card.style.display = isVisible ? "block" : "none";

    if (isVisible) {
      visibleCount += 1;
    }
  });

  emptyState.hidden = visibleCount > 0;
}

function resetFilters() {
  authorFilter.value = "";
  applyFilters();
}

authorFilter.addEventListener("input", applyFilters);
clearFilters.addEventListener("click", resetFilters);

applyFilters();
