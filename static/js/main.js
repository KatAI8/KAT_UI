// Toggle favorite status
function toggleFavorite(productId) {
    const favoriteBtn = document.querySelector(`.favorite-btn[data-product-id="${productId}"]`);
    if (favoriteBtn) {
        favoriteBtn.classList.toggle('active');
        
        // In a real app, this would send an AJAX request to update the database
        console.log(`Toggled favorite status for product ${productId}`);
        
        // For demo purposes, show a toast notification
        showToast(`Product ${favoriteBtn.classList.contains('active') ? 'added to' : 'removed from'} favorites`);
    }
}

// Add to cart
function addToCart(productId) {
    // In a real app, this would send an AJAX request to update the database
    console.log(`Added product ${productId} to cart`);
    
    // Show success message
    showToast('Product added to cart!');
}

// Remove from cart
function removeFromCart(productId) {
    // In a real app, this would send an AJAX request to update the database
    console.log(`Removed product ${productId} from cart`);
    
    // Find the cart item element and remove it with animation
    const cartItem = document.querySelector(`.cart-item[data-product-id="${productId}"]`);
    if (cartItem) {
        cartItem.classList.add('fade-out');
        setTimeout(() => {
            cartItem.remove();
            updateCartTotal();
        }, 300);
    }
    
    // Show success message
    showToast('Product removed from cart!');
}

// Show toast notification
function showToast(message) {
    // Create toast element
    const toast = document.createElement('div');
    toast.className = 'toast-notification';
    toast.textContent = message;
    
    // Append to body
    document.body.appendChild(toast);
    
    // Show toast
    setTimeout(() => {
        toast.classList.add('show');
    }, 100);
    
    // Hide and remove toast after 3 seconds
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => {
            document.body.removeChild(toast);
        }, 300);
    }, 3000);
}

// Update quantity
function updateQuantity(element, change) {
    const input = element.parentNode.querySelector('input');
    let value = parseInt(input.value) || 1;
    value = Math.max(1, value + change);
    input.value = value;
    
    // Update price if in cart
    const cartItem = element.closest('.glass-card');
    if (cartItem && cartItem.classList.contains('cart-item')) {
        updateItemPrice(cartItem, value);
    }
}

// Update item price based on quantity
function updateItemPrice(cartItem, quantity) {
    const priceElement = cartItem.querySelector('.item-price');
    const unitPrice = parseFloat(priceElement.dataset.unitPrice);
    if (priceElement && !isNaN(unitPrice)) {
        const totalPrice = (unitPrice * quantity).toFixed(2);
        priceElement.textContent = `$${totalPrice}`;
        updateCartTotal();
    }
}

// Update cart total
function updateCartTotal() {
    const priceElements = document.querySelectorAll('.item-price');
    let total = 0;
    
    priceElements.forEach(element => {
        const price = parseFloat(element.textContent.replace('$', ''));
        if (!isNaN(price)) {
            total += price;
        }
    });
    
    const totalElement = document.querySelector('.cart-total');
    const subtotalElement = document.querySelector('.cart-subtotal');
    if (totalElement) totalElement.textContent = `$${total.toFixed(2)}`;
    if (subtotalElement) subtotalElement.textContent = `$${total.toFixed(2)}`;
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Size selection
    document.querySelectorAll('.size-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
        });
    });
    
    // Color selection
    document.querySelectorAll('.color-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.color-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
        });
    });
    
    // Quantity buttons
    document.querySelectorAll('.quantity-decrease').forEach(btn => {
        btn.addEventListener('click', function() {
            updateQuantity(this, -1);
        });
    });
    
    document.querySelectorAll('.quantity-increase').forEach(btn => {
        btn.addEventListener('click', function() {
            updateQuantity(this, 1);
        });
    });
    
    // Chat submit on Enter key
    const chatInput = document.querySelector('.chat-input input');
    if (chatInput) {
        chatInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                const message = this.value.trim();
                if (message) {
                    // Add user message to chat
                    addChatMessage('user', message);
                    
                    // Clear input
                    this.value = '';
                    
                    // Simulate AI response after a short delay
                    setTimeout(() => {
                        addChatMessage('assistant', 'I\'m looking for some options that would work well for that. Give me a moment...');
                    }, 500);
                }
            }
        });
    }
    
    // Chat submit button
    const chatButton = document.querySelector('.chat-input button');
    if (chatButton) {
        chatButton.addEventListener('click', function() {
            const input = this.parentNode.querySelector('input');
            const message = input.value.trim();
            if (message) {
                // Add user message to chat
                addChatMessage('user', message);
                
                // Clear input
                input.value = '';
                
                // Simulate AI response after a short delay
                setTimeout(() => {
                    addChatMessage('assistant', 'I\'m looking for some options that would work well for that. Give me a moment...');
                }, 500);
            }
        });
    }
});

// Add chat message
function addChatMessage(sender, content) {
    const chatMessages = document.querySelector('.chat-messages');
    if (chatMessages) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${sender}-message`;
        messageDiv.textContent = content;
        
        chatMessages.appendChild(messageDiv);
        
        // Scroll to bottom
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }
}
