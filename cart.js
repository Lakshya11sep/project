// cart.js - Cart page logic
// getCart, saveCart, updateCartCount are defined in main.js

const VALID_COUPONS = { 'SAVE10': 10, 'BRAND20': 20 };
let appliedDiscount = 0;

function renderCart() {
    const cart = getCart();
    const tbody = document.getElementById('cartTableBody');
    const emptyMsg = document.getElementById('cartEmptyMsg');
    const cartContent = document.getElementById('cartContent');

    if (!cart.length) {
        emptyMsg.style.display = 'block';
        cartContent.style.display = 'none';
        return;
    }

    emptyMsg.style.display = 'none';
    cartContent.style.display = 'block';

    tbody.innerHTML = cart.map(item => `
        <tr data-id="${item.id}">
            <td data-label="">
                <button class="cart-remove-btn" data-id="${item.id}" title="Remove">&times;</button>
            </td>
            <td data-label="Product">
                <div class="d-flex align-items-center gap-3">
                    <img src="${item.image}" alt="${item.title}" class="cart-product-img">
                    <a href="shop.html" class="cart-product-name">${item.title}</a>
                </div>
            </td>
            <td data-label="Price" class="cart-price">$${item.price.toFixed(2)}</td>
            <td data-label="Quantity">
                <input type="number" class="cart-qty-input" value="${item.qty}" min="1" max="99" data-id="${item.id}">
            </td>
            <td data-label="Subtotal" class="cart-subtotal">$${(item.price * item.qty).toFixed(2)}</td>
        </tr>`).join('');

    updateTotals();
    attachEvents();
}

function updateTotals() {
    const cart = getCart();
    const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
    const discount = (subtotal * appliedDiscount) / 100;
    const total = subtotal - discount;

    document.getElementById('cartSubtotal').textContent = `$${subtotal.toFixed(2)}`;
    document.getElementById('cartTotal').textContent = `$${total.toFixed(2)}`;

    const discountRow = document.getElementById('discountRow');
    if (appliedDiscount > 0) {
        discountRow.style.display = 'flex';
        document.getElementById('cartDiscount').textContent = `-$${discount.toFixed(2)}`;
    } else {
        discountRow.style.display = 'none';
    }
}

function attachEvents() {
    // Remove buttons
    document.querySelectorAll('.cart-remove-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const id = parseInt(btn.dataset.id);
            let cart = getCart().filter(i => i.id !== id);
            saveCart(cart);
            renderCart();
        });
    });

    // Qty inputs - live subtotal update
    document.querySelectorAll('.cart-qty-input').forEach(input => {
        input.addEventListener('change', () => {
            const id = parseInt(input.dataset.id);
            const qty = Math.max(1, parseInt(input.value) || 1);
            input.value = qty;
            let cart = getCart();
            const item = cart.find(i => i.id === id);
            if (item) { item.qty = qty; saveCart(cart); }
            // Update subtotal cell
            const row = input.closest('tr');
            const price = parseFloat(row.querySelector('.cart-price').textContent.replace('$', ''));
            row.querySelector('.cart-subtotal').textContent = `$${(price * qty).toFixed(2)}`;
            updateTotals();
        });
    });
}

// Coupon
document.getElementById('applyCouponBtn')?.addEventListener('click', () => {
    const code = document.getElementById('couponInput').value.trim().toUpperCase();
    const msgEl = document.getElementById('couponMsg');
    if (VALID_COUPONS[code]) {
        appliedDiscount = VALID_COUPONS[code];
        msgEl.textContent = `Coupon "${code}" applied! ${appliedDiscount}% off.`;
        msgEl.style.color = 'green';
    } else {
        appliedDiscount = 0;
        msgEl.textContent = 'Invalid coupon code.';
        msgEl.style.color = '#c0392b';
    }
    msgEl.style.display = 'block';
    updateTotals();
});

// Update cart button
document.getElementById('updateCartBtn')?.addEventListener('click', () => {
    document.querySelectorAll('.cart-qty-input').forEach(input => {
        const id = parseInt(input.dataset.id);
        const qty = Math.max(1, parseInt(input.value) || 1);
        let cart = getCart();
        const item = cart.find(i => i.id === id);
        if (item) { item.qty = qty; saveCart(cart); }
    });
    renderCart();
    const btn = document.getElementById('updateCartBtn');
    btn.textContent = 'Updated!';
    setTimeout(() => btn.textContent = 'Update Cart', 1500);
});

document.addEventListener('DOMContentLoaded', () => {
    updateCartCount();
    renderCart();
});

// Also re-render after main.js loads data (for cart count sync)
document.addEventListener('dataReady', () => {
    updateCartCount();
});
