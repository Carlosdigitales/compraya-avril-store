document.addEventListener('DOMContentLoaded', () => {
    Cart.init();

    let productosCache = [];

    const gridEl = document.getElementById('products-grid');
    const loaderEl = document.getElementById('catalog-loader');
    const errorEl = document.getElementById('catalog-error');
    const retryBtn = document.getElementById('retry-load-btn');

    const cartDrawer = document.getElementById('cart-drawer');
    const cartOverlay = document.getElementById('cart-overlay');
    const openCartBtn = document.getElementById('open-cart-btn');
    const closeCartBtn = document.getElementById('close-cart-btn');
    const cartBadge = document.getElementById('cart-badge');
    const cartItemsContainer = document.getElementById('cart-items-container');
    const cartFooter = document.getElementById('cart-footer');
    const cartTotalEl = document.getElementById('cart-total');

    const checkoutForm = document.getElementById('checkout-form');
    const formErrorMsg = document.getElementById('form-error-msg');
    const submitOrderBtn = document.getElementById('submit-order-btn');
    const toastEl = document.getElementById('toast');

    const videoModal = document.getElementById('video-modal');
    const videoModalTitle = document.getElementById('video-modal-title');
    const videoModalPlayer = document.getElementById('video-modal-player');
    const closeVideoModal = document.getElementById('close-video-modal');

    function escapeHTML(str) {
        if (str === null || str === undefined) return '';
        return String(str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#039;');
    }

    function showToast(text) {
        toastEl.textContent = text;
        toastEl.classList.remove('hidden');
        clearTimeout(toastEl._timer);
        toastEl._timer = setTimeout(() => {
            toastEl.classList.add('hidden');
        }, 2400);
    }

    function openCart() {
        renderCart();
        cartOverlay.classList.remove('hidden');
        cartDrawer.classList.remove('translate-x-full');
        document.body.classList.add('overflow-hidden');
    }

    function closeCart() {
        cartOverlay.classList.add('hidden');
        cartDrawer.classList.add('translate-x-full');
        document.body.classList.remove('overflow-hidden');
    }

    openCartBtn.addEventListener('click', openCart);
    closeCartBtn.addEventListener('click', closeCart);
    cartOverlay.addEventListener('click', closeCart);

    function openVideo(title, url) {
        videoModalTitle.textContent = title;
        videoModalPlayer.src = url;
        videoModal.classList.remove('hidden');
        videoModalPlayer.play().catch(() => {});
    }

    function closeVideo() {
        videoModalPlayer.pause();
        videoModalPlayer.src = '';
        videoModal.classList.add('hidden');
    }

    closeVideoModal.addEventListener('click', closeVideo);
    videoModal.addEventListener('click', (e) => {
        if (e.target === videoModal) closeVideo();
    });

    function renderProductos(productos) {
        gridEl.innerHTML = '';

        if (!productos || productos.length === 0) {
            gridEl.innerHTML = `<p class="col-span-full text-center text-slate-500 py-10">Pronto publicaremos nuevos modelos navideños.</p>`;
            return;
        }

        productos.forEach(prod => {
            const precio = Number(prod.precio);
            const precioAnterior = prod.precio_anterior ? Number(prod.precio_anterior) : null;
            const descuento = (precioAnterior && precioAnterior > precio)
                ? Math.round(((precioAnterior - precio) / precioAnterior) * 100)
                : null;

            const specs = prod.especificaciones || {};
            const sinStock = prod.stock <= 0;

            const card = document.createElement('article');
            card.className = 'product-card bg-white rounded-2xl border border-stone-200 overflow-hidden shadow-sm flex flex-col';

            card.innerHTML = `
                <div class="relative aspect-[4/3] bg-stone-100 overflow-hidden">
                    <img src="${escapeHTML(prod.imagen_url)}" alt="${escapeHTML(prod.nombre)}" loading="lazy"
                        class="w-full h-full object-contain p-2">
                    
                    ${descuento ? `
                        <span class="absolute top-3 left-3 bg-crimson text-white text-xs font-extrabold px-2.5 py-1 rounded-lg shadow">
                            -${descuento}% OFERTA
                        </span>` : ''}

                    ${prod.video_url ? `
                        <button type="button" data-video-id="${escapeHTML(prod.id)}"
                            class="watch-video-btn absolute bottom-3 right-3 bg-black/75 hover:bg-black text-white text-xs font-bold px-3 py-1.5 rounded-full flex items-center gap-1.5 backdrop-blur-xs transition">
                            <span>▶ Ver encendido</span>
                        </button>` : ''}
                </div>

                <div class="p-5 flex-1 flex flex-col justify-between">
                    <div>
                        <div class="flex items-center justify-between gap-2 mb-1.5">
                            <span class="text-[11px] font-bold uppercase tracking-wider ${sinStock ? 'text-slate-400' : 'text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md'}">
                                ${sinStock ? 'Agotado' : `¡Quedan ${prod.stock} disponibles!`}
                            </span>
                        </div>

                        <h3 class="font-extrabold text-lg text-slate-900 leading-snug mb-2">
                            ${escapeHTML(prod.nombre)}
                        </h3>

                        <p class="text-sm text-slate-600 leading-relaxed mb-4">
                            ${escapeHTML(prod.descripcion)}
                        </p>

                        <ul class="text-xs text-slate-600 space-y-1.5 bg-stone-50 p-3 rounded-xl border border-stone-100 mb-5">
                            ${specs.medidas ? `<li><strong>📏 Medidas:</strong> ${escapeHTML(specs.medidas)}</li>` : ''}
                            ${specs.alimentacion ? `<li><strong>🔌 Energía:</strong> ${escapeHTML(specs.alimentacion)}</li>` : ''}
                            ${specs.musica ? `<li><strong>🎵 Sonido:</strong> ${escapeHTML(specs.musica)}</li>` : ''}
                        </ul>
                    </div>

                    <div class="pt-3 border-t border-stone-100 flex items-center justify-between gap-3">
                        <div>
                            ${precioAnterior ? `<span class="block text-xs text-slate-400 line-through">${CONFIG.CURRENCY_SYMBOL} ${precioAnterior.toFixed(2)}</span>` : ''}
                            <span class="text-2xl font-extrabold text-pine">${CONFIG.CURRENCY_SYMBOL} ${precio.toFixed(2)}</span>
                        </div>

                        <button type="button" data-add-id="${escapeHTML(prod.id)}" ${sinStock ? 'disabled' : ''}
                            class="add-to-cart-btn px-4 py-3 rounded-xl font-bold text-sm transition shadow-sm ${sinStock
                                ? 'bg-stone-200 text-stone-400 cursor-not-allowed'
                                : 'bg-pine hover:bg-pine-light text-white active:scale-95'}">
                            ${sinStock ? 'Sin Stock' : '+ Agregar al pedido'}
                        </button>
                    </div>
                </div>
            `;

            gridEl.appendChild(card);
        });

        document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const id = btn.getAttribute('data-add-id');
                const prod = productosCache.find(p => p.id === id);
                if (!prod) return;

                const res = Cart.addItem(prod);
                updateCartBadge();
                showToast(res.msg);
                if (res.ok) openCart();
            });
        });

        document.querySelectorAll('.watch-video-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const id = btn.getAttribute('data-video-id');
                const prod = productosCache.find(p => p.id === id);
                if (prod && prod.video_url) {
                    openVideo(prod.nombre, prod.video_url);
                }
            });
        });
    }

    function updateCartBadge() {
        cartBadge.textContent = Cart.getTotalCount();
    }

    function renderCart() {
        updateCartBadge();
        cartTotalEl.textContent = `${CONFIG.CURRENCY_SYMBOL} ${Cart.getTotalAmount().toFixed(2)}`;

        if (Cart.items.length === 0) {
            cartItemsContainer.innerHTML = `
                <div class="text-center py-12">
                    <p class="text-4xl mb-3">🎄</p>
                    <p class="font-bold text-slate-700">Tu pedido está vacío</p>
                    <p class="text-xs text-slate-500 mt-1">Agrega al menos un farol navideño del catálogo para continuar.</p>
                </div>
            `;
            cartFooter.classList.add('hidden');
            return;
        }

        cartFooter.classList.remove('hidden');
        cartItemsContainer.innerHTML = '';

        Cart.items.forEach(item => {
            const row = document.createElement('div');
            row.className = 'flex items-center gap-3 bg-white p-3 rounded-xl border border-stone-200';
            row.innerHTML = `
                <img src="${escapeHTML(item.imagen_url)}" alt="${escapeHTML(item.nombre)}" class="w-16 h-16 rounded-lg object-contain p-1 shrink-0 bg-stone-100">
                <div class="flex-1 min-w-0">
                    <h4 class="font-bold text-xs sm:text-sm text-slate-900 truncate">${escapeHTML(item.nombre)}</h4>
                    <p class="text-xs font-extrabold text-pine mt-0.5">${CONFIG.CURRENCY_SYMBOL} ${(item.precio * item.cantidad).toFixed(2)}</p>
                    <div class="flex items-center gap-2 mt-2">
                        <button type="button" data-qty-id="${escapeHTML(item.id)}" data-delta="-1"
                            class="qty-btn w-7 h-7 rounded-lg bg-stone-100 hover:bg-stone-200 font-bold text-slate-700">-</button>
                        <span class="text-xs font-bold w-5 text-center">${item.cantidad}</span>
                        <button type="button" data-qty-id="${escapeHTML(item.id)}" data-delta="1"
                            class="qty-btn w-7 h-7 rounded-lg bg-stone-100 hover:bg-stone-200 font-bold text-slate-700">+</button>
                    </div>
                </div>
                <button type="button" data-remove-id="${escapeHTML(item.id)}" aria-label="Quitar producto"
                    class="remove-item-btn text-slate-400 hover:text-crimson p-1.5 text-sm">🗑️</button>
            `;
            cartItemsContainer.appendChild(row);
        });

        document.querySelectorAll('.qty-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const id = btn.getAttribute('data-qty-id');
                const delta = Number(btn.getAttribute('data-delta'));
                Cart.updateQuantity(id, delta);
                renderCart();
            });
        });

        document.querySelectorAll('.remove-item-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const id = btn.getAttribute('data-remove-id');
                Cart.removeItem(id);
                renderCart();
            });
        });
    }

    checkoutForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        formErrorMsg.classList.add('hidden');

        if (Cart.items.length === 0) return;

        const nombre = document.getElementById('customer-name').value.trim();
        const telefono = document.getElementById('customer-phone').value.trim();
        const tipoEntrega = document.getElementById('delivery-type').value;
        const distrito = document.getElementById('customer-district').value.trim();

        if (nombre.length < 3) {
            formErrorMsg.textContent = 'Por favor ingresa tu nombre completo.';
            formErrorMsg.classList.remove('hidden');
            return;
        }

        const soloDigitos = telefono.replace(/\D/g, '');
        if (soloDigitos.length < 9) {
            formErrorMsg.textContent = 'Ingresa un número de celular válido de 9 dígitos.';
            formErrorMsg.classList.remove('hidden');
            return;
        }

        if (distrito.length < 2) {
            formErrorMsg.textContent = 'Indica tu distrito (Lima) o ciudad (Provincia).';
            formErrorMsg.classList.remove('hidden');
            return;
        }

        submitOrderBtn.disabled = true;
        const originalBtnHTML = submitOrderBtn.innerHTML;
        submitOrderBtn.innerHTML = '<span>Registrando pedido...</span>';

        const pedidoPayload = {
            cliente_nombre: nombre,
            cliente_telefono: soloDigitos,
            tipo_entrega: tipoEntrega,
            distrito_ciudad: distrito,
            items: Cart.items.map(i => ({
                id: i.id,
                nombre: i.nombre,
                cantidad: i.cantidad,
                precio_unit: i.precio
            })),
            total: Number(Cart.getTotalAmount().toFixed(2))
        };

        let pedidoRegistrado = pedidoPayload;

        try {
            const creado = await SupabaseAPI.crearPedido(pedidoPayload);
            if (creado) {
                pedidoRegistrado = creado;
            }
            SupabaseAPI.notificarN8N(pedidoRegistrado);
        } catch (err) {
            console.error('Error guardando en Supabase, continuando hacia WhatsApp:', err);
        }

        const waURL = Cart.buildWhatsAppURL(pedidoRegistrado);
        Cart.clear();
        updateCartBadge();
        submitOrderBtn.disabled = false;
        submitOrderBtn.innerHTML = originalBtnHTML;
        closeCart();

        window.location.href = waURL;
    });

    async function initCatalog() {
        loaderEl.classList.remove('hidden');
        errorEl.classList.add('hidden');
        gridEl.innerHTML = '';

        try {
            productosCache = await SupabaseAPI.getProductos();
            loaderEl.classList.add('hidden');
            renderProductos(productosCache);
        } catch (err) {
            console.error(err);
            loaderEl.classList.add('hidden');
            errorEl.classList.remove('hidden');
        }
    }

    retryBtn.addEventListener('click', initCatalog);

    updateCartBadge();
    initCatalog();
});