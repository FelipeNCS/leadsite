// ==========================================
// APP LOGIC - LEAD WEBSITE (SHARED SCRIPT)
// ==========================================

// Mock Product Database (used in Minecraft Shop)
const products = [
    { id: 1, name: "LEAD Anti-Cheat Pro", category: "seguranca", price: 89.90, desc: "Proteção completa de nível corporativo contra qualquer tipo de trapaça ou hack." },
    { id: 2, name: "Plugin Lobby VIP", category: "lobby", price: 29.90, desc: "Hub interativo com efeitos visuais incríveis, pets, gadgets e cosméticos para seus jogadores." },
    { id: 3, name: "Plugin Economia Global", category: "economia", price: 39.90, desc: "Sistema financeiro completo com suporte a banco, juros, transações offline e loja integrada." },
    { id: 4, name: "VIP Systems Ultimate", category: "vips", price: 49.90, desc: "Gerenciamento completo de cargos VIP, ativação automática via chaves e painel no jogo." },
    { id: 5, name: "Plugin Protect Spawn", category: "seguranca", price: 19.90, desc: "Proteja sua área de renascimento contra explosões, construções não autorizadas e PVP." },
    { id: 6, name: "Lobby Selector Menu", category: "lobby", price: 14.90, desc: "Menu elegante em GUI para seleção rápida de servidores secundários ou minigames." }
];

// Shopping Cart State (Pre-seeded with 2 items to match the user's mockup image)
let cart = [
    { id: 1, name: "LEAD Anti-Cheat Pro", price: 89.90 },
    { id: 2, name: "Plugin Lobby VIP", price: 29.90 }
];

// DOM Elements
const body = document.body;
const themeToggleBtn = document.getElementById('theme-toggle');
const sunIcon = themeToggleBtn ? themeToggleBtn.querySelector('.sun-icon') : null;
const moonIcon = themeToggleBtn ? themeToggleBtn.querySelector('.moon-icon') : null;
const navbar = document.getElementById('navbar');
const mobileToggle = document.getElementById('mobile-toggle');
const navMenu = document.getElementById('nav-menu');
const searchInput = document.getElementById('search-input');
const searchResults = document.getElementById('search-results');
const cartToggleBtn = document.getElementById('cart-toggle-btn');
const closeCartBtn = document.getElementById('close-cart-btn');
const cartSidebar = document.getElementById('cart-sidebar');
const cartOverlay = document.getElementById('cart-overlay');
const cartItemsContainer = document.getElementById('cart-items-container');
const cartSubtotal = document.getElementById('cart-subtotal');
const cartBadgeCount = document.getElementById('cart-badge-count');
const productsGrid = document.getElementById('products-grid');
const filterTabs = document.querySelectorAll('.filter-tab');
const loginModalBtn = document.getElementById('login-modal-btn');
const loginModal = document.getElementById('login-modal');
const closeModalBtn = document.getElementById('close-modal-btn');
const btnNossosProdutos = document.getElementById('btn-nossos-produtos');
const orcamentoForm = document.getElementById('orcamento-form');

// ==========================================
// 1. THEME TOGGLING (Dark/Light)
// ==========================================
function initTheme() {
    const savedTheme = localStorage.getItem('theme') || 'dark-theme';
    body.className = savedTheme;
    updateThemeIcons(savedTheme);
}

function updateThemeIcons(theme) {
    if (!sunIcon || !moonIcon) return;
    
    if (theme === 'light-theme') {
        sunIcon.style.display = 'none';
        moonIcon.style.display = 'block';
        themeToggleBtn.style.color = '#ffffff'; 
    } else {
        sunIcon.style.display = 'none';
        moonIcon.style.display = 'block';
        themeToggleBtn.style.color = 'rgba(255, 255, 255, 0.7)';
    }
}

if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
        if (body.classList.contains('light-theme')) {
            body.classList.remove('light-theme');
            body.classList.add('dark-theme');
            localStorage.setItem('theme', 'dark-theme');
            updateThemeIcons('dark-theme');
        } else {
            body.classList.remove('dark-theme');
            body.classList.add('light-theme');
            localStorage.setItem('theme', 'light-theme');
            updateThemeIcons('light-theme');
        }
    });
}

// ==========================================
// 2. STICKY HEADER & MOBILE NAVIGATION
// ==========================================
window.addEventListener('scroll', () => {
    if (navbar) {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }
});

if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        mobileToggle.classList.toggle('active');
    });
}

// Close menu when clicking links on mobile
document.querySelectorAll('.nav-link, .dropdown-item').forEach(link => {
    link.addEventListener('click', () => {
        if (navMenu) navMenu.classList.remove('active');
        if (mobileToggle) mobileToggle.classList.remove('active');
    });
});

// ==========================================
// 3. PRODUCT SHOWCASE & FILTERING (Minecraft page)
// ==========================================
function renderProducts(categoryFilter = 'all') {
    if (!productsGrid) return;
    
    productsGrid.innerHTML = '';
    const filtered = categoryFilter === 'all' 
        ? products 
        : products.filter(p => p.category === categoryFilter);

    filtered.forEach(p => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <div class="product-img-wrapper">
                <span class="product-tag">${p.category}</span>
                <svg viewBox="0 0 24 24" width="64" height="64" stroke="currentColor" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round">
                    <polygon points="12 2 2 7 12 12 22 7 12 2"></polygon>
                    <polyline points="2 17 12 22 22 17"></polyline>
                    <polyline points="2 12 12 17 22 12"></polyline>
                </svg>
            </div>
            <div class="product-card-body">
                <h4 class="product-title">${p.name}</h4>
                <p class="product-desc">${p.desc}</p>
                <div class="product-card-footer">
                    <div class="product-price">
                        <span class="price-label">A partir de</span>
                        <span class="price-value">R$ ${p.price.toFixed(2).replace('.', ',')}</span>
                    </div>
                    <button class="add-to-cart-btn" onclick="addToCart(${p.id})" title="Adicionar ao carrinho">
                        <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round">
                            <line x1="12" y1="5" x2="12" y2="19"></line>
                            <line x1="5" y1="12" x2="19" y2="12"></line>
                        </svg>
                    </button>
                </div>
            </div>
        `;
        productsGrid.appendChild(card);
    });
}

window.filterCategory = function(category) {
    renderProducts(category);
    
    filterTabs.forEach(tab => {
        if (tab.getAttribute('data-filter') === category) {
            tab.classList.add('active');
        } else {
            tab.classList.remove('active');
        }
    });
};

filterTabs.forEach(tab => {
    tab.addEventListener('click', () => {
        const filter = tab.getAttribute('data-filter');
        window.filterCategory(filter);
    });
});

// ==========================================
// 4. CART FUNCTIONALITY (Minecraft page)
// ==========================================
function updateCartUI() {
    if (!cartBadgeCount || !cartItemsContainer || !cartSubtotal) return;
    
    cartBadgeCount.textContent = cart.length;
    
    cartItemsContainer.innerHTML = '';
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div style="text-align: center; color: var(--text-muted); margin-top: 40px;">
                <svg viewBox="0 0 24 24" width="48" height="48" stroke="currentColor" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round" style="margin-bottom: 12px;">
                    <circle cx="9" cy="21" r="1"></circle>
                    <circle cx="20" cy="21" r="1"></circle>
                    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
                </svg>
                <p>Seu carrinho está vazio.</p>
            </div>
        `;
    } else {
        cart.forEach((item, index) => {
            const itemEl = document.createElement('div');
            itemEl.className = 'cart-item';
            itemEl.innerHTML = `
                <div class="cart-item-info">
                    <h5 class="cart-item-title">${item.name}</h5>
                    <span class="cart-item-price">R$ ${item.price.toFixed(2).replace('.', ',')}</span>
                </div>
                <button class="remove-item-btn" onclick="removeFromCart(${index})" title="Remover item">
                    <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round">
                        <polyline points="3 6 5 6 21 6"></polyline>
                        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                    </svg>
                </button>
            `;
            cartItemsContainer.appendChild(itemEl);
        });
    }
    
    const subtotal = cart.reduce((acc, item) => acc + item.price, 0);
    cartSubtotal.textContent = `R$ ${subtotal.toFixed(2).replace('.', ',')}`;
}

window.addToCart = function(productId) {
    const product = products.find(p => p.id === productId);
    if (product) {
        cart.push({ ...product });
        updateCartUI();
        openCart();
    }
};

window.removeFromCart = function(index) {
    cart.splice(index, 1);
    updateCartUI();
};

function openCart() {
    if (cartSidebar && cartOverlay) {
        cartSidebar.classList.add('active');
        cartOverlay.classList.add('active');
    }
}

function closeCart() {
    if (cartSidebar && cartOverlay) {
        cartSidebar.classList.remove('active');
        cartOverlay.classList.remove('active');
    }
}

if (cartToggleBtn) cartToggleBtn.addEventListener('click', openCart);
if (closeCartBtn) closeCartBtn.addEventListener('click', closeCart);
if (cartOverlay) cartOverlay.addEventListener('click', closeCart);

const checkoutBtn = document.getElementById('checkout-btn');
if (checkoutBtn) {
    checkoutBtn.addEventListener('click', () => {
        if (cart.length === 0) {
            alert('Adicione itens ao carrinho primeiro!');
            return;
        }
        alert('Compra finalizada com sucesso! (Simulação)');
        cart = [];
        updateCartUI();
        closeCart();
    });
}

if (btnNossosProdutos) {
    btnNossosProdutos.addEventListener('click', (e) => {
        window.filterCategory('all');
    });
}

// ==========================================
// 5. SEARCH BOX FILTERING
// ==========================================
if (searchInput && searchResults) {
    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase().trim();
        if (!query) {
            searchResults.classList.remove('active');
            return;
        }
        
        const matches = products.filter(p => p.name.toLowerCase().includes(query) || p.desc.toLowerCase().includes(query));
        
        if (matches.length > 0) {
            searchResults.innerHTML = '';
            matches.forEach(p => {
                const item = document.createElement('a');
                item.href = '#showcase';
                item.className = 'search-result-item';
                item.innerHTML = `
                    <div style="font-weight: 600;">${p.name}</div>
                    <div style="font-size: 0.75rem; color: var(--text-muted);">R$ ${p.price.toFixed(2).replace('.', ',')}</div>
                `;
                item.addEventListener('click', () => {
                    searchResults.classList.remove('active');
                    searchInput.value = p.name;
                    window.filterCategory(p.category);
                });
                searchResults.appendChild(item);
            });
            searchResults.classList.add('active');
        } else {
            searchResults.innerHTML = '<div style="padding: 12px; color: var(--text-muted); font-size: 0.85rem; text-align: center;">Nenhum produto encontrado.</div>';
            searchResults.classList.add('active');
        }
    });

    document.addEventListener('click', (e) => {
        if (!e.target.closest('.search-box')) {
            searchResults.classList.remove('active');
        }
    });
}

// ==========================================
// 6. CLIENT AREA MODAL
// ==========================================
if (loginModalBtn && loginModal && closeModalBtn) {
    loginModalBtn.addEventListener('click', () => {
        loginModal.classList.add('active');
    });

    closeModalBtn.addEventListener('click', () => {
        loginModal.classList.remove('active');
    });

    loginModal.addEventListener('click', (e) => {
        if (e.target === loginModal) {
            loginModal.classList.remove('active');
        }
    });
}

// ==========================================
// 7. STATS PROGRESSIVE COUNTUP ANIMATION
// ==========================================
function startCountUp(el) {
    const target = parseInt(el.getAttribute('data-target'));
    const duration = 2000;
    const frameRate = 1000 / 60;
    const totalFrames = Math.round(duration / frameRate);
    let frame = 0;
    
    const countInterval = setInterval(() => {
        frame++;
        const progress = frame / totalFrames;
        const currentCount = Math.round(target * progress);
        const formatted = currentCount.toLocaleString('pt-BR');
        el.textContent = `+${formatted}`;
        
        if (frame === totalFrames) {
            clearInterval(countInterval);
            el.textContent = `+${target.toLocaleString('pt-BR')}`;
        }
    }, frameRate);
}

const statsSection = document.getElementById('stats-section');
const statNumbers = document.querySelectorAll('.stat-number[data-target]');

if (statsSection && statNumbers.length > 0) {
    const observerOptions = { root: null, threshold: 0.1 };
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                statNumbers.forEach(num => startCountUp(num));
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    observer.observe(statsSection);
}

// ==========================================
// 8. HOME PAGE BUDGET FORM & HELPER
// ==========================================
window.selectCategoryForm = function(categoryVal) {
    const categorySelect = document.getElementById('orc-category');
    const descTextarea = document.getElementById('orc-desc');
    
    if (categorySelect) {
        categorySelect.value = categoryVal;
    }
    
    if (descTextarea) {
        if (categoryVal === 'site') {
            descTextarea.value = "Gostaria de criar um site institucional/profissional. Preciso de funcionalidades de...";
        } else if (categoryVal === 'site-dropship') {
            descTextarea.value = "Gostaria de criar um site voltado para e-commerce e dropshipping. Preciso de integração de produtos, gateway de pagamento e...";
        } else if (categoryVal === 'sistema') {
            descTextarea.value = "Gostaria de desenvolver um sistema/programa sob medida. Minha ideia consiste em...";
        }
    }
};

if (orcamentoForm) {
    orcamentoForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('orc-name').value;
        const email = document.getElementById('orc-email').value;
        const phone = document.getElementById('orc-phone').value;
        const category = document.getElementById('orc-category').value;
        const desc = document.getElementById('orc-desc').value;
        
        // Show simulated success message
        alert(`Obrigado, ${name}! Recebemos seu pedido de orçamento para a categoria [${category.toUpperCase()}]. Entraremos em contato pelo e-mail: ${email} ou WhatsApp: ${phone} em breve.`);
        
        // Reset form
        orcamentoForm.reset();
    });
}



// ==========================================
// 9. HERO ILLUSTRATION SLIDESHOW
// ==========================================
function initHeroSlideshow() {
    const slideshow = document.getElementById('hero-slideshow');
    if (!slideshow) return;

    const images = slideshow.querySelectorAll('.slideshow-img');
    const slides = document.querySelectorAll('.hero-content .hero-slide');
    let currentIndex = 0;
    const totalImages = images.length;
    let intervalId = null;

    function showImage(index) {
        currentIndex = (index + totalImages) % totalImages;
        
        // Update slideshow illustration image
        images.forEach(img => img.classList.remove('active'));
        if (images[currentIndex]) {
            images[currentIndex].classList.add('active');
        }

        // Update corresponding text slide
        slides.forEach(slide => slide.classList.remove('active'));
        if (slides[currentIndex]) {
            slides[currentIndex].classList.add('active');
        }
    }

    function nextImage() {
        showImage(currentIndex + 1);
    }

    function startSlideshow() {
        if (intervalId) clearInterval(intervalId);
        intervalId = setInterval(nextImage, 8000); // 8 seconds
    }

    // Start immediately
    startSlideshow();
}

// ==========================================
// INITIALIZATION
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    renderProducts();
    updateCartUI();
    initHeroSlideshow();
});

