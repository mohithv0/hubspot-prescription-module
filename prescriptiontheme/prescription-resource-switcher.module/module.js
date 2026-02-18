document.addEventListener("DOMContentLoaded", function () {

    const module = document.querySelector("[data-module]");
    const filters = module.querySelector("[data-filters]");
    const cards = module.querySelectorAll(".prs-card");
    const emptyState = module.querySelector(".prs-empty");
  
    // Get unique categories
    let categories = [];
    cards.forEach(card => {
      const cat = card.dataset.category;
      if (!categories.includes(cat)) {
        categories.push(cat);
      }
    });
  
    // Add "all" option
    categories.unshift("all");
  
    // Create filter buttons
    categories.forEach(cat => {
  
      const button = document.createElement("button");
      button.innerText = cat;
      filters.appendChild(button);
  
      button.addEventListener("click", function () {
  
        let visibleCount = 0;
  
        cards.forEach(card => {
  
          if (cat === "all" || card.dataset.category === cat) {
            card.style.display = "block";
            visibleCount++;
          } else {
            card.style.display = "none";
          }
  
        });
  
        // Show empty state
        emptyState.hidden = visibleCount !== 0;
  
        // Push analytics event
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({
          event: "change_display_mapping",
          mapping: cat
        });
  
      });
  
    });
  
    // Fire view event
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: "view_module"
    });
  
  });