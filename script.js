// API Configuration
const API_URL = 'http://localhost:3000';

// Product Database - Will be fetched from API
let products = [];

// Fetch products from API
async function initializeProducts() {
    try {
        const response = await fetch(`${API_URL}/api/products`);
        products = await response.json();
        displayAllProducts();
        updateCartBadge();
    } catch (error) {
        console.log('API not available, using fallback products');
        products = [
    // Airpods
    { id: 1, name: 'boAT Immortal 121', price: 'Rs.1999.00', category: 'airpods', image: '🎧', stock: 15, description: 'Premium true wireless earbuds with active noise cancellation and 30-hour battery life. Perfect for music lovers and professionals.' },
    { id: 2, name: 'boAT TRebel Airdopes 181', price: 'Rs.2499.00', category: 'airpods', image: '🎧', stock: 8, description: 'High-performance wireless earbuds with dual mic setup for crystal-clear calls. Features 40-hour battery and premium sound quality.' },
    { id: 3, name: 'boAT Airdopes 411 ANC', price: 'Rs.1599.00', category: 'airpods', image: '🎧', stock: 0, description: 'Active Noise Cancellation enabled earbuds with 24-hour battery. Comfortable fit and superior audio experience.' },
    { id: 4, name: 'boAT Airdopes 451v2', price: 'Rs.2999.00', category: 'airpods', image: '🎧', stock: 12, description: 'Latest generation with improved ANC and extended battery. IPX7 water resistance and touch controls.' },
    { id: 5, name: 'boAT Airdopes 501 ANC', price: 'Rs.2499.00', category: 'airpods', image: '🎧', stock: 20, description: 'Advanced noise cancellation with customizable sound profiles. Seamless connectivity across devices.' },
    { id: 6, name: 'boAT Airdopes 511 V2', price: 'Rs.999.00', category: 'airpods', image: '🎧', stock: 0, description: 'Budget-friendly earbuds with great sound quality. Perfect for daily use and workouts.' },
    { id: 7, name: 'boAT Airdopes 701 ANC', price: 'Rs.1099.00', category: 'airpods', image: '🎧', stock: 5, description: 'Affordable earbuds with solid performance. 32-hour battery and comfortable fit.' },
    { id: 8, name: 'boAT Airdopes 172', price: 'Rs.499.00', category: 'airpods', image: '🎧', stock: 25, description: 'Entry-level true wireless earbuds. Great for beginners seeking reliable audio.' },
    { id: 9, name: 'boAT Airdopes 192', price: 'Rs.349.00', category: 'airpods', image: '🎧', stock: 30, description: 'Most affordable wireless earbuds with basic features. Ideal for casual listening.' },

    // Camera
    { id: 10, name: 'Canon EOS 5D Mark IV', price: 'Rs.2,49,999.00', category: 'camera', image: '📷', stock: 3, description: 'Professional full-frame DSLR camera. 4K video, 30MP sensor, perfect for photography and videography.' },
    { id: 11, name: 'Nikon D850', price: 'Rs.2,99,999.00', category: 'camera', image: '📷', stock: 2, description: 'High-end DSLR with 45.7MP sensor. Weather-sealed body and robust performance for professionals.' },
    { id: 12, name: 'Sony A7R V', price: 'Rs.3,99,990.00', category: 'camera', image: '📷', stock: 1, description: 'Mirrorless camera with 61MP resolution. Advanced AF system and 8K video capability.' },
    { id: 13, name: 'Fujifilm X-S10', price: 'Rs.74,999.00', category: 'camera', image: '📷', stock: 7, description: 'Compact mirrorless with retro design. 26MP sensor and intuitive controls for enthusiasts.' },
    { id: 14, name: 'Panasonic Lumix S1', price: 'Rs.1,99,999.00', category: 'camera', image: '📷', stock: 0, description: 'Professional full-frame mirrorless. 47.3MP sensor and excellent video features.' },
    { id: 15, name: 'GoPro Hero 11', price: 'Rs.49,999.00', category: 'camera', image: '📷', stock: 10, description: 'Action camera for adventure enthusiasts. 5.3K video, rugged design, perfect for extreme sports.' },

    // Earphones
    { id: 16, name: 'Sony WF-C700N', price: 'Rs.14,990.00', category: 'earphones', image: '🎵', stock: 18, description: 'Wireless earphones with active noise cancellation. Comfortable for all-day wear with 8-hour battery.' },
    { id: 17, name: 'Soundcore Space Q45', price: 'Rs.9,999.00', category: 'earphones', image: '🎵', stock: 22, description: 'Premium sound quality with hybrid ANC. 50-hour battery life across device and case.' },
    { id: 18, name: 'Bose QuietComfort Ultra', price: 'Rs.34,900.00', category: 'earphones', image: '🎵', stock: 0, description: 'Premium noise cancellation technology. Spatial audio and superior comfort for extended use.' },
    { id: 19, name: 'Samsung Galaxy Buds2 Pro', price: 'Rs.12,499.00', category: 'earphones', image: '🎵', stock: 14, description: 'Seamless Samsung integration with IPX7 rating. Intelligent ANC and ergonomic design.' },
    { id: 20, name: 'Apple AirPods Pro', price: 'Rs.24,900.00', category: 'earphones', image: '🎵', stock: 16, description: 'Premium earphones with active transparency mode. Perfect fit with multiple ear tip sizes.' },

    // Mobile
    { id: 21, name: 'iPhone 15 Pro', price: 'Rs.1,39,900.00', category: 'mobile', image: '📱', stock: 9, description: 'Latest iPhone with A17 Pro chip. Advanced camera system and stunning display technology.' },
    { id: 22, name: 'Samsung Galaxy S24', price: 'Rs.79,999.00', category: 'mobile', image: '📱', stock: 11, description: 'Flagship smartphone with powerful processor. Beautiful display and premium build quality.' },
    { id: 23, name: 'OnePlus 12', price: 'Rs.64,999.00', category: 'mobile', image: '📱', stock: 13, description: 'Fast and smooth performance. 120Hz display and quick charging technology.' },
    { id: 24, name: 'Google Pixel 8', price: 'Rs.74,999.00', category: 'mobile', image: '📱', stock: 0, description: 'AI-powered smartphone with exceptional camera. Pure Android experience and regular updates.' },
    { id: 25, name: 'Xiaomi 14 Ultra', price: 'Rs.89,999.00', category: 'mobile', image: '📱', stock: 6, description: 'Premium flagship with professional camera setup. High performance and competitive pricing.' },

    // Mouse
    { id: 26, name: 'Logitech MX Master 3S', price: 'Rs.9,995.00', category: 'mouse', image: '🖱', stock: 17, description: 'Premium productivity mouse with precision tracking. Customizable buttons and silent clicking.' },
    { id: 27, name: 'Razer DeathAdder V3', price: 'Rs.6,499.00', category: 'mouse', image: '🖱', stock: 19, description: 'Gaming mouse with ultra-responsive tracking. Lightweight design and customizable RGB lighting.' },
    { id: 28, name: 'SteelSeries Rival 600', price: 'Rs.6,999.00', category: 'mouse', image: '🖱', stock: 14, description: 'Professional gaming mouse. Dual sensor system and ergonomic design for long sessions.' },
    { id: 29, name: 'Corsair M65 RGB Elite', price: 'Rs.5,499.00', category: 'mouse', image: '🖱', stock: 21, description: 'Competitive gaming mouse with sniper button. Durable construction and responsive performance.' },
    { id: 30, name: 'Finalmouse UltralightX', price: 'Rs.8,999.00', category: 'mouse', image: '🖱', stock: 0, description: 'Ultra-lightweight gaming mouse. Precision tracking and minimalist design for esports.' },

    // Printers
    { id: 31, name: 'HP LaserJet Pro M404n', price: 'Rs.24,999.00', category: 'printers', image: '🖨', stock: 4, description: 'Reliable laser printer for office use. Fast printing speed and economical cartridges.' },
    { id: 32, name: 'Canon imageRUNNER 2520', price: 'Rs.1,49,999.00', category: 'printers', image: '🖨', stock: 0, description: 'Professional multifunction copier. High-volume printing with excellent quality.' },
    { id: 33, name: 'Xerox VersaLink C405', price: 'Rs.3,49,999.00', category: 'printers', image: '🖨', stock: 1, description: 'Enterprise-grade color printer. Security features and high productivity.' },
    { id: 34, name: 'Brother HL-L8360CDW', price: 'Rs.39,999.00', category: 'printers', image: '🖨', stock: 6, description: 'Professional color laser printer. Network connectivity and mobile printing support.' },

    // Processor
    { id: 35, name: 'Intel Core i9-13900KS', price: 'Rs.74,999.00', category: 'processor', image: '⚙️', stock: 8, description: 'High-end processor for gaming and content creation. 24 cores with high clock speeds.' },
    { id: 36, name: 'AMD Ryzen 9 7950X3D', price: 'Rs.94,999.00', category: 'processor', image: '⚙️', stock: 5, description: 'Flagship processor with 3D V-Cache technology. Exceptional performance for gaming and workstations.' },
    { id: 37, name: 'Intel Core i7-13700K', price: 'Rs.39,999.00', category: 'processor', image: '⚙️', stock: 12, description: 'Mid-range high-performance processor. Great for gaming and productivity tasks.' },
    { id: 38, name: 'AMD Ryzen 7 7700X', price: 'Rs.34,999.00', category: 'processor', image: '⚙️', stock: 9, description: 'Powerful processor at competitive price. Ideal for builders and enthusiasts.' },

    // Refrigerator
    { id: 39, name: 'Samsung French Door Refrigerator', price: 'Rs.1,29,999.00', category: 'refrigerator', image: '🧊', stock: 2, description: 'Premium refrigerator with smart features. Energy-efficient and spacious interior.' },
    { id: 40, name: 'LG Side-by-Side Refrigerator', price: 'Rs.99,999.00', category: 'refrigerator', image: '🧊', stock: 3, description: 'Large capacity refrigerator with advanced cooling. Perfect for family kitchens.' },
    { id: 41, name: 'Whirlpool Double Door Refrigerator', price: 'Rs.54,999.00', category: 'refrigerator', image: '🧊', stock: 0, description: 'Reliable refrigerator with good storage. Frost-free technology for convenience.' },
    { id: 42, name: 'Haier Single Door Refrigerator', price: 'Rs.22,999.00', category: 'refrigerator', image: '🧊', stock: 11, description: 'Compact and affordable refrigerator. Ideal for small families and studios.' },

    // Speakers
    { id: 43, name: 'JBL PartyBox 720', price: 'Rs.1,49,999.00', category: 'speakers', image: '🔊', stock: 0, description: 'Powerful party speaker system. Perfect for large events and outdoor gatherings.' },
    { id: 44, name: 'Sony SRS-XB500', price: 'Rs.14,990.00', category: 'speakers', image: '🔊', stock: 13, description: 'Portable wireless speaker with great bass. Water-resistant for outdoor use.' },
    { id: 45, name: 'Marshall Stanmore III', price: 'Rs.24,999.00', category: 'speakers', image: '🔊', stock: 7, description: 'Premium sound quality with classic design. Perfect for home and office.' },
    { id: 46, name: 'Harman Kardon Aura', price: 'Rs.54,999.00', category: 'speakers', image: '🔊', stock: 4, description: 'Luxury wireless speaker system. Exceptional sound clarity and elegant aesthetics.' },

    // Trimmers
    { id: 47, name: 'Philips Norelco S9000', price: 'Rs.16,999.00', category: 'trimmers', image: '✂️', stock: 10, description: 'Premium electric shaver with precision cutting. Waterproof design for wet or dry use.' },
    { id: 48, name: 'Braun Series 7', price: 'Rs.12,999.00', category: 'trimmers', image: '✂️', stock: 0, description: 'Advanced grooming trimmer with multiple attachments. Cordless and rechargeable.' },
    { id: 49, name: 'Panasonic ER-GB80', price: 'Rs.9,999.00', category: 'trimmers', image: '✂️', stock: 16, description: 'Professional grooming tool. Durable construction and easy maintenance.' },
    { id: 50, name: 'Wahl Cordless Trimmer', price: 'Rs.4,999.00', category: 'trimmers', image: '✂️', stock: 23, description: 'Budget-friendly trimmer for everyday use. Reliable performance and long battery life.' },

    // TV
    { id: 51, name: 'Samsung 65" QLED TV', price: 'Rs.1,79,999.00', category: 'tv', image: '📺', stock: 2, description: 'Premium 65-inch QLED television. 4K resolution with excellent color and contrast.' },
    { id: 52, name: 'LG 55" OLED TV', price: 'Rs.1,34,999.00', category: 'tv', image: '📺', stock: 3, description: 'High-quality 55-inch OLED display. Superior picture quality with perfect blacks.' },
    { id: 53, name: 'Sony 75" Bravia TV', price: 'Rs.1,99,999.00', category: 'tv', image: '📺', stock: 1, description: 'Large 75-inch smart TV with advanced processing. Great for home theater experience.' },
    { id: 54, name: 'Realme 50" Smart TV', price: 'Rs.29,999.00', category: 'tv', image: '📺', stock: 15, description: 'Affordable 50-inch smart TV with good features. Great value for money.' },

    // Watches
    { id: 55, name: 'Apple Watch Series 9', price: 'Rs.49,900.00', category: 'watches', image: '⌚', stock: 11, description: 'Latest smartwatch with health monitoring. Seamless iPhone integration and always-on display.' },
    { id: 56, name: 'Samsung Galaxy Watch 6', price: 'Rs.29,999.00', category: 'watches', image: '⌚', stock: 14, description: 'Android smartwatch with rotating bezel. Great fitness tracking and long battery life.' },
    { id: 57, name: 'Garmin Fenix 7X', price: 'Rs.74,990.00', category: 'watches', image: '⌚', stock: 6, description: 'Sports watch with multitasking capabilities. GPS navigation and adventure-ready features.' },
    { id: 58, name: 'Fitbit Sense 2', price: 'Rs.17,999.00', category: 'watches', image: '⌚', stock: 0, description: 'Health-focused smartwatch. Comprehensive fitness and stress tracking.' },
    { id: 59, name: 'Noise ColorFit Pro', price: 'Rs.6,999.00', category: 'watches', image: '⌚', stock: 19, description: 'Affordable smartwatch with vibrant display. Good battery life and basic health tracking.' },
        ];
        displayAllProducts();
    }
}

let currentCategory = 'all';
let cart = [];
let isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';

// Initialize the page
document.addEventListener('DOMContentLoaded', () => {
    initializeProducts();
    setupEventListeners();
    setupLoginModal();
    setupCartIconClick();
    setupLogoClick();
    updateCartBadge();
    
    // Check if user is logged in and show/hide login button
    if (isLoggedIn) {
        const loginBtn = document.getElementById('loginBtn');
        if (loginBtn) {
            loginBtn.style.display = 'none';
            
            // Show logout button
            const logoutBtn = document.createElement('button');
            logoutBtn.className = 'logout-btn';
            logoutBtn.textContent = 'Logout';
            logoutBtn.id = 'logoutBtn';
            
            loginBtn.parentElement.appendChild(logoutBtn);
            
            logoutBtn.addEventListener('click', () => {
                isLoggedIn = false;
                localStorage.setItem('isLoggedIn', 'false');
                localStorage.removeItem('shopyCartCart');
                localStorage.removeItem('appliedDiscount');
                alert('Logged out successfully!');
                logoutBtn.remove();
                loginBtn.style.display = 'block';
                window.location.href = 'index.html';
            });
        }
    }
});

// Handle cart icon click
function setupCartIconClick() {
    const cartIcon = document.querySelector('.cart-icon-btn');
    if (cartIcon) {
        cartIcon.addEventListener('click', (e) => {
            if (!isLoggedIn) {
                e.preventDefault();
                alert('Please login first to access the cart!');
                document.getElementById('loginBtn').click();
            }
        });
    }
}

// Make ShopyCart logo clickable
function setupLogoClick() {
    const logo = document.querySelector('.logo');
    if (logo) {
        logo.style.cursor = 'pointer';
        logo.addEventListener('click', () => {
            window.location.href = 'index.html';
        });
    }
}

// Helper function to format price
function formatPrice(price) {
    if (typeof price === 'string') {
        return price; // Already formatted with Rs.
    } else {
        return 'Rs.' + parseFloat(price).toLocaleString('en-IN', {minimumFractionDigits: 2, maximumFractionDigits: 2});
    }
}

// Display all products with current category filter
function displayAllProducts() {
    showCategoryBanner(currentCategory);
    if (currentCategory === 'all') {
        displayProducts(products);
    } else {
        const filtered = products.filter(p => p.category === currentCategory);
        displayProducts(filtered);
    }
}

// Display products on the page
function displayProducts(productsToDisplay) {
    const grid = document.getElementById('productsGrid');
    grid.innerHTML = '';

    if (productsToDisplay.length === 0) {
        grid.innerHTML = '<div class="no-products">No products found</div>';
        return;
    }

    productsToDisplay.forEach(product => {
        const productCard = createProductCard(product);
        grid.appendChild(productCard);
    });
}

// Create a product card element
function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.id = `card-${product.id}`;
    card.style.cursor = 'pointer';
    
    // Check if image is a file path (contains / or file extension)
    const isImageFile = product.image && (product.image.includes('/') || product.image.includes('.'));
    const imageHTML = isImageFile 
        ? `<img src="${product.image}" alt="${product.name}" style="width: 100%; height: 100%; object-fit: cover;" />`
        : `<div style="font-size: 80px;">${product.image}</div>`;
    
    card.innerHTML = `
        <div class="product-image">
            ${imageHTML}
        </div>
        <div class="product-info">
            <div class="product-name">${product.name}</div>
            <div class="product-price">${formatPrice(product.price)}</div>
            <div class="product-controls">
                ${product.stock > 0 ? `<button class="add-to-cart-btn" id="btn-${product.id}" onclick="handleAddToCart(${product.id}); event.stopPropagation();">Add to Cart</button>` : `<button class="add-to-cart-btn" disabled style="opacity: 0.5; cursor: not-allowed;">Out of Stock</button>`}
            </div>
        </div>
    `;
    
    // Add click handler to show product details
    card.addEventListener('click', () => {
        showProductDetails(product);
    });
    
    return card;
}

// Show product details modal
function showProductDetails(product) {
    // Create or get modal
    let detailsModal = document.getElementById('productDetailsModal');
    if (!detailsModal) {
        detailsModal = document.createElement('div');
        detailsModal.id = 'productDetailsModal';
        detailsModal.className = 'modal hidden';
        document.body.appendChild(detailsModal);
    }
    
    const stockStatus = product.stock === 0 
        ? '<div class="stock-status out-of-stock">Oops! Out of Stock</div>'
        : `<div class="stock-status in-stock">Available: ${product.stock} units</div>`;
    
    // Check if image is a file path (contains / or file extension)
    const isImageFile = product.image && (product.image.includes('/') || product.image.includes('.'));
    
    detailsModal.innerHTML = `
        <div class="modal-content product-details-modal">
            <button class="close-modal-btn" onclick="closeProductDetails()">&times;</button>
            <div class="product-details-container">
                <div class="product-details-image">
                    ${isImageFile ? `<img src="${product.image}" alt="${product.name}" style="width: 100%; height: auto; max-height: 300px; object-fit: contain;" />` : `<div style="font-size: 150px;">${product.image}</div>`}
                </div>
                <div class="product-details-info">
                    <h2>${product.name}</h2>
                    <div class="product-details-price">${formatPrice(product.price)}</div>
                    <div class="product-details-description">
                        <h3>Description</h3>
                        <p>${product.description}</p>
                    </div>
                    ${stockStatus}
                    <div class="product-details-controls">
                        ${product.stock > 0 ? `
                            <div class="quantity-selector">
                                <button class="qty-decrease-btn">−</button>
                                <input type="number" id="productDetailQty" value="1" min="1" max="${product.stock}" />
                                <button class="qty-increase-btn" data-max-stock="${product.stock}">+</button>
                            </div>
                            <button class="add-to-cart-btn-large" onclick="addProductDetailToCart(${product.id})">Add to Cart</button>
                            <button class="go-to-cart-btn" onclick="addProductDetailAndGo(${product.id})">Go to Cart</button>
                        ` : ''}
                    </div>
                </div>
            </div>
        </div>
    `;
    
    detailsModal.classList.remove('hidden');
    
    // Add event listeners for quantity buttons
    const decreaseBtn = detailsModal.querySelector('.qty-decrease-btn');
    const increaseBtn = detailsModal.querySelector('.qty-increase-btn');
    const qtyInput = detailsModal.querySelector('#productDetailQty');
    
    if (decreaseBtn) {
        decreaseBtn.addEventListener('click', () => {
            const current = parseInt(qtyInput.value);
            if (current > 1) {
                qtyInput.value = current - 1;
            }
        });
    }
    
    if (increaseBtn) {
        increaseBtn.addEventListener('click', () => {
            const maxStock = parseInt(increaseBtn.getAttribute('data-max-stock'));
            const current = parseInt(qtyInput.value);
            if (current < maxStock) {
                qtyInput.value = current + 1;
            } else {
                alert('Item not available more! Maximum ' + maxStock + ' units available.');
            }
        });
    }
    
    // Close modal when clicking outside
    detailsModal.addEventListener('click', (e) => {
        if (e.target === detailsModal) {
            closeProductDetails();
        }
    });
}

// Close product details modal
function closeProductDetails() {
    const modal = document.getElementById('productDetailsModal');
    if (modal) {
        modal.classList.add('hidden');
    }
}

// Add from product details to cart
function addProductDetailToCart(productId) {
    if (!isLoggedIn) {
        alert('Please login first to add items to cart!');
        closeProductDetails();
        document.getElementById('loginBtn').click();
        return;
    }
    
    const product = products.find(p => p.id === productId);
    const quantity = parseInt(document.getElementById('productDetailQty').value) || 1;
    
    if (product && product.stock > 0) {
        let cart = JSON.parse(localStorage.getItem('shopyCartCart')) || [];
        const existingItem = cart.find(item => item.id === productId);
        
        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            cart.push({ ...product, quantity: quantity });
        }
        
        localStorage.setItem('shopyCartCart', JSON.stringify(cart));
        updateCartBadge();
        closeProductDetails();
        alert('Added to cart successfully!');
    }
}

// Add from product details and go to cart
function addProductDetailAndGo(productId) {
    if (!isLoggedIn) {
        alert('Please login first to proceed to cart!');
        closeProductDetails();
        return;
    }
    
    const product = products.find(p => p.id === productId);
    const quantity = parseInt(document.getElementById('productDetailQty').value) || 1;
    
    if (product && product.stock > 0) {
        let cart = JSON.parse(localStorage.getItem('shopyCartCart')) || [];
        const existingItem = cart.find(item => item.id === productId);
        
        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            cart.push({ ...product, quantity: quantity });
        }
        
        localStorage.setItem('shopyCartCart', JSON.stringify(cart));
        updateCartBadge();
        window.location.href = 'cart.html';
    }
}

// Category descriptions
const categoryDescriptions = {
    'all': { title: 'All Products', description: 'Browse our complete collection of electronics', isSpecial: false },
    'airpods': { 
        title: 'Premium Airpods', 
        description: 'Wireless Audio Experience', 
        isSpecial: true,
        hasImage: true,
        image: 'banner/airpods.png',
        promo: 'AUDIO COLLECTION',
        highlight: 'Premium Sound Quality',
        cta: 'Shop Now'
    },
    'camera': { 
        title: 'Professional Cameras', 
        description: 'Capture Every Moment', 
        isSpecial: true,
        promo: 'PHOTOGRAPHY GEAR',
        highlight: '4K & DSLR Collection',
        cta: 'Explore'
    },
    'earphones': { 
        title: 'High-Quality Earphones', 
        description: 'Pure Audio Experience', 
        isSpecial: true,
        promo: 'AUDIO PREMIUM',
        highlight: 'Crystal Clear Sound',
        cta: 'Shop Now'
    },
    'mobile': { 
        title: 'Mobile Phones', 
        description: 'Latest Smartphones', 
        isSpecial: true,
        hasImage: true,
        image: 'banner/img1_mobile.jpg',
        promo: 'MOBILE DEALS',
        highlight: 'Latest Technology',
        cta: 'Explore'
    },
    'mouse': { 
        title: 'Gaming & Office Mouse', 
        description: 'Precision Pointing Devices', 
        isSpecial: true,
        promo: 'MOUSE COLLECTION',
        highlight: 'Wireless & Wired',
        cta: 'Shop Now'
    },
    'printers': { 
        title: 'Smart Printers', 
        description: 'All-in-One Printing Solutions', 
        isSpecial: true,
        promo: 'OFFICE SOLUTIONS',
        highlight: 'Multi-Function Printers',
        cta: 'Explore'
    },
    'processor': { 
        title: 'High-Performance Processors', 
        description: 'Powerful Computing', 
        isSpecial: true,
        hasImage: true,
        image: 'banner/laptop.png',
        promo: 'COMPUTING POWER',
        highlight: 'Ultimate Performance',
        cta: 'Shop Now'
    },
    'refrigerator': { 
        title: 'Modern Refrigerators', 
        description: 'Smart Cooling Technology', 
        isSpecial: true,
        promo: 'HOME APPLIANCES',
        highlight: 'Energy Efficient',
        cta: 'Shop Now'
    },
    'speakers': { 
        title: 'Flash Sale', 
        description: 'Premium Wireless Speakers', 
        isSpecial: true,
        promo: 'EXCLUSIVE DEAL',
        highlight: 'Up to 40% OFF',
        cta: 'Shop Now'
    },
    'trimmers': { 
        title: 'Premium Trimmers', 
        description: 'Professional Grooming', 
        isSpecial: true,
        promo: 'GROOMING EXPERT',
        highlight: 'Precision Cutting',
        cta: 'Shop Now'
    },
    'tv': { 
        title: 'Smart Television', 
        description: 'Ultra HD Entertainment', 
        isSpecial: true,
        promo: 'TV COLLECTION',
        highlight: '4K & OLED Display',
        cta: 'Explore'
    },
    'watches': { 
        title: 'Smart Watches', 
        description: 'Wearable Technology', 
        isSpecial: true,
        hasImage: true,
        image: 'banner/img5.webp',
        promo: 'PREMIUM COLLECTION',
        highlight: 'Latest Smart Watches',
        cta: 'Explore'
    }
};

// Show category banner
function showCategoryBanner(category) {
    const banner = document.getElementById('categoryBanner');
    const categoryInfo = categoryDescriptions[category] || categoryDescriptions['all'];
    
    if (categoryInfo.isSpecial) {
        if (categoryInfo.hasImage) {
            // Banner with image (like watches)
            banner.innerHTML = `
                <div class="banner-with-image" style="background-image: url('${categoryInfo.image}');">
                    <div class="banner-overlay"></div>
                    <div class="image-banner-content">
                        <div class="banner-label-image">${categoryInfo.promo}</div>
                        <h2>${categoryInfo.title}</h2>
                        <p>${categoryInfo.highlight}</p>
                        <button class="explore-btn" onclick="document.querySelector('[data-category=${category}]').click();">${categoryInfo.cta}</button>
                    </div>
                </div>
            `;
            banner.classList.add('image-banner');
        } else {
            // Special banner for speakers (no image)
            banner.innerHTML = `
                <div class="banner-label">${categoryInfo.promo}</div>
                <div class="special-banner-content">
                    <div class="promo-text">
                        <p class="promo-label">${categoryInfo.description}</p>
                        <h2>${categoryInfo.title}</h2>
                        <p class="highlight-offer">${categoryInfo.highlight}</p>
                        <button class="shop-now-btn" onclick="document.querySelector('[data-category=${category}]').click();">${categoryInfo.cta}</button>
                    </div>
                </div>
            `;
            banner.classList.add('special-banner');
            banner.classList.remove('image-banner');
        }
    } else {
        // Regular banner
        banner.innerHTML = `
            <div class="banner-content">
                <h2>${categoryInfo.title}</h2>
                <p>${categoryInfo.description}</p>
            </div>
        `;
        banner.classList.remove('special-banner');
        banner.classList.remove('image-banner');
    }
    
    banner.style.display = 'block';
}

// Setup event listeners
function setupEventListeners() {
    // Category buttons
    const categoryBtns = document.querySelectorAll('.category-btn');
    categoryBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            categoryBtns.forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            currentCategory = e.target.dataset.category;
            showCategoryBanner(currentCategory);
            filterProducts();
        });
    });

    // Search functionality
    const searchInput = document.getElementById('searchInput');
    searchInput.addEventListener('input', (e) => {
        const searchTerm = e.target.value;
        filterProducts(searchTerm);
    });
    
    // Clear search when escape key is pressed
    searchInput.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            searchInput.value = '';
            filterProducts('');
        }
    });
}

// Filter products based on category and search
function filterProducts(searchTerm = '') {
    let filtered = products;

    // Filter by category
    if (currentCategory !== 'all') {
        filtered = filtered.filter(p => p.category === currentCategory);
    }

    // Filter by search term
    if (searchTerm.trim()) {
        filtered = filtered.filter(p => 
            p.name.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }

    displayProducts(filtered);
}

// Add product to cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (product) {
        // Get existing cart from localStorage
        let cart = JSON.parse(localStorage.getItem('shopyCartCart')) || [];
        
        const existingItem = cart.find(item => item.id === productId);
        
        if (existingItem) {
            existingItem.quantity++;
        } else {
            cart.push({ ...product, quantity: 1 });
        }
        
        // Save to localStorage
        localStorage.setItem('shopyCartCart', JSON.stringify(cart));
        
        // Update cart badge
        updateCartBadge();
        
        // Show notification
        showCartNotification(product.name);
    }
}

// Handle initial Add to Cart click
function handleAddToCart(productId) {
    if (!isLoggedIn) {
        alert('Please login first to add items to cart!');
        return;
    }

    const product = products.find(p => p.id === productId);
    
    // Add to cart
    let cart = JSON.parse(localStorage.getItem('shopyCartCart')) || [];
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    
    localStorage.setItem('shopyCartCart', JSON.stringify(cart));
    updateCartBadge();
    
    // Replace button with quantity controls
    const controlsDiv = document.querySelector(`#card-${productId} .product-controls`);
    controlsDiv.innerHTML = `
        <div class="quantity-selector">
            <button class="qty-btn minus-btn" onclick="decreaseQty(${productId})">−</button>
            <span class="qty-display" id="qty-${productId}">1</span>
            <button class="qty-btn plus-btn" onclick="increaseQty(${productId})">+</button>
        </div>
        <button class="go-to-cart-product-btn" onclick="addToCartAndGo(${productId})">Go to Cart</button>
    `;
    
    // Show notification
    showCartNotification(product.name);
}

// Increase quantity for product
function increaseQty(productId) {
    if (!productQuantities[productId]) {
        productQuantities[productId] = 1;
    }
    productQuantities[productId]++;
    document.getElementById(`qty-${productId}`).textContent = productQuantities[productId];
}

// Decrease quantity for product
function decreaseQty(productId) {
    if (productQuantities[productId] && productQuantities[productId] > 1) {
        productQuantities[productId]--;
        document.getElementById(`qty-${productId}`).textContent = productQuantities[productId];
    }
}

// Add to cart with selected quantity and go to cart
function addToCartAndGo(productId) {
    if (!isLoggedIn) {
        alert('Please login first to proceed to cart!');
        return;
    }

    const product = products.find(p => p.id === productId);
    const quantity = productQuantities[productId] || 1;
    
    if (product) {
        // Get existing cart from localStorage
        let cart = JSON.parse(localStorage.getItem('shopyCartCart')) || [];
        
        const existingItem = cart.find(item => item.id === productId);
        
        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            cart.push({ ...product, quantity: quantity });
        }
        
        // Save to localStorage
        localStorage.setItem('shopyCartCart', JSON.stringify(cart));
        
        // Update cart badge and redirect
        updateCartBadge();
        window.location.href = 'cart.html';
    }
}

// Update cart badge count
function updateCartBadge() {
    const cart = JSON.parse(localStorage.getItem('shopyCartCart')) || [];
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const badge = document.getElementById('cartBadge');
    if (badge) {
        badge.textContent = totalItems;
        badge.style.display = totalItems > 0 ? 'flex' : 'none';
    }
}

// Show cart notification
function showCartNotification(productName) {
    // Remove existing notification if any
    const existing = document.getElementById('cartNotification');
    if (existing) {
        existing.remove();
    }

    // Create notification
    const notification = document.createElement('div');
    notification.id = 'cartNotification';
    notification.className = 'cart-notification';
    notification.innerHTML = `
        <div class="notification-content">
            <p><strong>${productName}</strong> added to cart!</p>
            <a href="cart.html" class="go-to-cart-btn">Go to Cart</a>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    // Auto-remove after 5 seconds
    setTimeout(() => {
        notification.remove();
    }, 5000);
}

// Setup Login Modal
function setupLoginModal() {
    const loginBtn = document.getElementById('loginBtn');
    const credentialsModal = document.getElementById('credentialsModal');
    const loginModal = document.getElementById('loginModal');
    const closeCredentialsBtn = document.getElementById('closeCredentials');
    const loginForm = document.getElementById('loginForm');

    // Show credentials modal on login click
    loginBtn.addEventListener('click', () => {
        credentialsModal.classList.remove('hidden');
    });

    // Close credentials modal on overlay click
    credentialsModal.addEventListener('click', (e) => {
        if (e.target === credentialsModal) {
            credentialsModal.classList.add('hidden');
        }
    });

    // Close credentials modal and show login form
    closeCredentialsBtn.addEventListener('click', () => {
        credentialsModal.classList.add('hidden');
        loginModal.classList.remove('hidden');
    });

    // Close login modal on overlay click
    loginModal.addEventListener('click', (e) => {
        if (e.target === loginModal) {
            loginModal.classList.add('hidden');
        }
    });

    // Handle login form submission
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;

        // Check credentials
        if (email === 'admin@gmail.com' && password === 'admin') {
            isLoggedIn = true;
            localStorage.setItem('isLoggedIn', 'true');
            alert('Login successful!');
            loginModal.classList.add('hidden');
            
            // Replace login button with logout button
            loginBtn.style.display = 'none';
            
            // Create logout button
            const logoutBtn = document.createElement('button');
            logoutBtn.className = 'logout-btn';
            logoutBtn.textContent = 'Logout';
            logoutBtn.id = 'logoutBtn';
            
            // Add logout button to header actions
            loginBtn.parentElement.appendChild(logoutBtn);
            
            // Handle logout
            logoutBtn.addEventListener('click', () => {
                isLoggedIn = false;
                localStorage.setItem('isLoggedIn', 'false');
                localStorage.removeItem('shopyCartCart');
                localStorage.removeItem('appliedDiscount');
                alert('Logged out successfully!');
                logoutBtn.remove();
                loginBtn.style.display = 'block';
                
                // Clear form
                document.getElementById('email').value = '';
                document.getElementById('password').value = '';
                
                // Redirect to home
                window.location.href = 'index.html';
            });
        } else {
            alert('Invalid email or password!');
            document.getElementById('email').value = '';
            document.getElementById('password').value = '';
        }
    });
}
