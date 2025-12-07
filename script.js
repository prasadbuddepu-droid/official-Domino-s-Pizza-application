// Data for the Pizza Menu
const menuItems = [
    { id: 1, name: "Margherita Supreme", description: "Classic tomato, fresh mozzarella, and basil.", price: 12.99 },
    { id: 2, name: "Pepperoni Power", description: "Double pepperoni and extra cheese on a thin crust.", price: 14.50 },
    { id: 3, name: "Veggie Delight", description: "Onions, bell peppers, olives, and mushrooms.", price: 13.99 },
    { id: 4, name: "Meat Lovers Feast", description: "Sausage, bacon, beef, and ham.", price: 16.99 }
];

// Global state for the shopping cart
let cart = [];

// DOM Elements
const pizzaMenu = document.getElementById('pizzaMenu');
const cartList = document.getElementById('cartList');
const cartTotalSpan = document.getElementById('cartTotal');
const checkoutButton = document.getElementById('checkoutButton');


/**
 * Renders the initial menu cards onto the page.
 */
function renderMenu() {
    pizzaMenu.innerHTML = menuItems.map(item => `
        <div class="product-card">
            <h3>${item.name}</h3>
            <p>${item.description}</p>
            <div class="price">$${item.price.toFixed(2)}</div>
            <button class="add-button" data-id="${item.id}" data-name="${item.name}" data-price="${item.price.toFixed(2)}">
                Add to Cart
            </button>
        </div>
    `).join('');

    // Attach event listeners to all 'Add to Cart' buttons
    document.querySelectorAll('.add-button').forEach(button => {
        button.addEventListener('click', handleAddToCart);
    });
}


/**
 * Handles adding an item to the global cart array.
 * @param {Event} event 
 */
function handleAddToCart(event) {
    const { id, name, price } = event.target.dataset;
    
    // Add item to the cart array
    cart.push({
        id: parseInt(id),
        name: name,
        price: parseFloat(price)
    });

    updateCartDisplay();
}


/**
 * Handles removing an item from the cart based on its array index.
 * @param {number} index 
 */
function handleRemoveFromCart(index) {
    // Use splice (or filter/map/reduce) here, as cart is a standard Array, 
    // unlike the strict Linked List implementation from the previous project.
    cart.splice(index, 1); 
    updateCartDisplay();
}


/**
 * Updates the Cart List display, total, and checkout button state.
 */
function updateCartDisplay() {
    cartList.innerHTML = '';
    let total = 0;

    if (cart.length === 0) {
        cartList.innerHTML = '<li class="empty-cart-message">Your cart is empty.</li>';
        checkoutButton.disabled = true;
    } else {
        cart.forEach((item, index) => {
            const li = document.createElement('li');
            li.className = 'cart-item';
            li.innerHTML = `
                <span class="cart-item-details">${item.name} ($${item.price.toFixed(2)})</span>
                <button class="remove-button" data-index="${index}">Remove</button>
            `;
            cartList.appendChild(li);
            total += item.price;
        });

        // Attach listeners to the dynamically created remove buttons
        document.querySelectorAll('.remove-button').forEach(button => {
            button.addEventListener('click', (e) => {
                const index = parseInt(e.target.dataset.index);
                handleRemoveFromCart(index);
            });
        });

        checkoutButton.disabled = false;
    }

    cartTotalSpan.textContent = `$${total.toFixed(2)}`;
}


/**
 * Handles the checkout process (simple alert for demo).
 */
function handleCheckout() {
    if (cart.length > 0) {
        const total = cart.reduce((sum, item) => sum + item.price, 0).toFixed(2);
        alert(`Order Placed! Total amount: $${total}. Thank you for your order!`);
        cart = []; // Clear cart after checkout
        updateCartDisplay();
    }
}


// --- Initialization ---

// 1. Render the pizza menu
renderMenu();

// 2. Attach checkout listener
checkoutButton.addEventListener('click', handleCheckout);

// 3. Initial cart update
updateCartDisplay();