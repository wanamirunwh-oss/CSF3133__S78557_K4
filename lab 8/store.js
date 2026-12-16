document.addEventListener("DOMContentLoaded", function () {
    const cart = [];
    const cartBadge = document.getElementById("cart-badge");
    const cartItemsList = document.getElementById("cart-items-list");
    const cartTotalEl = document.getElementById("cart-total");
    const clearCartBtn = document.getElementById("clear-cart-btn");
    const addToCartButtons = document.querySelectorAll(".add-to-cart-btn");
    const navLinks = document.querySelectorAll(".navbar-nav .nav-link");
    const toastElement = document.getElementById("cartToast");
    const toastMessage = document.getElementById("cart-toast-message");
    const bsToast = toastElement ? new bootstrap.Toast(toastElement, { delay: 2500 }) : null;

    function formatRM(amount) {
        return `RM ${amount.toFixed(2)}`;
    }

    function updateCartUI() {
        const totalQuantity = cart.reduce((sum, item) => sum + item.quantity, 0);
        const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

        cartBadge.textContent = totalQuantity;
        cartTotalEl.textContent = formatRM(totalPrice);

        if (cart.length === 0) {
            cartItemsList.innerHTML = `<li class="list-group-item text-muted text-center">Your cart is empty.</li>`;
            return;
        }

        cartItemsList.innerHTML = cart
            .map(
                (item) => `
                <li class="list-group-item d-flex justify-content-between align-items-center gap-3">
                    <div class="d-flex align-items-center gap-3">
                        <img src="${item.img}" alt="${item.name}" class="cart-item-img">
                        <div>
                            <div class="fw-semibold">${item.name}</div>
                            <small class="text-muted">${formatRM(item.price)} &times; ${item.quantity}</small>
                        </div>
                    </div>
                    <span class="fw-bold">${formatRM(item.price * item.quantity)}</span>
                </li>
            `
            )
            .join("");
    }

    function showToast(message) {
        if (!bsToast || !toastMessage) return;
        toastMessage.textContent = message;
        bsToast.show();
    }

    addToCartButtons.forEach((button) => {
        button.addEventListener("click", function () {
            const name = this.getAttribute("data-name");
            const price = parseFloat(this.getAttribute("data-price"));
            const img = this.getAttribute("data-img");

            const existingItem = cart.find((item) => item.name === name);
            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                cart.push({ name, price, img, quantity: 1 });
            }

            updateCartUI();
            showToast(`Added "${name}" (${formatRM(price)}) to cart.`);
        });
    });

    if (clearCartBtn) {
        clearCartBtn.addEventListener("click", function () {
            cart.length = 0;
            updateCartUI();
            showToast("Shopping cart cleared.");
        });
    }

    navLinks.forEach((link) => {
        link.addEventListener("click", function () {
            navLinks.forEach((nav) => nav.classList.remove("active"));
            this.classList.add("active");
        });
    });

    const shopNowBtn = document.getElementById("shop-now-btn");
    if (shopNowBtn) {
        shopNowBtn.addEventListener("click", function () {
            const productsSection = document.getElementById("products");
            if (productsSection) {
                productsSection.scrollIntoView({ behavior: "smooth" });
            }
        });
    }
});