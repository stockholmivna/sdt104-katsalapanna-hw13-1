async function loadProductDetailPage() {
  try {
    const urlParameters = new URLSearchParams(window.location.search);
    const productId = Number(urlParameters.get("id"));

    if (!productId) {
      throw new Error("No product id was provided in the URL.");
    }

    const productDetails = await fetchJson("data/productDetails.json");

    const selectedProduct = productDetails.find((product) => {
      return product.id === productId;
    });

    if (!selectedProduct) {
      throw new Error(`Product with id ${productId} was not found.`);
    }

    renderProductDetail(selectedProduct);
  } catch (error) {
    const detailContainer = document.getElementById("productDetailContainer");
    detailContainer.innerHTML = "";

    showError("Product details could not be loaded. Please return to the homepage and choose a valid product.");
    console.error("Product detail loading error:", error);
  }
}

document.addEventListener("DOMContentLoaded", loadProductDetailPage);