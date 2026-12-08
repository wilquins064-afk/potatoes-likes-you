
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
updateCart();                                                display: flex;
                                                            justify-content: space-between;
                                                              align-items: center;
                                                                border-top: 1px solid #E8D8C2;
                                                                  margin-top: 25px;
                                                                    padding-top: 20px;
                                                                      font-size: 20px;
                                                                        font-weight: bold;
                                                                        }

                                                                        .checkout-total strong {
                                                                          color: #A9602C;
                                                                          }

                                                                          .place-order {
                                                                            width: 100%;
                                                                              margin-top: 22px;
                                                                                padding: 16px;
                                                                                  font-size: 16px;
                                                                                    border-radius: 12px;
                                                                                    }

                                                                                    #order-confirmation {
                                                                                      max-width: 600px;
                                                                                        margin: 25px auto 0;
                                                                                          background: white;
                                                                                            border: 2px solid #D9A35E;
                                                                                              padding: 25px;
                                                                                                border-radius: 15px;
                                                                                                  line-height: 1.8;
                                                                                                    overflow-wrap: anywhere;
                                                                                                    }

                                                                                                    #order-confirmation h3 {
                                                                                                      color: #A9602C;
                                                                                                        margin-bottom: 12px;
                                                                                                        }

                                                                                                        @media (max-width: 600px) {
                                                                                                          .checkout {
                                                                                                              padding: 45px 5%;
                                                                                                                }

                                                                                                                  #order-form {
                                                                                                                      padding: 20px;
                                                                                                                        }
                                                                                                                        }


                                                                 /* IMPROVED MOBILE RESPONSIVENESS */

                                                                 @media screen and (max-width: 800px) {

                                                                   header {
                                                                       flex-direction: column;
                                                                           gap: 15px;
                                                                               padding: 15px;
                                                                                 }

                                                                                   nav {
                                                                                       justify-content: center;
                                                                                           flex-wrap: wrap;
                                                                                             }

                                                                                               .hero {
                                                                                                   flex-direction: column;
                                                                                                       text-align: center;
                                                                                                           padding: 45px 20px;
                                                                                                             }

                                                                                                           #order-confirmation {
                                                                                                              white-space: pre-line;
                                                                                                                line-height: 1.9;
                                                                                                                  text-align: left;
                                                                                                                  }
                                                                                                           }    .hero-content {
                                                                                                                   max-width: 100%;
                                                                                                                     }

                                                                                                                       .hero h1 {
                                                                                                                           font-size: 36px;
                                                                                                                             }

                                                                                                                               .products {
                                                                                                                                   grid-template-columns: 1fr;
                                                                                                                                       max-width: 420px;
                                                                                                                                           margin: 30px auto;
                                                                                                                                             }

                                                                                                                                               .product-card {
                                                                                                                                                   width: 100%;
                                                                                                                                                     }

                                                                                                                                                       .product-image {
                                                                                                                                                           height: 230px;
                                                                                                                                                             }

                                                                                                                                                               .about,
                                                                                                                                                                 .contact {
                                                                                                                                                                     padding: 45px 20px;
                                                                                                                                                                       }

                                                                                                                                                                         .cart {
                                                                                                                                                                             padding: 40px 20px;
                                                                                                                                                                               }

                                                                                                                                                                               }
                                                                                                                                                                                                                                      
