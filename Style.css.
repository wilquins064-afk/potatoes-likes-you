
let cart = [];
let total = 0;

function addToCart(name, price) {
  cart.push({
    name: name,
    price: price
  });

  total += price;

  updateCart();

  document.getElementById("order-confirmation").hidden = true;
}

function updateCart() {
  const count = document.getElementById("cart-count");
  const items = document.getElementById("cart-items");
  const totalDisplay = document.getElementById("total");
  const checkoutTotal = document.getElementById("checkout-total");

  count.textContent = cart.length;
  totalDisplay.textContent = total;
  checkoutTotal.textContent = total;

  items.innerHTML = "";

  if (cart.length === 0) {
    items.innerHTML =
      "<li>Your order is currently empty.</li>";
    return;
  }

  cart.forEach(function(item) {
    const li = document.createElement("li");

    li.textContent =
      item.name + " - ₱" + item.price;

    items.appendChild(li);
  });
}

function clearCart() {
  cart = [];
  total = 0;

  updateCart();

  document.getElementById("order-confirmation").hidden = true;
}

document.getElementById("order-form").addEventListener("submit", function(event) {
  event.preventDefault();

  if (cart.length === 0) {
    alert("Please add at least one product to your order!");
    return;
  }

  const name = document.getElementById("customer-name").value.trim();
  const phone = document.getElementById("customer-phone").value.trim();
  const orderType = document.getElementById("order-type").value;
  const address = document.getElementById("customer-address").value.trim();
  const notes = document.getElementById("order-notes").value.trim();

  if (orderType === "Delivery" && address === "") {
    alert("Please enter your delivery address.");
    return;
  }

  const orderDetails = cart.map(function(item) {
    return item.name + " - ₱" + item.price;
  }).join("\n");

  const confirmation = document.getElementById("order-confirmation");

  confirmation.textContent =
    "ORDER DETAILS\n\n" +
    "Thank you, " + name + "!\n\n" +
    "Contact: " + phone + "\n" +
    "Order Type: " + orderType + "\n\n" +
    "Products:\n" + orderDetails + "\n\n" +
    "Total: ₱" + total + "\n\n" +
    "Address: " + (address || "Not applicable") + "\n" +
    "Additional Requests: " + (notes || "None") + "\n\n" +
    "Your order details have been prepared. Please contact the business to confirm your order.";

  confirmation.hidden = false;
  confirmation.scrollIntoView({
    behavior: "smooth",
    block: "center"
  });
});

// Display initial cart information
updateCart();
