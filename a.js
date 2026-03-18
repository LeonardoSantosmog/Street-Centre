// ========== LOADING CINEMÁTICO ==========
const loading = document.getElementById('loading');
const loadingBar = document.getElementById('loadingBar');
const loadingPercent = document.getElementById('loadingPercent');
const canvas = document.getElementById('loadingCanvas');
const ctx = canvas.getContext('2d');

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

let particles = [];
class Particle {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 1;
        this.speedY = Math.random() * 0.5 + 0.2;
        this.opacity = Math.random() * 0.5 + 0.3;
    }
    update() {
        this.y -= this.speedY;
        if (this.y < 0) {
            this.y = canvas.height;
            this.x = Math.random() * canvas.width;
        }
    }
    draw() {
        ctx.fillStyle = `rgba(255,85,0,${this.opacity})`;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

for (let i = 0; i < 100; i++) {
    particles.push(new Particle());
}

function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
        p.update();
        p.draw();
    });
    requestAnimationFrame(animateParticles);
}
animateParticles();

let progress = 0;
const interval = setInterval(() => {
    progress += Math.random() * 15 + 2;
    if (progress >= 100) {
        progress = 100;
        clearInterval(interval);
        setTimeout(() => {
            loading.classList.add('hide');
            document.body.style.overflow = 'auto';
        }, 600);
    }
    loadingBar.style.width = progress + '%';
    loadingPercent.textContent = Math.floor(progress) + '%';
}, 120);

// ========== VARIÁVEIS GLOBAIS ==========
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let currentUser = JSON.parse(localStorage.getItem('currentUser')) || null;
let orders = JSON.parse(localStorage.getItem('orders')) || [];
let shippingPrice = 0;

// ========== ELEMENTOS ==========
const header = document.getElementById('header');
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');
const cartIcon = document.getElementById('cartIcon');
const cartModal = document.getElementById('cartModal');
const cartClose = document.getElementById('cartClose');
const cartItems = document.getElementById('cartItems');
const cartSubtotal = document.getElementById('cartSubtotal');
const cartShipping = document.getElementById('cartShipping');
const cartTotal = document.getElementById('cartTotal');
const cartCount = document.getElementById('cartCount');
const clearCartBtn = document.getElementById('clearCartBtn');
const calcShipping = document.getElementById('calcShipping');
const cepInput = document.getElementById('cepInput');
const shippingResult = document.getElementById('shippingResult');
const checkoutBtn = document.getElementById('checkoutBtn');
const toastContainer = document.getElementById('toastContainer');
const backBtn = document.getElementById('backToTop');

// Elementos de Login
const userIcon = document.getElementById('userIcon');
const loginModal = document.getElementById('loginModal');
const loginClose = document.getElementById('loginClose');
const loginTab = document.getElementById('loginTab');
const registerTab = document.getElementById('registerTab');
const loginForm = document.getElementById('loginForm');
const registerForm = document.getElementById('registerForm');
const loginMessage = document.getElementById('loginMessage');

// Elementos de Perfil
const profileModal = document.getElementById('profileModal');
const profileClose = document.getElementById('profileClose');
const profileInfo = document.getElementById('profileInfo');
const profileOrders = document.getElementById('profileOrders');
const logoutBtn = document.getElementById('logoutBtn');

// Elementos de Checkout
const checkoutModal = document.getElementById('checkoutModal');
const checkoutClose = document.getElementById('checkoutClose');
const checkoutSummary = document.getElementById('checkoutSummary');
const finalizePurchase = document.getElementById('finalizePurchase');
const checkoutMessage = document.getElementById('checkoutMessage');

// ========== DADOS DOS PRODUTOS ==========
const produtos = [
    {
        id: 1,
        nome: "New Balance 9060",
        preco: 1299.99,
        parcelas: "12x R$ 108,33",
        imagem: "https://droper-lapse.us-southeast-1.linodeobjects.com/20260306120713537-314.webp",
        badge: "hype"
    },
    {
        id: 2,
        nome: "Salomon XT-6",
        preco: 2200.00,
        parcelas: "12x R$ 183,33",
        imagem: "https://droper-lapse.us-southeast-1.linodeobjects.com/20260304123752227-180.webp",
        badge: "exclusivo"
    },
    {
        id: 3,
        nome: "Air Jordan 6 Retro",
        preco: 2189.00,
        parcelas: "12x R$ 182,41",
        imagem: "https://droper-lapse.us-southeast-1.linodeobjects.com/20260121204121563-109.webp",
        badge: "limited"
    },
    {
        id: 4,
        nome: "Nike Mind 001",
        preco: 1530.00,
        parcelas: "12x R$ 127,50",
        imagem: "https://droper-lapse.us-southeast-1.linodeobjects.com/2025122318245553-926.webp",
        badge: "new"
    }
];

const lancamentos = [
    { nome: "Brasil 2006", data: "15/04/2025", cor: "verde & amarelo" },
    { nome: "Salomon XT-6", data: "22/04/2025", cor: "all white" },
    { nome: "Nike Dunk Low", data: "05/05/2025", cor: "salesman" },
    { nome: "Asics Gel-1130", data: "12/05/2025", cor: "red/black" }
];

// ========== FUNÇÕES DE AUTENTICAÇÃO ==========
function checkAuth() {
    if (currentUser) {
        userIcon.innerHTML = '<i class="fa-solid fa-circle-user"></i>';
    } else {
        userIcon.innerHTML = '<i class="fa-regular fa-circle-user"></i>';
    }
}

function updateProfileModal() {
    if (!currentUser) return;
    
    profileInfo.innerHTML = `
        <h3>${currentUser.name}</h3>
        <p>${currentUser.email}</p>
        <p>membro desde ${new Date(currentUser.date).toLocaleDateString()}</p>
    `;
    
    // Pedidos do usuário
    const userOrders = orders.filter(o => o.userId === currentUser.id);
    
    if (userOrders.length === 0) {
        profileOrders.innerHTML = '<p class="text-center">nenhum pedido ainda</p>';
    } else {
        profileOrders.innerHTML = userOrders.map(order => `
            <div class="profile-order-item">
                <div><strong>pedido #${order.id}</strong></div>
                <div>${new Date(order.date).toLocaleDateString()}</div>
                <div>total: R$ ${order.total.toFixed(2)}</div>
                <div>status: <span style="color: var(--orange);">${order.status}</span></div>
            </div>
        `).join('');
    }
}

// ========== FUNÇÕES DO CARRINHO ==========
function addToCart(id, nome, preco, imagem) {
    if (!currentUser) {
        showToast('🔒 faça login para comprar');
        loginModal.classList.add('active');
        return;
    }
    
    const existing = cart.find(item => item.id === id);
    
    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({
            id,
            nome,
            preco,
            imagem,
            quantity: 1
        });
    }
    
    saveCart();
    updateCartUI();
    showToast(`🛒 ${nome} adicionado ao carrinho`);
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    saveCart();
    updateCartUI();
    showToast('🗑️ item removido');
}

function updateQuantity(id, newQty) {
    if (newQty < 1) {
        removeFromCart(id);
        return;
    }
    
    const item = cart.find(item => item.id === id);
    if (item) {
        item.quantity = newQty;
        saveCart();
        updateCartUI();
    }
}

function clearCart() {
    if (cart.length === 0) {
        showToast('carrinho já está vazio');
        return;
    }
    cart = [];
    shippingPrice = 0;
    saveCart();
    updateCartUI();
    showToast('🧹 carrinho limpo');
}

function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

function calculateSubtotal() {
    return cart.reduce((total, item) => total + (item.preco * item.quantity), 0);
}

function calculateTotal() {
    return calculateSubtotal() + shippingPrice;
}

function updateCartUI() {
    // Atualizar contador
    const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);
    cartCount.textContent = totalItems;
    
    // Atualizar modal
    if (cartItems) {
        if (cart.length === 0) {
            cartItems.innerHTML = '<div class="cart-empty text-center">seu carrinho está vazio</div>';
        } else {
            cartItems.innerHTML = cart.map(item => `
                <div class="cart-item">
                    <img src="${item.imagem}" alt="${item.nome}" class="cart-item-img">
                    <div class="cart-item-info">
                        <div class="cart-item-title">${item.nome}</div>
                        <div class="cart-item-price">R$ ${item.preco.toFixed(2)}</div>
                        <div class="cart-item-actions">
                            <button class="cart-item-remove" onclick="updateQuantity(${item.id}, ${item.quantity - 1})">
                                <i class="fa-solid fa-minus"></i>
                            </button>
                            <span class="cart-item-qty">${item.quantity}</span>
                            <button class="cart-item-remove" onclick="updateQuantity(${item.id}, ${item.quantity + 1})">
                                <i class="fa-solid fa-plus"></i>
                            </button>
                            <button class="cart-item-remove" onclick="removeFromCart(${item.id})">
                                <i class="fa-solid fa-trash"></i>
                            </button>
                        </div>
                    </div>
                </div>
            `).join('');
        }
    }
    
    // Atualizar totais
    const subtotal = calculateSubtotal();
    const total = calculateTotal();
    
    if (cartSubtotal) cartSubtotal.textContent = `R$ ${subtotal.toFixed(2)}`;
    if (cartShipping) cartShipping.textContent = shippingPrice > 0 ? `R$ ${shippingPrice.toFixed(2)}` : 'R$ 0,00';
    if (cartTotal) cartTotal.textContent = `R$ ${total.toFixed(2)}`;
}

// ========== FUNÇÕES DE FRETE ==========
function calculateShipping(cep) {
    // Simulação de cálculo de frete
    const cepClean = cep.replace(/\D/g, '');
    
    if (cepClean.length !== 8) {
        showToast('❌ CEP inválido');
        return;
    }
    
    // Simula diferentes valores por região
    const firstDigit = parseInt(cepClean[0]);
    let price = 0;
    
    if (firstDigit <= 3) {
        price = 25.90;
    } else if (firstDigit <= 6) {
        price = 35.90;
    } else {
        price = 45.90;
    }
    
    shippingPrice = price;
    shippingResult.textContent = `frete: R$ ${price.toFixed(2)} (7 dias úteis)`;
    updateCartUI();
    showToast('🚚 frete calculado');
}

// ========== FUNÇÕES DE CHECKOUT ==========
function openCheckout() {
    if (!currentUser) {
        showToast('🔒 faça login para finalizar');
        loginModal.classList.add('active');
        cartModal.classList.remove('active');
        return;
    }
    
    if (cart.length === 0) {
        showToast('carrinho vazio');
        return;
    }
    
    // Resumo do pedido
    const subtotal = calculateSubtotal();
    const total = calculateTotal();
    
    checkoutSummary.innerHTML = `
        <h3>resumo do pedido</h3>
        ${cart.map(item => `
            <div class="checkout-summary-item">
                <span>${item.nome} (${item.quantity}x)</span>
                <span>R$ ${(item.preco * item.quantity).toFixed(2)}</span>
            </div>
        `).join('')}
        <div class="checkout-summary-item">
            <span>frete</span>
            <span>R$ ${shippingPrice.toFixed(2)}</span>
        </div>
        <div class="checkout-summary-total">
            <span>total</span>
            <span>R$ ${total.toFixed(2)}</span>
        </div>
    `;
    
    cartModal.classList.remove('active');
    checkoutModal.classList.add('active');
}

function finalizeOrder() {
    if (!currentUser) return;
    
    // Criar pedido
    const order = {
        id: Date.now(),
        userId: currentUser.id,
        date: new Date().toISOString(),
        items: [...cart],
        subtotal: calculateSubtotal(),
        shipping: shippingPrice,
        total: calculateTotal(),
        status: 'aprovado',
        payment: document.querySelector('input[name="payment"]:checked').id
    };
    
    orders.push(order);
    localStorage.setItem('orders', JSON.stringify(orders));
    
    // Limpar carrinho
    cart = [];
    shippingPrice = 0;
    saveCart();
    updateCartUI();
    
    // Fechar modais
    checkoutModal.classList.remove('active');
    
    showToast('🎉 pedido realizado com sucesso!');
}

// ========== TOAST ==========
function showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    toastContainer.appendChild(toast);
    
    setTimeout(() => {
        toast.style.animation = 'slideOutDown 0.3s ease';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// ========== RENDER CARDS ==========
function renderCards() {
    const grid = document.getElementById('cardGrid');
    if (!grid) return;
    
    grid.innerHTML = produtos.map(prod => `
        <div class="card">
            <div class="card-image">
                <img src="${prod.imagem}" alt="${prod.nome}" loading="lazy">
                <span class="card-badge">${prod.badge}</span>
            </div>
            <div class="card-content">
                <h3>${prod.nome}</h3>
                <div class="card-price">R$ ${prod.preco.toFixed(2)}</div>
                <div class="card-installment">ou ${prod.parcelas}</div>
                <button class="card-btn" onclick="addToCart(${prod.id}, '${prod.nome}', ${prod.preco}, '${prod.imagem}')">
                    <i class="fa-solid fa-cart-plus"></i> adicionar
                </button>
            </div>
        </div>
    `).join('');
}

// ========== RENDER LANÇAMENTOS ==========
function renderLancamentos() {
    const grid = document.getElementById('lancamentosGrid');
    if (!grid) return;
    
    grid.innerHTML = lancamentos.map(item => `
        <div class="lancamento-item">
            <span class="lancamento-data">📅 ${item.data}</span>
            <h3>${item.nome}</h3>
            <p class="lancamento-cor">${item.cor}</p>
            <button class="lancamento-btn" onclick="showToast('🔔 lembrete ativado para ${item.nome}')">
                <i class="fa-regular fa-bell"></i> lembrar
            </button>
        </div>
    `).join('');
}

// ========== EVENT LISTENERS ==========
// Header scroll
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
    
    if (window.scrollY > 600) {
        backBtn.classList.add('visible');
    } else {
        backBtn.classList.remove('visible');
    }
});

// Menu mobile
menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    menuToggle.classList.toggle('active');
});

// Fechar menu ao clicar em link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        menuToggle.classList.remove('active');
    });
});

// Login/Perfil
userIcon.addEventListener('click', () => {
    if (currentUser) {
        updateProfileModal();
        profileModal.classList.add('active');
    } else {
        loginModal.classList.add('active');
    }
});

// Fechar modais
loginClose.addEventListener('click', () => loginModal.classList.remove('active'));
profileClose.addEventListener('click', () => profileModal.classList.remove('active'));
checkoutClose.addEventListener('click', () => checkoutModal.classList.remove('active'));

// Tabs de login
loginTab.addEventListener('click', () => {
    loginTab.classList.add('active');
    registerTab.classList.remove('active');
    loginForm.classList.add('active');
    registerForm.classList.remove('active');
});

registerTab.addEventListener('click', () => {
    registerTab.classList.add('active');
    loginTab.classList.remove('active');
    registerForm.classList.add('active');
    loginForm.classList.remove('active');
});

// Login form
loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
        currentUser = user;
        localStorage.setItem('currentUser', JSON.stringify(user));
        loginModal.classList.remove('active');
        checkAuth();
        showToast(`👋 bem-vindo, ${user.name}`);
    } else {
        loginMessage.textContent = '❌ e-mail ou senha inválidos';
        loginMessage.style.color = '#ff5500';
        setTimeout(() => loginMessage.textContent = '', 3000);
    }
});

// Register form
registerForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('registerName').value;
    const email = document.getElementById('registerEmail').value;
    const password = document.getElementById('registerPassword').value;
    
    if (password.length < 6) {
        loginMessage.textContent = '❌ senha deve ter no mínimo 6 caracteres';
        loginMessage.style.color = '#ff5500';
        return;
    }
    
    const users = JSON.parse(localStorage.getItem('users')) || [];
    
    if (users.some(u => u.email === email)) {
        loginMessage.textContent = '❌ e-mail já cadastrado';
        loginMessage.style.color = '#ff5500';
        return;
    }
    
    const newUser = {
        id: Date.now(),
        name,
        email,
        password,
        date: new Date().toISOString()
    };
    
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    
    currentUser = newUser;
    localStorage.setItem('currentUser', JSON.stringify(newUser));
    
    loginModal.classList.remove('active');
    checkAuth();
    showToast('✅ cadastro realizado com sucesso!');
});

// Logout
logoutBtn.addEventListener('click', () => {
    currentUser = null;
    localStorage.removeItem('currentUser');
    profileModal.classList.remove('active');
    checkAuth();
    showToast('👋 até logo!');
});

// Carrinho
cartIcon.addEventListener('click', () => {
    cartModal.classList.add('active');
});

cartClose.addEventListener('click', () => {
    cartModal.classList.remove('active');
});

// Fechar modal ao clicar fora
cartModal.addEventListener('click', (e) => {
    if (e.target === cartModal) {
        cartModal.classList.remove('active');
    }
});

loginModal.addEventListener('click', (e) => {
    if (e.target === loginModal) {
        loginModal.classList.remove('active');
    }
});

profileModal.addEventListener('click', (e) => {
    if (e.target === profileModal) {
        profileModal.classList.remove('active');
    }
});

checkoutModal.addEventListener('click', (e) => {
    if (e.target === checkoutModal) {
        checkoutModal.classList.remove('active');
    }
});

// Calcular frete
calcShipping.addEventListener('click', () => {
    calculateShipping(cepInput.value);
});

cepInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        calculateShipping(cepInput.value);
    }
});

// Clear cart
clearCartBtn.addEventListener('click', clearCart);

// Checkout
checkoutBtn.addEventListener('click', openCheckout);

// Finalizar compra
finalizePurchase.addEventListener('click', finalizeOrder);

// Back to top
backBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Newsletter
const form = document.getElementById('newsletterForm');
const emailInput = document.getElementById('emailInput');
const formMessage = document.getElementById('formMessage');

form.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = emailInput.value.trim();
    if (email && email.includes('@') && email.includes('.')) {
        formMessage.textContent = '✉️ obrigado! você está dentro.';
        formMessage.style.color = '#4caf50';
        emailInput.value = '';
        localStorage.setItem('newsletter', email);
    } else {
        formMessage.textContent = '❌ e-mail inválido.';
        formMessage.style.color = '#ff5500';
    }
    setTimeout(() => formMessage.textContent = '', 4000);
});

// ========== ATIVAR LINK NO SCROLL ==========
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= sectionTop - 150) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// ========== ANIMAÇÃO DOS NÚMEROS ==========
const stats = document.querySelectorAll('.stat-number');
let animated = false;

window.addEventListener('scroll', () => {
    if (animated) return;
    const statsSection = document.querySelector('.stats');
    if (!statsSection) return;
    
    const rect = statsSection.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
        animated = true;
        stats.forEach(stat => {
            const target = stat.dataset.count;
            let count = 0;
            const update = setInterval(() => {
                if (target.includes('k')) {
                    count += 120;
                    if (count >= 10000) {
                        stat.textContent = '10k+';
                        clearInterval(update);
                    } else {
                        stat.textContent = count + '+';
                    }
                } else {
                    count += Math.ceil(target / 40);
                    if (count >= target) {
                        stat.textContent = target + '+';
                        clearInterval(update);
                    } else {
                        stat.textContent = count + '+';
                    }
                }
            }, 20);
        });
    }
});

// ========== ROLAGEM SUAVE ==========
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// ========== FALLBACK DE IMAGENS ==========
document.querySelectorAll('img').forEach(img => {
    img.addEventListener('error', function() {
        this.src = 'https://via.placeholder.com/600x400?text=street+image';
    });
});

// ========== INICIALIZAÇÃO ==========
document.addEventListener('DOMContentLoaded', () => {
    document.body.style.overflow = 'hidden';
    renderCards();
    renderLancamentos();
    updateCartUI();
    checkAuth();
    
    // Tornar funções globais para os botões
    window.addToCart = addToCart;
    window.removeFromCart = removeFromCart;
    window.updateQuantity = updateQuantity;
    window.showToast = showToast;
    
    // Formatar CEP
    cepInput.addEventListener('input', (e) => {
        let value = e.target.value.replace(/\D/g, '');
        if (value.length > 5) {
            value = value.substring(0, 5) + '-' + value.substring(5, 8);
        }
        e.target.value = value;
    });
});