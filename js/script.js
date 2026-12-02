
/* =========================================
   S-KART - JAVASCRIPT
   Product data, authentication and cart
========================================= */

/* =========================================
   1. PRODUCT IMAGE LINKS

   Replace these Unsplash URLs with your
   own product image links whenever needed.
========================================= */

const productImages = [

    // Headphones
    "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=70",

    // Earbuds
    "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?auto=format&fit=crop&w=600&q=70",

    // Speaker
    "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=600&q=70",

    // Smartwatch
    "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=70",

    // Laptop
    "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=600&q=70",

    // Tablet
    "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=600&q=70",

    // Camera
    "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=600&q=70",

    // Phone
    "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=600&q=70",

    // Keyboard
    "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=600&q=70",

    // Mouse
    "https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=600&q=70",

    // Monitor
    "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=600&q=70",

    // Power bank
    "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?auto=format&fit=crop&w=600&q=70",

    // Classic cotton T-shirt
    "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=600&q=70",

    // Denim jacket
    "https://images.unsplash.com/photo-1551537482-f2075a1d41f2?auto=format&fit=crop&w=600&q=70",

    // Hoodie
    "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=600&q=70",

    // Casual shirt
    "https://images.unsplash.com/photo-1596755389378-c31d21fd1273?auto=format&fit=crop&w=600&q=70",

    // Sports sneakers
    "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=70",

    // White casual sneakers
    "https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3?auto=format&fit=crop&w=600&q=70",

    // Running shoes
    "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&w=600&q=70",

    // Lifestyle shoes
    "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=600&q=70"

];

/* =========================================
   2. PRODUCT DATA
========================================= */

const products = [

    {
        id: 1,
        name: "Boat Headphone U-N Edition",
        category: "Audio",
        price: 2499,
        image: 0
    },

    {
        id: 2,
        name: "Noise Earbuds VS102",
        category: "Audio",
        price: 1499,
        image: 1
    },

    {
        id: 3,
        name: "JBL Speaker",
        category: "Audio",
        price: 1999,
        image: 2
    },

    {
        id: 4,
        name: "Fastrack Smart Watch",
        category: "Wearables",
        price: 3299,
        image: 3
    },

    {
        id: 5,
        name: "Mackbook M4",
        category: "Computers",
        price: 45999,
        image: 4
    },

    {
        id: 6,
        name: "Lenovo Tablet",
        category: "Computers",
        price: 18999,
        image: 5
    },

    {
        id: 7,
        name: "Camera",
        category: "Cameras",
        price: 28999,
        image: 6
    },

    {
        id: 8,
        name: "Apple 12 Pro",
        category: "Phones",
        price: 24999,
        image: 7
    },

    {
        id: 9,
        name: "Mechanical Keyboard",
        category: "Desk gear",
        price: 2799,
        image: 8
    },

    {
        id: 10,
        name: "Wireless Optical Mouse",
        category: "Desk gear",
        price: 799,
        image: 9
    },

    {
        id: 11,
        name: "Full HD Monitor",
        category: "Computers",
        price: 11999,
        image: 10
    },

    {
        id: 12,
        name: "Portable Power Bank",
        category: "Phones",
        price: 1299,
        image: 11
    },

    {
        id: 13,
        name: "Classic Cotton T-Shirt",
        category: "Clothing",
        price: 599,
        image: 12
    },

    {
        id: 14,
        name: "Casual Denim Jacket",
        category: "Clothing",
        price: 1499,
        image: 13
    },

    {
        id: 15,
        name: "Everyday Hoodie",
        category: "Clothing",
        price: 999,
        image: 14
    },

    {
        id: 16,
        name: "Casual Shirt",
        category: "Clothing",
        price: 899,
        image: 15
    },

    {
        id: 17,
        name: "Classic Sports Sneakers",
        category: "Shoes",
        price: 1999,
        image: 16
    },

    {
        id: 18,
        name: "White Casual Sneakers",
        category: "Shoes",
        price: 2499,
        image: 17
    },

    {
        id: 19,
        name: "Running Shoes",
        category: "Shoes",
        price: 1799,
        image: 18
    },

    {
        id: 20,
        name: "Lifestyle Shoes",
        category: "Shoes",
        price: 2299,
        image: 19
    }

];

/* =========================================
   3. APPLICATION STATE
========================================= */

const STORAGE_KEYS = {
    cart: "skart_cart",
    users: "skart_users",
    session: "skart_session"
};

function readStorage(key, fallback) {

    try {

        const value = localStorage.getItem(key);

        return value ? JSON.parse(value) : fallback;

    } catch (error) {

        console.error("Storage error:", error);

        return fallback;

    }

}

let cart = readStorage(STORAGE_KEYS.cart, []);
let users = readStorage(STORAGE_KEYS.users, []);
let currentUser = readStorage(STORAGE_KEYS.session, null);

let activeCategory = "All";
let searchTerm = "";
let sortOption = "featured";
let authMode = "login";
let pendingCheckout = false;
let toastTimer;

/* =========================================
   4. DOM ELEMENTS
========================================= */

const productGrid = document.getElementById("productGrid");

const emptyProducts = document.getElementById("emptyProducts");

const categoryList = document.getElementById("categoryList");

const desktopSearch = document.getElementById("desktopSearch");

const mobileSearch = document.getElementById("mobileSearch");

const sortSelect = document.getElementById("sortSelect");

const cartButton = document.getElementById("cartButton");

const cartDrawer = document.getElementById("cartDrawer");

const cartOverlay = document.getElementById("cartOverlay");

const closeCart = document.getElementById("closeCart");

const cartItems = document.getElementById("cartItems");

const cartCount = document.getElementById("cartCount");

const cartTotal = document.getElementById("cartTotal");

const cartSubtitle = document.getElementById("cartSubtitle");

const checkoutButton = document.getElementById("checkoutButton");

const accountButton = document.getElementById("accountButton");

const logoutButton = document.getElementById("logoutButton");

const welcomeMessage = document.getElementById("welcomeMessage");

const userName = document.getElementById("userName");

const authOverlay = document.getElementById("authOverlay");

const authForm = document.getElementById("authForm");

const authName = document.getElementById("authName");

const authEmail = document.getElementById("authEmail");

const authPassword = document.getElementById("authPassword");

const nameGroup = document.getElementById("nameGroup");

const authTitle = document.getElementById("authTitle");

const authSubtitle = document.getElementById("authSubtitle");

const authSubmit = document.getElementById("authSubmit");

const formMessage = document.getElementById("formMessage");

const toast = document.getElementById("toast");

/* =========================================
   5. LOCAL STORAGE FUNCTIONS
========================================= */

function saveCart() {

    localStorage.setItem(
        STORAGE_KEYS.cart,
        JSON.stringify(cart)
    );

}

function saveUsers() {

    localStorage.setItem(
        STORAGE_KEYS.users,
        JSON.stringify(users)
    );

}

function saveSession() {

    if (currentUser) {

        localStorage.setItem(
            STORAGE_KEYS.session,
            JSON.stringify(currentUser)
        );

    } else {

        localStorage.removeItem(STORAGE_KEYS.session);

    }

}

/* =========================================
   6. PRICE FORMATTER
========================================= */

function formatPrice(price) {

    return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0
    }).format(price);

}

/* =========================================
   7. TOAST NOTIFICATION
========================================= */

function showToast(message) {

    clearTimeout(toastTimer);

    toast.textContent = message;

    toast.classList.add("show");

    toastTimer = setTimeout(() => {

        toast.classList.remove("show");

    }, 2500);

}

/* =========================================
   8. RENDER PRODUCTS
========================================= */

function renderProducts() {

    let filteredProducts = [...products];

    // Category filter

    if (activeCategory !== "All") {

        filteredProducts = filteredProducts.filter(product => {

            return product.category === activeCategory;

        });

    }

    // Search filter

    if (searchTerm.trim() !== "") {

        filteredProducts = filteredProducts.filter(product => {

            return (
                product.name.toLowerCase().includes(searchTerm) ||
                product.category.toLowerCase().includes(searchTerm)
            );

        });

    }

    // Price sorting

    if (sortOption === "low-high") {

        filteredProducts.sort((a, b) => a.price - b.price);

    }

    if (sortOption === "high-low") {

        filteredProducts.sort((a, b) => b.price - a.price);

    }

    // Empty state

    if (filteredProducts.length === 0) {

        productGrid.innerHTML = "";

        emptyProducts.classList.remove("hidden");

        return;

    }

    emptyProducts.classList.add("hidden");

    // Generate product cards

    productGrid.innerHTML = filteredProducts.map(product => {

        return `

            <article class="product-card">

                <div class="product-image">

                    <img
                        src="${productImages[product.image]}"
                        alt="${product.name}"
                        loading="lazy"
                        onerror="this.onerror=null;this.src='https://placehold.co/600x600/eef0ed/53635e?text=Product+Image';"
                    >

                </div>

                <div class="product-details">

                    <p class="product-category">
                        ${product.category}
                    </p>

                    <h3 class="product-name">
                        ${product.name}
                    </h3>

                    <div class="product-bottom">

                        <span class="product-price">
                            ${formatPrice(product.price)}
                        </span>

                        <button
                            class="add-cart-button"
                            data-id="${product.id}"
                            aria-label="Add ${product.name} to cart">

                            Add to cart

                        </button>

                    </div>

                </div>

            </article>

        `;

    }).join("");

}

/* =========================================
   9. CATEGORY FILTER
========================================= */

categoryList.addEventListener("click", event => {

    const button = event.target.closest(".category-chip");

    if (!button) return;

    activeCategory = button.dataset.category;

    // Update active category

    document.querySelectorAll(".category-chip").forEach(chip => {

        chip.classList.remove("active");

    });

    button.classList.add("active");

    renderProducts();

});

/* =========================================
   10. SEARCH FUNCTION
========================================= */

function handleSearch(value) {

    searchTerm = value.trim().toLowerCase();

    // Synchronize desktop and mobile search fields

    desktopSearch.value = value;

    mobileSearch.value = value;

    renderProducts();

}

desktopSearch.addEventListener("input", event => {

    handleSearch(event.target.value);

});

mobileSearch.addEventListener("input", event => {

    handleSearch(event.target.value);

});

/* =========================================
   11. PRICE SORTING
========================================= */

sortSelect.addEventListener("change", event => {

    sortOption = event.target.value;

    renderProducts();

});

/* =========================================
   12. RESET FILTERS
========================================= */

document.getElementById("resetFilters").addEventListener("click", () => {

    activeCategory = "All";

    searchTerm = "";

    sortOption = "featured";

    desktopSearch.value = "";

    mobileSearch.value = "";

    sortSelect.value = "featured";

    document.querySelectorAll(".category-chip").forEach(chip => {

        chip.classList.toggle(
            "active",
            chip.dataset.category === "All"
        );

    });

    renderProducts();

});

/* =========================================
   13. ADD TO CART
========================================= */

productGrid.addEventListener("click", event => {

    const button = event.target.closest(".add-cart-button");

    if (!button) return;

    const productId = Number(button.dataset.id);

    addToCart(productId);

});

function addToCart(productId) {

    const existingItem = cart.find(item => {

        return item.id === productId;

    });

    if (existingItem) {

        existingItem.quantity++;

    } else {

        cart.push({
            id: productId,
            quantity: 1
        });

    }

    saveCart();

    updateCart();

    showToast("Product added to your cart.");

}

/* =========================================
   14. UPDATE CART
========================================= */

function updateCart() {

    const totalItems = cart.reduce((total, item) => {

        return total + item.quantity;

    }, 0);

    cartCount.textContent = totalItems;

    cartSubtitle.textContent =
        `${totalItems} ${totalItems === 1 ? "item" : "items"}`;

    let totalPrice = 0;

    if (cart.length === 0) {

        cartItems.innerHTML = `

            <div class="cart-empty">

                <h3>Your cart is empty.</h3>

                <p>Add something you like to get started.</p>

            </div>

        `;

    } else {

        cartItems.innerHTML = cart.map(item => {

            const product = products.find(product => {

                return product.id === item.id;

            });

            if (!product) return "";

            const itemTotal = product.price * item.quantity;

            totalPrice += itemTotal;

            return `

                <div class="cart-item">

                    <img
                        src="${productImages[product.image]}"
                        alt="${product.name}"
                    >

                    <div class="cart-item-info">

                        <h3>${product.name}</h3>

                        <p class="cart-item-price">
                            ${formatPrice(itemTotal)}
                        </p>

                        <div class="cart-item-actions">

                            <button
                                class="quantity-button"
                                data-action="decrease"
                                data-id="${item.id}"
                                aria-label="Decrease quantity">
                                −
                            </button>

                            <span class="quantity-number">
                                ${item.quantity}
                            </span>

                            <button
                                class="quantity-button"
                                data-action="increase"
                                data-id="${item.id}"
                                aria-label="Increase quantity">
                                +
                            </button>

                            <button
                                class="remove-button"
                                data-action="remove"
                                data-id="${item.id}">
                                Remove
                            </button>

                        </div>

                    </div>

                </div>

            `;

        }).join("");

    }

    cartTotal.textContent = formatPrice(totalPrice);

    saveCart();

}

/* =========================================
   15. CART QUANTITY AND REMOVE
========================================= */

cartItems.addEventListener("click", event => {

    const button = event.target.closest("button[data-action]");

    if (!button) return;

    const productId = Number(button.dataset.id);

    const action = button.dataset.action;

    const item = cart.find(item => item.id === productId);

    if (!item) return;

    if (action === "increase") {

        item.quantity++;

    }

    if (action === "decrease") {

        item.quantity--;

        if (item.quantity <= 0) {

            cart = cart.filter(item => item.id !== productId);

        }

    }

    if (action === "remove") {

        cart = cart.filter(item => item.id !== productId);

        showToast("Product removed from cart.");

    }

    updateCart();

});

/* =========================================
   16. CART DRAWER
========================================= */

function openCart() {

    cartDrawer.classList.add("open");

    cartOverlay.classList.add("show");

    cartDrawer.setAttribute("aria-hidden", "false");

    document.body.style.overflow = "hidden";

    closeCart.focus();

}

function hideCart() {

    cartDrawer.classList.remove("open");

    cartOverlay.classList.remove("show");

    cartDrawer.setAttribute("aria-hidden", "true");

    document.body.style.overflow = "";

    cartButton.focus();

}

cartButton.addEventListener("click", openCart);

closeCart.addEventListener("click", hideCart);

cartOverlay.addEventListener("click", hideCart);

/* =========================================
   17. AUTHENTICATION MODAL
========================================= */

function openAuth(mode = "login") {

    setAuthMode(mode);

    authOverlay.classList.add("show");

    document.body.style.overflow = "hidden";

    authEmail.focus();

}

function closeAuth() {

    authOverlay.classList.remove("show");

    document.body.style.overflow = "";

    authForm.reset();

    clearErrors();

    accountButton.focus();

}

document.getElementById("closeAuth").addEventListener("click", closeAuth);

authOverlay.addEventListener("click", event => {

    if (event.target === authOverlay) {

        closeAuth();

    }

});

accountButton.addEventListener("click", () => {

    pendingCheckout = false;

    openAuth("login");

});

/* =========================================
   18. LOGIN / SIGNUP TABS
========================================= */

document.querySelectorAll(".auth-tab").forEach(tab => {

    tab.addEventListener("click", () => {

        setAuthMode(tab.dataset.tab);

    });

});

function setAuthMode(mode) {

    authMode = mode;

    clearErrors();

    authForm.reset();

    document.querySelectorAll(".auth-tab").forEach(tab => {

        tab.classList.toggle(
            "active",
            tab.dataset.tab === mode
        );

    });

    if (mode === "signup") {

        nameGroup.classList.remove("hidden");

        authTitle.textContent = "Create an account";

        authSubtitle.textContent =
            "Sign up to enjoy shopping with S-Kart.";

        authSubmit.textContent = "Create account";

        authPassword.setAttribute("autocomplete", "new-password");

    } else {

        nameGroup.classList.add("hidden");

        authTitle.textContent = "Welcome back";

        authSubtitle.textContent =
            "Log in to continue shopping.";

        authSubmit.textContent = "Log in";

        authPassword.setAttribute("autocomplete", "current-password");

    }

}

/* =========================================
   19. FORM VALIDATION
========================================= */

function clearErrors() {

    document.getElementById("nameError").textContent = "";

    document.getElementById("emailError").textContent = "";

    document.getElementById("passwordError").textContent = "";

    formMessage.textContent = "";

}

function validateEmail(email) {

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return emailPattern.test(email);

}

function validateForm() {

    clearErrors();

    let valid = true;

    const name = authName.value.trim();

    const email = authEmail.value.trim();

    const password = authPassword.value;

    if (authMode === "signup" && name === "") {

        document.getElementById("nameError").textContent =
            "Please enter your name.";

        valid = false;

    }

    if (!validateEmail(email)) {

        document.getElementById("emailError").textContent =
            "Please enter a valid email address.";

        valid = false;

    }

    if (password.length < 6) {

        document.getElementById("passwordError").textContent =
            "Password must contain at least 6 characters.";

        valid = false;

    }

    return valid;

}

/* =========================================
   20. LOGIN AND SIGNUP
========================================= */

authForm.addEventListener("submit", event => {

    event.preventDefault();

    if (!validateForm()) return;

    const name = authName.value.trim();

    const email = authEmail.value.trim().toLowerCase();

    const password = authPassword.value;

    if (authMode === "signup") {

        registerUser(name, email, password);

    } else {

        loginUser(email, password);

    }

});

function registerUser(name, email, password) {

    const existingUser = users.find(user => {

        return user.email === email;

    });

    if (existingUser) {

        formMessage.textContent =
            "An account with this email already exists.";

        return;

    }

    const newUser = {
        name: name,
        email: email,
        password: password
    };

    users.push(newUser);

    saveUsers();

    // Automatically log in after registration

    completeLogin(newUser);

}

function loginUser(email, password) {

    const user = users.find(user => {

        return user.email === email &&
               user.password === password;

    });

    if (!user) {

        formMessage.textContent =
            "Incorrect email or password.";

        return;

    }

    completeLogin(user);

}

/* =========================================
   21. COMPLETE LOGIN
========================================= */

function completeLogin(user) {

    currentUser = {
        name: user.name,
        email: user.email
    };

    saveSession();

    updateAccountUI();

    closeAuth();

    showToast(`Welcome, ${user.name}!`);

    // Complete checkout if login was requested from checkout

    if (pendingCheckout) {

        pendingCheckout = false;

        completeCheckout();

    }

}

/* =========================================
   22. ACCOUNT DISPLAY
========================================= */

function updateAccountUI() {

    if (currentUser) {

        accountButton.classList.add("hidden");

        logoutButton.classList.remove("hidden");

        welcomeMessage.classList.remove("hidden");

        userName.textContent = currentUser.name;

    } else {

        accountButton.classList.remove("hidden");

        logoutButton.classList.add("hidden");

        welcomeMessage.classList.add("hidden");

    }

}

/* =========================================
   23. LOGOUT
========================================= */

logoutButton.addEventListener("click", () => {

    currentUser = null;

    saveSession();

    updateAccountUI();

    showToast("You have logged out.");

});

/* =========================================
   24. CHECKOUT
========================================= */

checkoutButton.addEventListener("click", () => {

    if (cart.length === 0) {

        showToast("Your cart is empty.");

        return;

    }

    if (!currentUser) {

        pendingCheckout = true;

        hideCart();

        openAuth("login");

        showToast("Please log in to continue.");

        return;

    }

    completeCheckout();

});

function completeCheckout() {

    if (cart.length === 0) return;

    const total = cart.reduce((sum, item) => {

        const product = products.find(product => {

            return product.id === item.id;

        });

        return sum + (product ? product.price * item.quantity : 0);

    }, 0);

    cart = [];

    saveCart();

    updateCart();

    hideCart();

    showToast(
        `Demo order confirmed! Total: ${formatPrice(total)}`
    );

}

/* =========================================
   25. KEYBOARD CONTROLS
========================================= */

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {

        if (authOverlay.classList.contains("show")) {

            closeAuth();

        } else if (cartDrawer.classList.contains("open")) {

            hideCart();

        }

    }

});

/* =========================================
   26. INITIALIZE APPLICATION
========================================= */

function initializeApp() {

    // Remove invalid cart entries

    cart = cart.filter(item => {

        return products.some(product => product.id === item.id) &&
               Number.isInteger(item.quantity) &&
               item.quantity > 0;

    });

    // Validate stored user data

    if (!Array.isArray(users)) {

        users = [];

    }

    // Validate session against registered users

    if (
        currentUser &&
        !users.some(user => user.email === currentUser.email)
    ) {

        currentUser = null;

    }

    renderProducts();

    updateCart();

    updateAccountUI();

    saveCart();

    saveSession();

    console.log("S-Kart website loaded successfully!");

}

// Start the application

initializeApp();

