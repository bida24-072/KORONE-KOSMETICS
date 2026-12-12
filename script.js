// Cart Array
let cart = [];

// Function to add item to cart
function addToCart(productName, price) {
    cart.push({ name: productName, price: price });
    updateCartCount();
    alert(`${productName} added to cart!`);
}

// Update the cart number in the navbar
function updateCartCount() {
    const cartCount = document.getElementById('cart-count');
    if (cartCount) {
        cartCount.innerText = cart.length;
    }
}

// Function to checkout via WhatsApp
function checkoutWhatsApp() {
    const phoneNumber = "26771628592"; // From screenshots
    let message = "Hello Korone Kosmetics! I would like to order:\n\n";
    let total = 0;

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    cart.forEach((item, index) => {
        message += `${index + 1}. ${item.name} - P${item.price}\n`;
        total += item.price;
    });

    message += `\nTotal: P${total}\n\nPlease assist me with the payment details.`;
    
    // Encode the message for URL
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
    
    // Open WhatsApp
    window.open(whatsappUrl, '_blank');
}

// Initialize cart count on page load
document.addEventListener('DOMContentLoaded', () => {
    updateCartCount();
});
