const deliveryCost = 4.99;

const menuData = [
  {
    id: "burger",
    title: "Burger & Sandwiches",
    icon: "./assets/burger_icon.png",
    meals: [
      {
        id: "veggieBurger",
        name: "Veggie mushroom black burger",
        description: "Mixed green salad, Tomatoes, Edamame, Mushrooms",
        price: 16.9,
        image: "./assets/black_burger.png"
      },
      {
        id: "meatBurger",
        name: "All meat burger",
        description: "Beef, Bacon, Dill pickles, Smoked cheese, Ketchup, BBQ sauce",
        price: 15.9,
        image: "./assets/meat_burger.png"
      },
      {
        id: "redBurger",
        name: "Beef red burger",
        description: "Beef, Cheese, Tomatoes, Lettuce, Onion",
        price: 14.9,
        image: "./assets/red_burger.png"
      },
      {
        id: "chickenBurger",
        name: "Big chicken burger",
        description: "Chicken, Cheese, Tomatoes, Lettuce, Onion, Bell pepper",
        price: 15.9,
        image: "./assets/chicken_burger.png"
      }
    ]
  },
  {
    id: "pizza",
    title: "Pizza (30cm)",
    icon: "./assets/pizza_icon.png",
    meals: [
      {
        id: "pizzaMargherita",
        name: "Pizza Margherita",
        description: "Tomato Sauce, Mozzarella",
        price: 11.9,
        image: "./assets/pizza_margherita.png"
      },
      {
        id: "pizzaChorizo",
        name: "Pizza Chorizo",
        description: "Tomato slices, Mozzarella, Chorizo",
        price: 13.9,
        image: "./assets/pizza_chorizo.png"
      },
      {
        id: "pizzaFunghi",
        name: "Funghi",
        description: "Red onion, Olives, Button Mushrooms, Mozzarella",
        price: 12.9,
        image: "./assets/pizza_fungi.png"
      },
      {
        id: "pizzaFormaggio",
        name: "Quattro Formaggi with Chicken",
        description: "Chicken, Mozzarella, Gorgonzola, Fontina, Parmigiano Reggiano",
        price: 15.9,
        image: "./assets/pizza_formaggio.png"
      }
    ]
  },
  {
    id: "salad",
    title: "Salad",
    icon: "./assets/salad_icon.png",
    meals: [
      {
        id: "warmSalad",
        name: "Warm beef arugula salad",
        description: "Beef, Arugula, Field salad, Greek feta, Cherry tomatoes, Sun-dried Tomatoes, Balsamic-vinegar dressing",
        price: 16.9,
        image: "./assets/arrgula_salad.png"
      },
      {
        id: "miniSalad",
        name: "Mini green Salad",
        description: "Green salad, Cucumber, Carrots, Parsley, Radishes",
        price: 7.9,
        image: "./assets/green_salad.png"
      },
      {
        id: "seaSalad",
        name: "Green Salad with sea food",
        description: "Mixed greens, Cherry tomatoes, Red onion, Mussels, Squid rings, Shrimp, Dijon mustard-lemon dressing with dill",
        price: 16.9,
        image: "./assets/green_sea_salad.png"
      },
      {
        id: "veganSalad",
        name: "Vegan green salad with tofu",
        description: "Green salad, Cherry tomatoes, Cucumber, Baby spinach, Edamame, Radishes, Bittercress, Tofu, Peanuts",
        price: 14.9,
        image: "./assets/green_vegi_salad.png"
      }
    ]
  }
];

const basket = [];

const menuSections = document.getElementById("menuSections");
const basketItems = document.getElementById("basketItems");
const mobileBasketItems = document.getElementById("mobileBasketItems");
const subtotalPrice = document.getElementById("subtotalPrice");
const deliveryPrice = document.getElementById("deliveryPrice");
const totalPrice = document.getElementById("totalPrice");
const mobileSubtotalPrice = document.getElementById("mobileSubtotalPrice");
const mobileDeliveryPrice = document.getElementById("mobileDeliveryPrice");
const mobileTotalPrice = document.getElementById("mobileTotalPrice");
const mobileBasketCount = document.getElementById("mobileBasketCount");
const orderBtn = document.getElementById("orderBtn");
const mobileOrderBtn = document.getElementById("mobileOrderBtn");
const orderMessage = document.getElementById("orderMessage");
const mobileOrderMessage = document.getElementById("mobileOrderMessage");
const mobileBasketBtn = document.getElementById("mobileBasketBtn");
const basketOverlay = document.getElementById("basketOverlay");
const closeBasketBtn = document.getElementById("closeBasketBtn");

function init() {
  renderMenuSections();
  renderBasket();
  bindEvents();
}

function bindEvents() {
  orderBtn.addEventListener("click", placeOrder);
  mobileOrderBtn.addEventListener("click", placeOrder);
  mobileBasketBtn.addEventListener("click", openMobileBasket);
  closeBasketBtn.addEventListener("click", closeMobileBasket);
  basketOverlay.addEventListener("click", handleOverlayClick);
}

function handleOverlayClick(event) {
  if (event.target === basketOverlay) {
    closeMobileBasket();
  }
}

function openMobileBasket() {
  basketOverlay.classList.remove("hidden");
}

function closeMobileBasket() {
  basketOverlay.classList.add("hidden");
}

function renderMenuSections() {
  menuSections.innerHTML = menuData.map(createMenuSection).join("");
}

function createMenuSection(category) {
  return `
    <section id="${category.id}" class="menu-section">
      <div class="section-head">
        <img src="${category.icon}" alt="${category.title}">
        <h2>${category.title}</h2>
      </div>

      <div class="menu-list">
        ${category.meals.map(createMealCard).join("")}
      </div>
    </section>
  `;
}

function createMealCard(meal) {
  return `
    <article class="meal-card">
      <img class="meal-image" src="${meal.image}" alt="${meal.name}">

      <div class="meal-info">
        <h3 class="meal-title">${meal.name}</h3>
        <p class="meal-description">${meal.description}</p>
      </div>

      <div class="meal-side">
        <span class="meal-price">${formatPrice(meal.price)}</span>
        <button class="add-btn" onclick="addToBasket('${meal.id}')">
          Add to basket
        </button>
      </div>
    </article>
  `;
}

function addToBasket(mealId) {
  const meal = findMealById(mealId);
  const basketItem = basket.find(item => item.id === mealId);

  if (basketItem) {
    basketItem.amount += 1;
  } else {
    basket.push({
      id: meal.id,
      name: meal.name,
      price: meal.price,
      amount: 1
    });
  }

  renderBasket();
}

function findMealById(mealId) {
  return menuData
    .flatMap(category => category.meals)
    .find(meal => meal.id === mealId);
}

function increaseAmount(mealId) {
  const basketItem = basket.find(item => item.id === mealId);

  if (!basketItem) {
    return;
  }

  basketItem.amount += 1;
  renderBasket();
}

function decreaseAmount(mealId) {
  const basketItem = basket.find(item => item.id === mealId);

  if (!basketItem) {
    return;
  }

  basketItem.amount -= 1;

  if (basketItem.amount <= 0) {
    removeFromBasket(mealId);
    return;
  }

  renderBasket();
}

function removeFromBasket(mealId) {
  const basketIndex = basket.findIndex(item => item.id === mealId);

  if (basketIndex === -1) {
    return;
  }

  basket.splice(basketIndex, 1);
  renderBasket();
}

function renderBasket() {
  const basketHtml = basket.length
    ? basket.map(createBasketItem).join("")
    : createEmptyBasketHtml();

  basketItems.innerHTML = basketHtml;
  mobileBasketItems.innerHTML = basketHtml;

  updateBasketTotals();
  updateMobileBasketCount();
}

function createBasketItem(item) {
  return `
    <div class="basket-item">
      <div class="basket-item-top">
        <span class="basket-item-name">${item.amount} x ${item.name}</span>
        <span class="basket-item-price">${formatPrice(item.price * item.amount)}</span>
      </div>

      <div class="basket-item-bottom">
        <div class="amount-controls">
          <button class="control-btn" onclick="decreaseAmount('${item.id}')">-</button>
          <span>${item.amount}</span>
          <button class="control-btn" onclick="increaseAmount('${item.id}')">+</button>
        </div>

        <button class="delete-btn" onclick="removeFromBasket('${item.id}')">
          Löschen
        </button>
      </div>
    </div>
  `;
}

function createEmptyBasketHtml() {
  return `
    <p class="empty-basket">
      Dein Warenkorb ist leer. Bitte wähle ein Gericht aus.
    </p>
  `;
}

function updateBasketTotals() {
  const subtotal = basket.reduce(calculateSubtotal, 0);
  const total = subtotal + deliveryCost;

  subtotalPrice.textContent = formatPrice(subtotal);
  deliveryPrice.textContent = formatPrice(deliveryCost);
  totalPrice.textContent = formatPrice(total);

  mobileSubtotalPrice.textContent = formatPrice(subtotal);
  mobileDeliveryPrice.textContent = formatPrice(deliveryCost);
  mobileTotalPrice.textContent = formatPrice(total);
}

function calculateSubtotal(sum, item) {
  return sum + item.price * item.amount;
}

function updateMobileBasketCount() {
  const itemCount = basket.reduce(sumBasketAmounts, 0);
  mobileBasketCount.textContent = itemCount;
}

function sumBasketAmounts(sum, item) {
  return sum + item.amount;
}

function placeOrder() {
  if (!basket.length) {
    return;
  }

  basket.length = 0;
  renderBasket();
  showOrderSuccessMessage();
  closeMobileBasket();
}

function showOrderSuccessMessage() {
  orderMessage.classList.remove("hidden");
  mobileOrderMessage.classList.remove("hidden");

  setTimeout(hideOrderSuccessMessage, 2500);
}

function hideOrderSuccessMessage() {
  orderMessage.classList.add("hidden");
  mobileOrderMessage.classList.add("hidden");
}

function formatPrice(price) {
  return `${price.toFixed(2).replace(".", ",")} €`;
}

init();