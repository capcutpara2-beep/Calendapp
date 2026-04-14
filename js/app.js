// ===== Product Data =====
const products = [
    {
        id: 1,
        name: "Smartphone Pro Max",
        category: "eletronicos",
        categoryLabel: "Eletronicos",
        price: 4299.90,
        oldPrice: 5499.90,
        badge: "sale",
        badgeText: "-22%",
        rating: 4.8,
        reviews: 342,
        color: "#6C5CE7",
        emoji: "📱",
        description: "O smartphone mais avancado do mercado com camera de 108MP, tela AMOLED de 6.7 polegadas e bateria de longa duracao. Processador de ultima geracao para performance maxima.",
        specs: { "Tela": "6.7\" AMOLED", "Camera": "108MP", "Bateria": "5000mAh", "RAM": "12GB", "Armazenamento": "256GB" }
    },
    {
        id: 2,
        name: "Notebook UltraSlim",
        category: "eletronicos",
        categoryLabel: "Eletronicos",
        price: 6799.90,
        oldPrice: 7999.90,
        badge: "sale",
        badgeText: "-15%",
        rating: 4.9,
        reviews: 189,
        color: "#0984E3",
        emoji: "💻",
        description: "Notebook ultrafino com tela de 14 polegadas, processador de ultima geracao e SSD rapido. Perfeito para trabalho e entretenimento.",
        specs: { "Tela": "14\" IPS Full HD", "Processador": "Intel i7 13th Gen", "RAM": "16GB", "SSD": "512GB", "Bateria": "12 horas" }
    },
    {
        id: 3,
        name: "Fone Bluetooth Premium",
        category: "eletronicos",
        categoryLabel: "Eletronicos",
        price: 349.90,
        oldPrice: 499.90,
        badge: "sale",
        badgeText: "-30%",
        rating: 4.7,
        reviews: 567,
        color: "#00CEC9",
        emoji: "🎧",
        description: "Fone de ouvido bluetooth com cancelamento de ruido ativo, som Hi-Fi e bateria de ate 40 horas. Conforto premium para uso prolongado.",
        specs: { "Tipo": "Over-ear", "Bluetooth": "5.3", "Bateria": "40 horas", "Driver": "40mm", "ANC": "Sim" }
    },
    {
        id: 4,
        name: "Smartwatch Fitness",
        category: "eletronicos",
        categoryLabel: "Eletronicos",
        price: 899.90,
        oldPrice: null,
        badge: "new",
        badgeText: "Novo",
        rating: 4.6,
        reviews: 234,
        color: "#E17055",
        emoji: "⌚",
        description: "Smartwatch com monitor cardiaco, GPS integrado, resistente a agua e mais de 100 modos de exercicio. Acompanhe sua saude no pulso.",
        specs: { "Tela": "1.4\" AMOLED", "Bateria": "7 dias", "GPS": "Integrado", "Resistencia": "5ATM", "Sensores": "SpO2, FC" }
    },
    {
        id: 5,
        name: "Jaqueta Premium Couro",
        category: "moda",
        categoryLabel: "Moda",
        price: 599.90,
        oldPrice: 899.90,
        badge: "sale",
        badgeText: "-33%",
        rating: 4.5,
        reviews: 123,
        color: "#2D3436",
        emoji: "🧥",
        description: "Jaqueta de couro sintetico premium com forro termico. Design classico e atemporal, perfeita para todas as estacoes.",
        specs: { "Material": "Couro Sintetico", "Forro": "Termico", "Tamanhos": "P ao GG", "Cor": "Preto", "Lavagem": "A seco" }
    },
    {
        id: 6,
        name: "Tenis Running Pro",
        category: "esportes",
        categoryLabel: "Esportes",
        price: 449.90,
        oldPrice: 599.90,
        badge: "sale",
        badgeText: "-25%",
        rating: 4.8,
        reviews: 456,
        color: "#00B894",
        emoji: "👟",
        description: "Tenis de corrida com tecnologia de amortecimento avancada, solado em borracha de alta durabilidade e design aerodinamico.",
        specs: { "Material": "Mesh respiravel", "Solado": "Borracha", "Amortecimento": "Gel", "Peso": "280g", "Drop": "8mm" }
    },
    {
        id: 7,
        name: "Luminaria Moderna LED",
        category: "casa",
        categoryLabel: "Casa & Decoracao",
        price: 189.90,
        oldPrice: null,
        badge: "new",
        badgeText: "Novo",
        rating: 4.4,
        reviews: 89,
        color: "#FDCB6E",
        emoji: "💡",
        description: "Luminaria de mesa com LED ajustavel, 3 temperaturas de cor e controle touch. Design minimalista que combina com qualquer ambiente.",
        specs: { "Potencia": "12W", "Cores": "3 temperaturas", "Controle": "Touch", "Material": "Aluminio", "Altura": "45cm" }
    },
    {
        id: 8,
        name: "Mochila Urban Tech",
        category: "moda",
        categoryLabel: "Moda",
        price: 279.90,
        oldPrice: 349.90,
        badge: "sale",
        badgeText: "-20%",
        rating: 4.6,
        reviews: 312,
        color: "#636E72",
        emoji: "🎒",
        description: "Mochila resistente a agua com compartimento para notebook de ate 15.6\", porta USB integrada e design ergonomico.",
        specs: { "Capacidade": "30L", "Notebook": "Ate 15.6\"", "Material": "Nylon 600D", "USB": "Integrada", "Peso": "0.8kg" }
    },
    {
        id: 9,
        name: "Cadeira Gamer Elite",
        category: "casa",
        categoryLabel: "Casa & Decoracao",
        price: 1299.90,
        oldPrice: 1799.90,
        badge: "sale",
        badgeText: "-28%",
        rating: 4.7,
        reviews: 201,
        color: "#D63031",
        emoji: "🪑",
        description: "Cadeira gamer ergonomica com encosto reclinavel ate 180 graus, apoio de braco 4D, almofadas lombar e cervical inclusas.",
        specs: { "Reclinacao": "Ate 180°", "Apoio": "4D", "Peso Max": "150kg", "Material": "PU Premium", "Rodizios": "Silicone" }
    },
    {
        id: 10,
        name: "Kit Halteres Ajustaveis",
        category: "esportes",
        categoryLabel: "Esportes",
        price: 399.90,
        oldPrice: null,
        badge: "new",
        badgeText: "Novo",
        rating: 4.5,
        reviews: 78,
        color: "#74B9FF",
        emoji: "🏋️",
        description: "Kit de halteres ajustaveis de 2kg a 24kg cada. Sistema de troca rapida de peso, ideal para treinos em casa.",
        specs: { "Peso": "2-24kg cada", "Material": "Ferro fundido", "Acabamento": "Emborrachado", "Troca": "Rapida", "Pares": "1 par" }
    },
    {
        id: 11,
        name: "Vestido Elegante",
        category: "moda",
        categoryLabel: "Moda",
        price: 329.90,
        oldPrice: 449.90,
        badge: "sale",
        badgeText: "-27%",
        rating: 4.6,
        reviews: 167,
        color: "#E84393",
        emoji: "👗",
        description: "Vestido elegante em tecido fluido com corte A-line. Perfeito para ocasioes especiais e eventos formais.",
        specs: { "Tecido": "Viscose", "Corte": "A-line", "Comprimento": "Midi", "Tamanhos": "PP ao GG", "Lavagem": "Maquina" }
    },
    {
        id: 12,
        name: "Caixa de Som Portatil",
        category: "eletronicos",
        categoryLabel: "Eletronicos",
        price: 259.90,
        oldPrice: 349.90,
        badge: "sale",
        badgeText: "-26%",
        rating: 4.5,
        reviews: 289,
        color: "#A29BFE",
        emoji: "🔊",
        description: "Caixa de som bluetooth portatil a prova d'agua com som 360 graus. Bateria de ate 20 horas e design compacto.",
        specs: { "Potencia": "30W", "Bluetooth": "5.2", "Bateria": "20 horas", "Protecao": "IP67", "Peso": "650g" }
    }
];

// ===== Cart State =====
let cart = JSON.parse(localStorage.getItem('shopmax_cart')) || [];

// ===== DOM Ready =====
document.addEventListener('DOMContentLoaded', () => {
    updateCartCount();
    initHeader();
    initSearch();
    initNewsletter();

    if (document.getElementById('productsGrid')) {
        renderProducts(products);
    }
    if (document.getElementById('cartItemsList')) {
        renderCart();
    }
    if (document.getElementById('checkoutItems')) {
        renderCheckout();
    }
    if (document.getElementById('productDetail')) {
        renderProductDetail();
    }
});

// ===== Header =====
function initHeader() {
    const header = document.querySelector('.header');
    const menuToggle = document.getElementById('menuToggle');
    const nav = document.getElementById('nav');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            nav.classList.toggle('active');
            menuToggle.classList.toggle('active');
        });
    }

    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            nav.classList.remove('active');
            menuToggle?.classList.remove('active');
        });
    });
}

// ===== Search =====
function initSearch() {
    const searchBtn = document.getElementById('searchBtn');
    const searchOverlay = document.getElementById('searchOverlay');
    const searchClose = document.getElementById('searchClose');
    const searchInput = document.getElementById('searchInput');
    const searchResults = document.getElementById('searchResults');

    if (!searchBtn) return;

    searchBtn.addEventListener('click', () => {
        searchOverlay.classList.add('active');
        setTimeout(() => searchInput.focus(), 300);
    });

    searchClose.addEventListener('click', () => {
        searchOverlay.classList.remove('active');
        searchInput.value = '';
        searchResults.innerHTML = '';
    });

    searchOverlay.addEventListener('click', (e) => {
        if (e.target === searchOverlay) {
            searchOverlay.classList.remove('active');
            searchInput.value = '';
            searchResults.innerHTML = '';
        }
    });

    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase().trim();
        if (query.length < 2) {
            searchResults.innerHTML = '';
            return;
        }

        const results = products.filter(p =>
            p.name.toLowerCase().includes(query) ||
            p.categoryLabel.toLowerCase().includes(query) ||
            p.description.toLowerCase().includes(query)
        );

        searchResults.innerHTML = results.map(p => `
            <a href="product.html?id=${p.id}" class="search-result-item">
                <div class="result-color" style="background: ${p.color}40; display: flex; align-items: center; justify-content: center; font-size: 1.5rem;">${p.emoji}</div>
                <div class="result-info">
                    <div class="result-name">${p.name}</div>
                    <div class="result-price">R$ ${p.price.toFixed(2).replace('.', ',')}</div>
                </div>
            </a>
        `).join('');

        if (results.length === 0) {
            searchResults.innerHTML = '<p style="color: var(--gray-3); text-align: center; padding: 20px;">Nenhum produto encontrado</p>';
        }
    });
}

// ===== Newsletter =====
function initNewsletter() {
    const form = document.getElementById('newsletterForm');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        showToast('E-mail cadastrado com sucesso! 🎉');
        form.reset();
    });
}

// ===== Products Rendering =====
function renderProducts(productList) {
    const grid = document.getElementById('productsGrid');
    if (!grid) return;

    grid.innerHTML = productList.map((p, index) => `
        <div class="product-card" data-category="${p.category}" style="animation-delay: ${index * 0.1}s">
            <div class="product-image">
                <div class="product-image-bg" style="background: ${p.color}20;">
                    ${p.emoji}
                </div>
                ${p.badge ? `<span class="product-badge ${p.badge}">${p.badgeText}</span>` : ''}
                <button class="product-wishlist" onclick="toggleWishlist(this)" aria-label="Favoritar">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
                </button>
            </div>
            <div class="product-info">
                <span class="product-category">${p.categoryLabel}</span>
                <a href="product.html?id=${p.id}" class="product-name">${p.name}</a>
                <div class="product-rating">
                    <span class="stars">${getStars(p.rating)}</span>
                    <span class="rating-count">(${p.reviews})</span>
                </div>
                <div class="product-footer">
                    <div class="product-price">
                        <span class="price-current">R$ ${p.price.toFixed(2).replace('.', ',')}</span>
                        ${p.oldPrice ? `<span class="price-old">R$ ${p.oldPrice.toFixed(2).replace('.', ',')}</span>` : ''}
                    </div>
                    <button class="add-to-cart" onclick="addToCart(${p.id})" aria-label="Adicionar ao carrinho">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// ===== Filter Products =====
function filterProducts(category) {
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.filter === category);
    });

    const filtered = category === 'all'
        ? products
        : products.filter(p => p.category === category);

    renderProducts(filtered);
}

function filterByCategory(category) {
    const productsSection = document.getElementById('products');
    if (productsSection) {
        productsSection.scrollIntoView({ behavior: 'smooth' });
        setTimeout(() => filterProducts(category), 300);
    }
}

// ===== Cart Functions =====
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ id: productId, quantity: 1 });
    }

    saveCart();
    updateCartCount();
    showToast(`${product.name} adicionado ao carrinho!`);
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartCount();
    renderCart();
}

function updateQuantity(productId, delta) {
    const item = cart.find(item => item.id === productId);
    if (!item) return;

    item.quantity += delta;
    if (item.quantity <= 0) {
        removeFromCart(productId);
        return;
    }

    saveCart();
    updateCartCount();
    renderCart();
}

function saveCart() {
    localStorage.setItem('shopmax_cart', JSON.stringify(cart));
}

function updateCartCount() {
    const countEls = document.querySelectorAll('#cartCount');
    const total = cart.reduce((sum, item) => sum + item.quantity, 0);
    countEls.forEach(el => el.textContent = total);
}

function getCartTotal() {
    return cart.reduce((sum, item) => {
        const product = products.find(p => p.id === item.id);
        return sum + (product ? product.price * item.quantity : 0);
    }, 0);
}

// ===== Render Cart Page =====
function renderCart() {
    const cartList = document.getElementById('cartItemsList');
    const summarySection = document.getElementById('cartSummary');
    if (!cartList) return;

    if (cart.length === 0) {
        cartList.innerHTML = `
            <div class="cart-empty">
                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
                <h3>Seu carrinho esta vazio</h3>
                <p>Adicione produtos incriveis ao seu carrinho!</p>
                <a href="index.html" class="btn btn-primary">Continuar Comprando</a>
            </div>
        `;
        if (summarySection) summarySection.style.display = 'none';
        return;
    }

    if (summarySection) summarySection.style.display = 'block';

    cartList.innerHTML = cart.map(item => {
        const product = products.find(p => p.id === item.id);
        if (!product) return '';
        return `
            <div class="cart-item">
                <div class="cart-item-image" style="background: ${product.color}20;">
                    ${product.emoji}
                </div>
                <div class="cart-item-details">
                    <div>
                        <div class="cart-item-name">${product.name}</div>
                        <div class="cart-item-category">${product.categoryLabel}</div>
                    </div>
                    <div class="cart-item-actions">
                        <div class="quantity-control">
                            <button class="quantity-btn" onclick="updateQuantity(${product.id}, -1)">-</button>
                            <span class="quantity-value">${item.quantity}</span>
                            <button class="quantity-btn" onclick="updateQuantity(${product.id}, 1)">+</button>
                        </div>
                        <span class="cart-item-price">R$ ${(product.price * item.quantity).toFixed(2).replace('.', ',')}</span>
                        <button class="cart-item-remove" onclick="removeFromCart(${product.id})" aria-label="Remover">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
                        </button>
                    </div>
                </div>
            </div>
        `;
    }).join('');

    updateCartSummary();
}

function updateCartSummary() {
    const subtotal = getCartTotal();
    const shipping = subtotal >= 199 ? 0 : 29.90;
    const total = subtotal + shipping;

    const subtotalEl = document.getElementById('subtotal');
    const shippingEl = document.getElementById('shipping');
    const totalEl = document.getElementById('total');

    if (subtotalEl) subtotalEl.textContent = `R$ ${subtotal.toFixed(2).replace('.', ',')}`;
    if (shippingEl) {
        shippingEl.textContent = shipping === 0 ? 'Gratis' : `R$ ${shipping.toFixed(2).replace('.', ',')}`;
        shippingEl.classList.toggle('free', shipping === 0);
    }
    if (totalEl) totalEl.textContent = `R$ ${total.toFixed(2).replace('.', ',')}`;
}

// ===== Render Checkout =====
function renderCheckout() {
    const checkoutItems = document.getElementById('checkoutItems');
    if (!checkoutItems) return;

    if (cart.length === 0) {
        window.location.href = 'cart.html';
        return;
    }

    checkoutItems.innerHTML = cart.map(item => {
        const product = products.find(p => p.id === item.id);
        if (!product) return '';
        return `
            <div class="summary-row">
                <span class="summary-label">${product.name} x${item.quantity}</span>
                <span class="summary-value">R$ ${(product.price * item.quantity).toFixed(2).replace('.', ',')}</span>
            </div>
        `;
    }).join('');

    const subtotal = getCartTotal();
    const shipping = subtotal >= 199 ? 0 : 29.90;
    const total = subtotal + shipping;

    document.getElementById('checkoutSubtotal').textContent = `R$ ${subtotal.toFixed(2).replace('.', ',')}`;
    const shippingEl = document.getElementById('checkoutShipping');
    shippingEl.textContent = shipping === 0 ? 'Gratis' : `R$ ${shipping.toFixed(2).replace('.', ',')}`;
    shippingEl.classList.toggle('free', shipping === 0);
    document.getElementById('checkoutTotal').textContent = `R$ ${total.toFixed(2).replace('.', ',')}`;
}

function processCheckout(e) {
    e.preventDefault();

    const form = e.target;
    const formData = new FormData(form);
    const name = formData.get('name');

    if (!name) {
        showToast('Por favor, preencha todos os campos obrigatorios.');
        return;
    }

    cart = [];
    saveCart();
    updateCartCount();

    document.getElementById('checkoutFormSection').style.display = 'none';
    document.getElementById('checkoutSummarySection').style.display = 'none';

    const success = document.getElementById('checkoutSuccess');
    success.style.display = 'block';

    const orderNumber = Math.floor(Math.random() * 900000) + 100000;
    document.getElementById('orderNumber').textContent = `#${orderNumber}`;
}

// ===== Render Product Detail =====
function renderProductDetail() {
    const container = document.getElementById('productDetail');
    if (!container) return;

    const params = new URLSearchParams(window.location.search);
    const productId = parseInt(params.get('id'));
    const product = products.find(p => p.id === productId);

    if (!product) {
        container.innerHTML = '<p style="text-align:center;padding:60px;">Produto nao encontrado.</p>';
        return;
    }

    document.title = `${product.name} - ShopMax`;

    container.innerHTML = `
        <div class="product-detail">
            <div class="product-gallery">
                <div class="product-gallery-main" style="background: ${product.color}15;">
                    ${product.emoji}
                </div>
            </div>
            <div class="product-detail-info">
                <span class="product-category">${product.categoryLabel}</span>
                <h1>${product.name}</h1>
                <div class="product-rating">
                    <span class="stars">${getStars(product.rating)}</span>
                    <span class="rating-count">${product.rating} (${product.reviews} avaliacoes)</span>
                </div>
                <div class="product-detail-price">
                    <span class="price-current">R$ ${product.price.toFixed(2).replace('.', ',')}</span>
                    ${product.oldPrice ? `<span class="price-old">R$ ${product.oldPrice.toFixed(2).replace('.', ',')}</span>` : ''}
                </div>
                <p class="product-description">${product.description}</p>
                <div class="product-detail-actions">
                    <div class="quantity-control" id="detailQuantity">
                        <button class="quantity-btn" onclick="changeDetailQty(-1)">-</button>
                        <span class="quantity-value" id="detailQtyValue">1</span>
                        <button class="quantity-btn" onclick="changeDetailQty(1)">+</button>
                    </div>
                    <button class="btn btn-primary btn-lg" onclick="addToCartDetail(${product.id})" style="flex:1;">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
                        Adicionar ao Carrinho
                    </button>
                </div>
                <div class="product-specs">
                    <h3>Especificacoes</h3>
                    ${Object.entries(product.specs).map(([key, val]) => `
                        <div class="spec-row">
                            <span class="spec-label">${key}</span>
                            <span class="spec-value">${val}</span>
                        </div>
                    `).join('')}
                </div>
            </div>
        </div>
    `;
}

let detailQty = 1;

function changeDetailQty(delta) {
    detailQty = Math.max(1, detailQty + delta);
    document.getElementById('detailQtyValue').textContent = detailQty;
}

function addToCartDetail(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
        existingItem.quantity += detailQty;
    } else {
        cart.push({ id: productId, quantity: detailQty });
    }

    saveCart();
    updateCartCount();
    showToast(`${product.name} (${detailQty}x) adicionado ao carrinho!`);
    detailQty = 1;
    document.getElementById('detailQtyValue').textContent = 1;
}

// ===== Utility Functions =====
function getStars(rating) {
    const full = Math.floor(rating);
    const half = rating % 1 >= 0.5 ? 1 : 0;
    const empty = 5 - full - half;
    return '★'.repeat(full) + (half ? '½' : '') + '☆'.repeat(empty);
}

function toggleWishlist(btn) {
    btn.classList.toggle('active');
    if (btn.classList.contains('active')) {
        showToast('Produto adicionado aos favoritos! ❤️');
    } else {
        showToast('Produto removido dos favoritos');
    }
}

function showToast(message) {
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toastMessage');
    if (!toast || !toastMessage) return;

    toastMessage.textContent = message;
    toast.classList.add('show');

    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

function formatCurrency(value) {
    return `R$ ${value.toFixed(2).replace('.', ',')}`;
}
