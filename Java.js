// ============================================
// 🛒 TECHSTORE - DISTRIBUIDORA JOSUE
// Script principal con carrito y validaciones
// ============================================

// --- TRADUCCIONES ---
const translations = {
  es: {
    title: "Distribuidora Josue",
    home: "Inicio",
    offers: "Ofertas",
    support: "Soporte",
    welcome: "¡Bienvenido a Distribuidora Josue!",
    intro: "Encuentra los mejores productos tecnológicos al mejor precio.",
    "offers-title": "🔥 Ofertas Especiales",
    "support-title": "¿Necesitas ayuda?",
    "contact-info": "Contáctanos por los siguientes medios:",
    phone: "Teléfono:",
    email: "Correo:",
    social: "Redes sociales:",
    "contact-form": "Formulario de contacto",
    send: "Enviar",
    cart: "🛒 Carrito",
    "cart-title": "🛒 Carrito de Compras",
    "cart-empty": "Tu carrito está vacío",
    "continue-shopping": "Continuar comprando",
    subtotal: "Subtotal:",
    tax: "Impuestos (15%):",
    total: "Total:",
    checkout: "Proceder al pago",
    "checkout-title": "Finalizar Compra",
    "label-name": "Nombre completo *",
    "label-email": "Correo electrónico *",
    "label-phone": "Teléfono *",
    "label-address": "Dirección de entrega *",
    "label-payment": "Método de pago *",
    "select-payment": "Seleccione...",
    "payment-cash": "Efectivo",
    "payment-card": "Tarjeta",
    "payment-transfer": "Transferencia",
    "accept-terms": "Acepto los términos y condiciones *",
    "confirm-purchase": "Confirmar Compra",
    cancel: "Cancelar",
    close: "Cerrar",
    "purchase-success": "¡Compra realizada con éxito!",
    "purchase-success-msg": "Gracias por tu compra. Te hemos enviado un correo con los detalles.",
    "order-number": "Número de orden:",
    rights: "Distribuidora Josue - Todos los derechos reservados. Desarrollado por: Nancy Fuentes, Justin Salmerón, Irvin Benítez, Gerardo Vigil y Alexis Arebalo",
    "add-to-cart": "Añadir al carrito",
    "remove": "Eliminar",
    "quantity": "Cantidad",
    "max-quantity": "Cantidad máxima alcanzada",
    "min-quantity": "Cantidad mínima es 1",
    "cart-updated": "Carrito actualizado",
    "item-added": "añadido al carrito ✓",
    "item-removed": "eliminado del carrito",
    "invalid-name": "Nombre inválido (3-50 caracteres, solo letras)",
    "invalid-email": "Correo electrónico inválido",
    "invalid-phone": "Teléfono inválido (8 dígitos)",
    "invalid-address": "Dirección requerida (mínimo 10 caracteres)",
    "select-payment-method": "Seleccione un método de pago",
    "accept-terms-error": "Debe aceptar los términos y condiciones",
    "empty-cart-error": "El carrito está vacío",
    "validation-error": "Por favor corrige los errores del formulario",
    "stock-error": "No hay suficiente stock disponible"
  },
  en: {
    title: "Distribuidora Josue",
    home: "Home",
    offers: "Offers",
    support: "Support",
    welcome: "Welcome to Distribuidora Josue!",
    intro: "Find the best tech products at the best prices.",
    "offers-title": "🔥 Special Offers",
    "support-title": "Need help?",
    "contact-info": "Contact us through the following channels:",
    phone: "Phone:",
    email: "Email:",
    social: "Social media:",
    "contact-form": "Contact Form",
    send: "Send",
    cart: "🛒 Cart",
    "cart-title": "🛒 Shopping Cart",
    "cart-empty": "Your cart is empty",
    "continue-shopping": "Continue shopping",
    subtotal: "Subtotal:",
    tax: "Tax (15%):",
    total: "Total:",
    checkout: "Proceed to checkout",
    "checkout-title": "Complete Purchase",
    "label-name": "Full name *",
    "label-email": "Email *",
    "label-phone": "Phone *",
    "label-address": "Delivery address *",
    "label-payment": "Payment method *",
    "select-payment": "Select...",
    "payment-cash": "Cash",
    "payment-card": "Card",
    "payment-transfer": "Transfer",
    "accept-terms": "I accept the terms and conditions *",
    "confirm-purchase": "Confirm Purchase",
    cancel: "Cancel",
    close: "Close",
    "purchase-success": "Purchase completed successfully!",
    "purchase-success-msg": "Thank you for your purchase. We've sent you an email with the details.",
    "order-number": "Order number:",
    rights: "Distribuidora Josue - All rights reserved. Developed by: Cristian Cruz, Nancy Fuentes, Justin Salmerón, Irvin Benítez, Gerardo Vigil and Alexis Arboleda",
    "add-to-cart": "Add to cart",
    "remove": "Remove",
    "quantity": "Quantity",
    "max-quantity": "Maximum quantity reached",
    "min-quantity": "Minimum quantity is 1",
    "cart-updated": "Cart updated",
    "item-added": "added to cart ✓",
    "item-removed": "removed from cart",
    "invalid-name": "Invalid name (3-50 characters, letters only)",
    "invalid-email": "Invalid email address",
    "invalid-phone": "Invalid phone (8 digits required)",
    "invalid-address": "Address required (minimum 10 characters)",
    "select-payment-method": "Select a payment method",
    "accept-terms-error": "You must accept the terms and conditions",
    "empty-cart-error": "Cart is empty",
    "validation-error": "Please correct the form errors",
    "stock-error": "Not enough stock available"
  }
};

// --- PRODUCTOS CON IMÁGENES Y STOCK ---
const products = [
  {
    id: 1,
    name: { es: "Laptop Gamer RTX", en: "Gaming Laptop RTX" },
    price: 1200,
    desc: { es: "Potente laptop para gaming con RTX 4070, 16GB RAM", en: "Powerful gaming laptop with RTX 4070, 16GB RAM" },
    img: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=400&h=300&fit=crop",
    stock: 10
  },
  {
    id: 2,
    name: { es: "Auriculares Bluetooth", en: "Bluetooth Headphones" },
    price: 80,
    desc: { es: "Sonido envolvente y cancelación de ruido activa", en: "Immersive sound with active noise cancellation" },
    img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop",
    stock: 25
  },
  {
    id: 3,
    name: { es: "Smartphone 5G Pro", en: "5G Smartphone Pro" },
    price: 650,
    desc: { es: "Cámara de 108MP y batería de 5000mAh", en: "108MP camera and 5000mAh battery" },
    img: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=300&fit=crop",
    stock: 15
  },
  {
    id: 4,
    name: { es: "Tablet Pro 12\"", en: "Pro Tablet 12\"" },
    price: 400,
    desc: { es: "Pantalla retina y lápiz incluido", en: "Retina display with included stylus" },
    img: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400&h=300&fit=crop",
    stock: 20
  },
  {
    id: 5,
    name: { es: "Smartwatch Ultra", en: "Smartwatch Ultra" },
    price: 200,
    desc: { es: "Monitoreo de salud y notificaciones inteligentes", en: "Health monitoring and smart notifications" },
    img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=300&fit=crop",
    stock: 30
  },
  {
    id: 6,
    name: { es: "Teclado Mecánico RGB", en: "Mechanical RGB Keyboard" },
    price: 90,
    desc: { es: "Switches azules y retroiluminación RGB personalizable", en: "Blue switches with customizable RGB backlight" },
    img: "https://images.unsplash.com/photo-1595225476474-875642b3dc27?w=400&h=300&fit=crop",
    stock: 40
  },
  {
    id: 7,
    name: { es: "Monitor 4K 27\"", en: "4K Monitor 27\"" },
    price: 350,
    desc: { es: "60Hz, 27 pulgadas, ideal para diseño gráfico", en: "60Hz, 27-inch, ideal for graphic design" },
    img: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400&h=300&fit=crop",
    stock: 12
  },
  {
    id: 8,
    name: { es: "SSD NVMe 1TB", en: "NVMe SSD 1TB" },
    price: 100,
    desc: { es: "Alta velocidad de lectura y escritura 3500MB/s", en: "High read/write speed 3500MB/s" },
    img: "https://images.unsplash.com/photo-1597872252165-4827e152994b?w=400&h=300&fit=crop",
    stock: 50
  },
  {
    id: 9,
    name: { es: "Impresora Multifuncional", en: "Multifunction Printer" },
    price: 150,
    desc: { es: "Imprime, escanea y copia en color WiFi", en: "Print, scan, and copy in color with WiFi" },
    img: "https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?w=400&h=300&fit=crop",
    stock: 18
  },
  {
    id: 10,
    name: { es: "Router WiFi 6", en: "WiFi 6 Router" },
    price: 120,
    desc: { es: "Cobertura extendida y alta velocidad AX3000", en: "Extended coverage and high speed AX3000" },
    img: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=400&h=300&fit=crop",
    stock: 35
  }
];

// Ofertas especiales (productos con descuento)
const offers = [
  { ...products[0], discount: 15 },
  { ...products[2], discount: 30 },
  { ...products[6], discount: 50 }
];

// --- VARIABLES GLOBALES ---
let currentLang = 'es';
let cart = [];
const TAX_RATE = 0.15;
const MAX_QUANTITY = 10;

// ============================================
// 🌐 FUNCIONES DE TRADUCCIÓN
// ============================================
function translate(lang) {
  currentLang = lang;
  document.querySelectorAll('[data-lang]').forEach(el => {
    const key = el.getAttribute('data-lang');
    if (translations[lang][key]) {
      if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
        el.placeholder = translations[lang][key];
      } else {
        el.textContent = translations[lang][key];
      }
    }
  });
}

function getTranslatedText(obj) {
  return typeof obj === 'object' ? (obj[currentLang] || obj.es) : obj;
}

// ============================================
// 🛒 FUNCIONES DEL CARRITO
// ============================================

// Cargar carrito desde localStorage
function loadCart() {
  try {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      cart = JSON.parse(savedCart);
      updateCartUI();
    }
  } catch (e) {
    console.error('Error loading cart:', e);
    cart = [];
  }
}

// Guardar carrito en localStorage
function saveCart() {
  try {
    localStorage.setItem('cart', JSON.stringify(cart));
  } catch (e) {
    console.error('Error saving cart:', e);
  }
}

// Añadir producto al carrito
function addToCart(productId, isOffer = false) {
  const productList = isOffer ? offers : products;
  const product = productList.find(p => p.id === productId);
  
  if (!product) return;
  
  const existingItem = cart.find(item => item.id === productId);
  const currentQuantity = existingItem ? existingItem.quantity : 0;
  
  // Validar stock disponible
  if (currentQuantity >= product.stock) {
    showToast(translations[currentLang]['stock-error'], 'error');
    return;
  }
  
  // Validar cantidad máxima por producto
  if (currentQuantity >= MAX_QUANTITY) {
    showToast(translations[currentLang]['max-quantity'], 'error');
    return;
  }
  
  const name = getTranslatedText(product.name);
  let price = product.price;
  
  // Aplicar descuento si es oferta
  if (isOffer && product.discount) {
    price = product.price * (1 - product.discount / 100);
  }
  
  if (existingItem) {
    existingItem.quantity++;
    existingItem.price = price;
  } else {
    cart.push({
      id: product.id,
      name: name,
      price: price,
      originalPrice: product.price,
      quantity: 1,
      maxStock: product.stock,
      img: product.img
    });
  }
  
  saveCart();
  updateCartUI();
  showToast(`${name} - ${translations[currentLang]['item-added']}`, 'success');
  playSound();
}

// Eliminar producto del carrito
function removeFromCart(productId) {
  const item = cart.find(i => i.id === productId);
  if (item) {
    cart = cart.filter(i => i.id !== productId);
    saveCart();
    updateCartUI();
    showToast(`${item.name} - ${translations[currentLang]['item-removed']}`, 'info');
  }
}

// Actualizar cantidad de un producto
function updateQuantity(productId, change) {
  const item = cart.find(i => i.id === productId);
  if (!item) return;
  
  const newQuantity = item.quantity + change;
  
  // Si cantidad < 1, eliminar producto
  if (newQuantity < 1) {
    removeFromCart(productId);
    return;
  }
  
  // Validar stock
  if (newQuantity > item.maxStock) {
    showToast(translations[currentLang]['stock-error'], 'error');
    return;
  }
  
  // Validar cantidad máxima
  if (newQuantity > MAX_QUANTITY) {
    showToast(translations[currentLang]['max-quantity'], 'error');
    return;
  }
  
  item.quantity = newQuantity;
  saveCart();
  updateCartUI();
}

// Limpiar carrito completo
function clearCart() {
  cart = [];
  saveCart();
  updateCartUI();
}

// ============================================
// 📊 ACTUALIZAR UI DEL CARRITO
// ============================================
function updateCartUI() {
  const cartCount = document.querySelector('#cart span');
  const cartItems = document.getElementById('cartItems');
  const cartEmpty = document.getElementById('cartEmpty');
  const cartContent = document.getElementById('cartContent');
  const cartSubtotal = document.getElementById('cartSubtotal');
  const cartTax = document.getElementById('cartTax');
  const cartTotal = document.getElementById('cartTotal');
  const checkoutTotal = document.getElementById('checkoutTotal');
  
  // Calcular total de items
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  cartCount.textContent = `${translations[currentLang].cart} (${totalItems})`;
  
  // Manejar carrito vacío
  if (cart.length === 0) {
    cartEmpty.style.display = 'block';
    cartContent.style.display = 'none';
    cartItems.innerHTML = '';
    cartSubtotal.textContent = '$0.00';
    cartTax.textContent = '$0.00';
    cartTotal.textContent = '$0.00';
    if (checkoutTotal) checkoutTotal.textContent = '$0.00';
    return;
  }
  
  cartEmpty.style.display = 'none';
  cartContent.style.display = 'block';
  cartItems.innerHTML = '';
  
  let subtotal = 0;
  
  // Renderizar cada item del carrito
  cart.forEach(item => {
    const itemTotal = item.price * item.quantity;
    subtotal += itemTotal;
    
    const li = document.createElement('li');
    li.className = 'cart-item';
    li.innerHTML = `
      <img src="${item.img}" alt="${item.name}" class="cart-item-img" onerror="this.src='https://via.placeholder.com/70?text=IMG'">
      <div class="cart-item-details">
        <h4>${item.name}</h4>
        <p class="cart-item-price">$${item.price.toFixed(2)}</p>
      </div>
      <div class="cart-item-quantity">
        <button class="qty-btn minus" data-id="${item.id}" data-action="minus">−</button>
        <span class="qty-value">${item.quantity}</span>
        <button class="qty-btn plus" data-id="${item.id}" data-action="plus">+</button>
      </div>
      <div class="cart-item-total">
        <strong>$${itemTotal.toFixed(2)}</strong>
      </div>
      <button class="remove-btn" data-id="${item.id}" title="${translations[currentLang].remove}">
        🗑️
      </button>
    `;
    cartItems.appendChild(li);
  });
  
  // Calcular totales
  const tax = subtotal * TAX_RATE;
  const total = subtotal + tax;
  
  cartSubtotal.textContent = `$${subtotal.toFixed(2)}`;
  cartTax.textContent = `$${tax.toFixed(2)}`;
  cartTotal.textContent = `$${total.toFixed(2)}`;
  if (checkoutTotal) checkoutTotal.textContent = `$${total.toFixed(2)}`;
  
  // Event listeners para botones de cantidad
  document.querySelectorAll('.qty-btn').forEach(btn => {
    btn.onclick = (e) => {
      const id = parseInt(e.target.dataset.id);
      const action = e.target.dataset.action;
      updateQuantity(id, action === 'plus' ? 1 : -1);
    };
  });
  
  // Event listeners para botones de eliminar
  document.querySelectorAll('.remove-btn').forEach(btn => {
    btn.onclick = (e) => {
      const id = parseInt(e.target.dataset.id);
      removeFromCart(id);
    };
  });
}

// ============================================
// ✅ VALIDACIÓN DEL FORMULARIO DE CHECKOUT
// ============================================
function validateCheckoutForm() {
  const errors = {};
  const t = translations[currentLang];
  
  // Validar nombre (3-50 caracteres, solo letras y espacios)
  const name = document.getElementById('checkoutName').value.trim();
  if (name.length < 3 || name.length > 50 || !/^[A-Za-zÁáÉéÍíÓóÚúÑñ\s]+$/.test(name)) {
    errors.name = t['invalid-name'];
  }
  
  // Validar email
  const email = document.getElementById('checkoutEmail').value.trim();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    errors.email = t['invalid-email'];
  }
  
  // Validar teléfono (8 dígitos exactos)
  const phone = document.getElementById('checkoutPhone').value.trim();
  if (!/^[0-9]{8}$/.test(phone)) {
    errors.phone = t['invalid-phone'];
  }
  
  // Validar dirección (mínimo 10 caracteres)
  const address = document.getElementById('checkoutAddress').value.trim();
  if (address.length < 10) {
    errors.address = t['invalid-address'];
  }
  
  // Validar método de pago
  const payment = document.getElementById('checkoutPayment').value;
  if (!payment) {
    errors.payment = t['select-payment-method'];
  }
  
  // Validar términos y condiciones
  const terms = document.getElementById('checkoutTerms').checked;
  if (!terms) {
    errors.terms = t['accept-terms-error'];
  }
  
  // Mostrar/ocultar mensajes de error
  Object.keys(errors).forEach(field => {
    const errorEl = document.getElementById(`error${field.charAt(0).toUpperCase() + field.slice(1)}`);
    if (errorEl) {
      errorEl.textContent = errors[field];
      errorEl.style.display = 'block';
    }
  });
  
  // Limpiar campos sin errores
  ['name', 'email', 'phone', 'address', 'payment', 'terms'].forEach(field => {
    if (!errors[field]) {
      const errorEl = document.getElementById(`error${field.charAt(0).toUpperCase() + field.slice(1)}`);
      if (errorEl) {
        errorEl.textContent = '';
        errorEl.style.display = 'none';
      }
    }
  });
  
  return Object.keys(errors).length === 0;
}

// Procesar checkout (compra)
function processCheckout(e) {
  e.preventDefault();
  
  // Validar carrito no vacío
  if (cart.length === 0) {
    showToast(translations[currentLang]['empty-cart-error'], 'error');
    return;
  }
  
  // Validar formulario
  if (!validateCheckoutForm()) {
    showToast(translations[currentLang]['validation-error'], 'error');
    return;
  }
  
  // Generar número de orden único
  const orderNumber = 'ORD-' + Date.now().toString(36).toUpperCase() + Math.random().toString(36).substr(2, 4).toUpperCase();
  
  // Mostrar pantalla de éxito
  document.getElementById('checkoutForm').style.display = 'none';
  document.getElementById('checkoutSuccess').style.display = 'block';
  document.getElementById('orderNumber').textContent = orderNumber;
  
  // Preparar datos de la orden
  const order = {
    orderNumber: orderNumber,
    date: new Date().toISOString(),
    items: JSON.parse(JSON.stringify(cart)),
    customer: {
      name: document.getElementById('checkoutName').value,
      email: document.getElementById('checkoutEmail').value,
      phone: document.getElementById('checkoutPhone').value,
      address: document.getElementById('checkoutAddress').value,
      payment: document.getElementById('checkoutPayment').value
    },
    total: parseFloat(document.getElementById('cartTotal').textContent.replace('$', '')),
    lang: currentLang
  };
  
  // Guardar orden en localStorage (simulación de base de datos)
  try {
    let orders = JSON.parse(localStorage.getItem('orders') || '[]');
    orders.push(order);
    localStorage.setItem('orders', JSON.stringify(orders));
  } catch (err) {
    console.error('Error saving order:', err);
  }
  
  // Limpiar carrito
  clearCart();
  
  // Reproducir sonido de éxito
  playSound();
}

// Resetear modal de checkout
function resetCheckoutModal() {
  document.getElementById('checkoutForm').reset();
  document.getElementById('checkoutForm').style.display = 'block';
  document.getElementById('checkoutSuccess').style.display = 'none';
  
  // Limpiar todos los mensajes de error
  document.querySelectorAll('.error-message').forEach(el => {
    el.textContent = '';
    el.style.display = 'none';
  });
}

// ============================================
// 🔔 UTILIDADES
// ============================================

// Mostrar notificación toast
function showToast(message, type = 'info') {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.className = `toast ${type}`;
  toast.style.display = 'block';
  
  // Auto-ocultar después de 3 segundos
  setTimeout(() => {
    toast.style.opacity = '0';
    setTimeout(() => {
      toast.style.display = 'none';
      toast.style.opacity = '1';
    }, 300);
  }, 3000);
}

// Reproducir sonido
function playSound() {
  const sound = document.getElementById('addToCartSound');
  if (sound) {
    sound.currentTime = 0;
    sound.play().catch(e => {
      // Silenciar errores de autoplay
      console.log('Audio play:', e.message);
    });
  }
}

// Crear tarjeta de producto
function createProductCard(product, isOffer = false) {
  const name = getTranslatedText(product.name);
  const desc = getTranslatedText(product.desc);
  let displayPrice = product.price;
  let originalPrice = null;

  // Calcular precio con descuento si es oferta
  if (isOffer && product.discount) {
    displayPrice = (product.price * (1 - product.discount / 100)).toFixed(2);
    originalPrice = product.price;
  }

  const card = document.createElement('div');
  card.className = 'product-card';
  card.innerHTML = `
    <img src="${product.img}" alt="${name}" onerror="this.src='https://via.placeholder.com/400x300?text=${encodeURIComponent(name)}'">
    <h3>${name}</h3>
    <p class="price">$${parseFloat(displayPrice).toFixed(2)} ${originalPrice ? `<s style="color: #999; margin-left: 8px;">$${originalPrice.toFixed(2)}</s>` : ''}</p>
    <p class="desc">${desc}</p>
    <p class="stock">${currentLang === 'es' ? 'Stock:' : 'Stock:'} ${product.stock}</p>
    <button class="add-to-cart" data-id="${product.id}" data-offer="${isOffer}">
      ${translations[currentLang]['add-to-cart']}
    </button>
  `;

  // Evento para botón "Añadir al carrito"
  const btn = card.querySelector('.add-to-cart');
  btn.onclick = (e) => {
    e.stopPropagation();
    const id = parseInt(e.target.dataset.id);
    const offer = e.target.dataset.offer === 'true';
    addToCart(id, offer);
  };

  // Evento para ver detalles del producto (click en tarjeta)
  card.onclick = (e) => {
    if (!e.target.closest('button')) {
      alert(`${name}\n\n${desc}\n\n${currentLang === 'es' ? '💰 Precio: $' + displayPrice : '💰 Price: $' + displayPrice}\n📦 ${currentLang === 'es' ? 'Stock disponible:' : 'Available stock:'} ${product.stock}`);
    }
  };

  // Etiqueta de descuento para ofertas
  if (isOffer && product.discount) {
    const discountTag = document.createElement('div');
    discountTag.className = 'discount';
    discountTag.textContent = `-${product.discount}%`;
    card.appendChild(discountTag);
  }

  return card;
}

// Renderizar productos en las secciones
function renderProducts() {
  const homeContainer = document.getElementById('home-products');
  const offersContainer = document.getElementById('offers-products');

  if (homeContainer) homeContainer.innerHTML = '';
  if (offersContainer) offersContainer.innerHTML = '';

  // Renderizar productos normales
  products.forEach(p => {
    if (homeContainer) {
      homeContainer.appendChild(createProductCard(p));
    }
  });

  // Renderizar productos en oferta
  offers.forEach(p => {
    if (offersContainer) {
      offersContainer.appendChild(createProductCard(p, true));
    }
  });
}

// ============================================
// 🎯 EVENTOS - INICIALIZACIÓN
// ============================================
document.addEventListener('DOMContentLoaded', () => {
  // Inicializar
  translate('es');
  renderProducts();
  loadCart();
  
  // ===== Toggle de idioma =====
  const toggleLangBtn = document.getElementById('toggleLang');
  if (toggleLangBtn) {
    toggleLangBtn.onclick = () => {
      currentLang = currentLang === 'es' ? 'en' : 'es';
      translate(currentLang);
      renderProducts();
      updateCartUI();
    };
  }

  // ===== Navegación entre secciones =====
  document.querySelectorAll('.nav-btn, .continue-shopping, #continueShoppingBtn').forEach(btn => {
    btn.onclick = () => {
      const target = btn.getAttribute('data-section');
      if (target) {
        // Ocultar todas las secciones
        document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
        document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
        
        // Mostrar sección objetivo
        document.getElementById(target)?.classList.add('active');
        document.querySelector(`[data-section="${target}"]`)?.classList.add('active');
        
        // Cerrar modal del carrito si está abierto
        document.getElementById('cartModal').style.display = 'none';
      }
    };
  });

  // ===== Modal del carrito =====
  const cartBtn = document.getElementById('cart');
  if (cartBtn) {
    cartBtn.onclick = () => {
      document.getElementById('cartModal').style.display = 'block';
      updateCartUI();
    };
  }

  const closeCartBtn = document.querySelector('.close');
  if (closeCartBtn) {
    closeCartBtn.onclick = () => {
      document.getElementById('cartModal').style.display = 'none';
    };
  }

  // ===== Modal de Checkout =====
  const checkoutBtn = document.getElementById('checkoutBtn');
  if (checkoutBtn) {
    checkoutBtn.onclick = () => {
      if (cart.length === 0) {
        showToast(translations[currentLang]['empty-cart-error'], 'error');
        return;
      }
      document.getElementById('cartModal').style.display = 'none';
      document.getElementById('checkoutModal').style.display = 'block';
      resetCheckoutModal();
      updateCartUI();
    };
  }

  const closeCheckoutBtn = document.querySelector('.close-checkout');
  if (closeCheckoutBtn) {
    closeCheckoutBtn.onclick = () => {
      document.getElementById('checkoutModal').style.display = 'none';
      resetCheckoutModal();
    };
  }

  // ===== Formulario de checkout =====
  const checkoutForm = document.getElementById('checkoutForm');
  if (checkoutForm) {
    checkoutForm.onsubmit = processCheckout;
  }

  // ===== Cerrar modales al hacer clic fuera =====
  window.onclick = (e) => {
    if (e.target.classList.contains('modal')) {
      e.target.style.display = 'none';
      if (e.target.id === 'checkoutModal') {
        resetCheckoutModal();
      }
    }
  };

  // ===== Formulario de contacto =====
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.onsubmit = function(e) {
      e.preventDefault();
      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('emailInput').value.trim();
      const message = document.getElementById('message').value.trim();
      const msgEl = document.getElementById('formMessage');

      if (name && email && message) {
        msgEl.textContent = currentLang === 'es' ? '✓ ¡Mensaje enviado! Te contactaremos pronto.' : '✓ Message sent! We will contact you soon.';
        msgEl.style.color = '#00ff88';
        this.reset();
        showToast(msgEl.textContent, 'success');
        setTimeout(() => { msgEl.textContent = ''; }, 4000);
      } else {
        msgEl.textContent = currentLang === 'es' ? '⚠ Por favor completa todos los campos.' : '⚠ Please fill all fields.';
        msgEl.style.color = '#ff6b6b';
        showToast(msgEl.textContent, 'error');
      }
    };
  }
});