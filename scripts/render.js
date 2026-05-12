function renderHero(sectionData) {
  const hero = document.getElementById("hero");

  hero.innerHTML = "";

  const heroContent = document.createElement("div");
  heroContent.className = "hero-content";

  const heroText = document.createElement("div");
  heroText.className = "hero-text";

  const title = document.createElement("h1");
  title.textContent = sectionData.headerText;

  const subtitle = document.createElement("p");
  subtitle.textContent = sectionData.subHeaderText;

  const button = document.createElement("a");
  button.className = "hero-button";
  button.href = "#products";
  button.textContent = "Shop products";

  heroText.appendChild(title);
  heroText.appendChild(subtitle);
  heroText.appendChild(button);

  const imageWrapper = document.createElement("div");
  imageWrapper.className = "hero-image";

  const image = document.createElement("img");
  image.src = sectionData.bannerImage;
  image.alt = "Store banner";

  imageWrapper.appendChild(image);

  heroContent.appendChild(heroText);
  heroContent.appendChild(imageWrapper);

  hero.appendChild(heroContent);
}

function renderInfoCards(infoSections) {
  const infoContainer = document.getElementById("infoContainer");

  infoContainer.innerHTML = "";

  infoSections.forEach((item) => {
    const card = document.createElement("article");
    card.className = "info-card";

    const title = document.createElement("h3");
    title.textContent = item.title;

    const content = document.createElement("p");
    content.textContent = item.content;

    card.appendChild(title);
    card.appendChild(content);

    infoContainer.appendChild(card);
  });
}

function renderProductCards(products) {
  const productsContainer = document.getElementById("productsContainer");

  productsContainer.innerHTML = "";

  products.forEach((product) => {
    const card = document.createElement("article");
    card.className = "product-card";

    const imageBox = document.createElement("div");
    imageBox.className = "product-image";

    const image = document.createElement("img");
    image.src = product.imageUrl;
    image.alt = product.title;

    imageBox.appendChild(image);

    const body = document.createElement("div");
    body.className = "product-body";

    const title = document.createElement("h3");
    title.textContent = product.title;

    const price = document.createElement("p");
    price.className = "product-price";
    price.textContent = `$${product.price}`;

    const link = document.createElement("a");
    link.className = "details-link";
    link.href = `product.html?id=${product.id}`;
    link.textContent = "View details";

    body.appendChild(title);
    body.appendChild(price);
    body.appendChild(link);

    card.appendChild(imageBox);
    card.appendChild(body);

    productsContainer.appendChild(card);
  });
}

function renderProductDetail(product) {
  const detailContainer = document.getElementById("productDetailContainer");

  detailContainer.innerHTML = "";

  const layout = document.createElement("div");
  layout.className = "detail-layout";

  const imageBox = document.createElement("div");
  imageBox.className = "detail-image";

  const image = document.createElement("img");
  image.src = product.imageUrl;
  image.alt = product.title;

  imageBox.appendChild(image);

  const content = document.createElement("div");
  content.className = "detail-content";

  const title = document.createElement("h1");
  title.textContent = product.title;

  const price = document.createElement("p");
  price.className = "detail-price";
  price.textContent = `$${product.price}`;

  const description = document.createElement("p");
  description.className = "detail-description";
  description.textContent = product.description;

  const specsTitle = document.createElement("h2");
  specsTitle.textContent = "Product Specifications";

  const specsList = document.createElement("ul");
  specsList.className = "spec-list";

  product.specifications.forEach((specification) => {
    const item = document.createElement("li");
    item.textContent = specification;
    specsList.appendChild(item);
  });

  content.appendChild(title);
  content.appendChild(price);
  content.appendChild(description);
  content.appendChild(specsTitle);
  content.appendChild(specsList);

  layout.appendChild(imageBox);
  layout.appendChild(content);

  detailContainer.appendChild(layout);
}