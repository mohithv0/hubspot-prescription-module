document.addEventListener("DOMContentLoaded", function () {

  const buttons = document.querySelectorAll(".filter-btn");
  const cards = document.querySelectorAll(".prescription-card");
  const emptyState = document.querySelector(".empty-state");

  function filterCards(category) {
    let visibleCount = 0;

    cards.forEach(card => {
      const match = category === "all" || card.dataset.category === category;

      card.style.display = match ? "" : "none";
      if (match) visibleCount++;
    });

    emptyState.hidden = visibleCount !== 0;

    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: "change_display_mapping",
      mapping: category
    });
  }

  buttons.forEach(btn => {
    btn.addEventListener("click", function () {
      buttons.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");

      filterCards(btn.dataset.filter);
    });
  });

  // initial analytics event
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: "view_module"
  });

});
