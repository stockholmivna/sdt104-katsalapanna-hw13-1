async function loadHomePageData() {
  try {
    const [products, sections] = await Promise.all([
      fetchJson("data/products.json"),
      fetchJson("data/sections.json")
    ]);

    renderHero(sections);
    renderInfoCards(sections.infoSections);
    renderProductCards(products);
  } catch (error) {
    showError("Sorry, the homepage data could not be loaded. Please check the JSON files and try again.");
    console.error("Homepage loading error:", error);
  }
}

document.addEventListener("DOMContentLoaded", loadHomePageData);