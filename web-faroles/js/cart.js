const Cart = {
    STORAGE_KEY: 'compraya_faroles_cart_v1',
    items: [],

    init() {
        try {
            const saved = localStorage.getItem(this.STORAGE_KEY);
            this.items = saved ? JSON.parse(saved) : [];
        } catch (e) {
            this.items = [];
        }
    },

    save() {
        try {
            localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.items));
        } catch (e) {
            console.warn('No se pudo guardar en localStorage');
        }
    },

    addItem(product) {
        const existing = this.items.find(item => item.id === product.id);
        if (existing) {
            if (existing.cantidad < product.stock) {
                existing.cantidad += 1;
            } else {
                return { ok: false, msg: `Stock máximo disponible: ${product.stock} und.` };
            }
        } else {
            if (product.stock <= 0) {
                return { ok: false, msg: 'Producto agotado' };
            }
            this.items.push({
                id: product.id,
                nombre: product.nombre,
                precio: Number(product.precio),
                imagen_url: product.imagen_url,
                stock: product.stock,
                cantidad: 1
            });
        }
        this.save();
        return { ok: true, msg: 'Agregado a tu pedido' };
    },

    updateQuantity(productId, delta) {
        const index = this.items.findIndex(item => item.id === productId);
        if (index === -1) return;

        const item = this.items[index];
        const newQty = item.cantidad + delta;

        if (newQty <= 0) {
            this.items.splice(index, 1);
        } else if (newQty <= item.stock) {
            item.cantidad = newQty;
        }
        this.save();
    },

    removeItem(productId) {
        this.items = this.items.filter(item => item.id !== productId);
        this.save();
    },

    clear() {
        this.items = [];
        this.save();
    },

    getTotalCount() {
        return this.items.reduce((acc, item) => acc + item.cantidad, 0);
    },

    getTotalAmount() {
        return this.items.reduce((acc, item) => acc + (item.precio * item.cantidad), 0);
    },

    buildWhatsAppURL(orderData) {
        const modalidadLabels = {
            'lima_contraentrega': 'Lima Metropolitana (Contraentrega)',
            'lima_adelantado': 'Lima Metropolitana (Yape / Plin)',
            'provincia_shalom': 'Envío a Provincia (Shalom / Olva)'
        };

        const lineasProductos = this.items.map(item =>
            `• ${item.cantidad}x ${item.nombre} (${CONFIG.CURRENCY_SYMBOL} ${(item.precio * item.cantidad).toFixed(2)})`
        ).join('\n');

        const codigoTexto = orderData.codigo_pedido ? `*Código:* #${orderData.codigo_pedido}\n` : '';

        const mensaje =
`🎄 *NUEVO PEDIDO - ${CONFIG.STORE_NAME.toUpperCase()}* 🎄
${codigoTexto}*Cliente:* ${orderData.cliente_nombre}
*Teléfono:* ${orderData.cliente_telefono}
*Entrega:* ${modalidadLabels[orderData.tipo_entrega] || orderData.tipo_entrega}
*Distrito/Ciudad:* ${orderData.distrito_ciudad}

*Detalle del pedido:*
${lineasProductos}

*TOTAL ESTIMADO:* ${CONFIG.CURRENCY_SYMBOL} ${Number(orderData.total).toFixed(2)}

Hola, confirmo mi pedido de faroles navideños. ¿Me indican los siguientes pasos?`;

        return `https://wa.me/${CONFIG.WHATSAPP_NUMBER}?text=${encodeURIComponent(mensaje)}`;
    }
};