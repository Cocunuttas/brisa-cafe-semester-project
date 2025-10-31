let cart = [];

function addToCart(dishName, dishPrice) {
  // Convert price to number if needed
  const price = parseFloat(dishPrice);
  cart.push({ name: dishName, price: price });
  
  updateCartCount();
  updateCartDisplay();
  showPopup(`${dishName} added to cart!`);
}

function updateCartCount() {
  document.getElementById('cart-count').textContent = cart.length;
}

function updateCartDisplay() {
  const cartList = document.getElementById('cart-items');
  const totalDisplay = document.getElementById('cart-total');
  
  cartList.innerHTML = ''; // clear old list

  let total = 0;
  cart.forEach((item) => {
    const li = document.createElement('li');
    li.className = 'list-group-item d-flex justify-content-between align-items-center';
    li.textContent = item.name;

    const priceSpan = document.createElement('span');
    priceSpan.textContent = `₹${item.price}`;
    li.appendChild(priceSpan);

    cartList.appendChild(li);
    total += item.price;
  });

  totalDisplay.textContent = total.toFixed(2);
}

function showPopup(message) {
  let popup = document.getElementById('popup');
  if (!popup) {
    popup = document.createElement('div');
    popup.id = 'popup';
    popup.style.position = 'fixed';
    popup.style.top = '50%';
    popup.style.left = '50%';
    popup.style.transform = 'translate(-50%, -50%)';
    popup.style.background = '#222';
    popup.style.color = '#fff';
    popup.style.padding = '15px 30px';
    popup.style.borderRadius = '10px';
    popup.style.fontSize = '18px';
    popup.style.fontWeight = '500';
    popup.style.zIndex = '1000';
    popup.style.opacity = '0';
    popup.style.transition = 'opacity 0.3s ease';
    document.body.appendChild(popup);
  }

  popup.textContent = message;
  popup.style.opacity = '1';

  setTimeout(() => {
    popup.style.opacity = '0';
  }, 1500);
}
