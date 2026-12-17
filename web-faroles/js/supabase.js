// Catálogo local directo (sin depender de Supabase)
const PRODUCTOS_LOCALES = [
    {
        id: 'farol-santa-nieve',
        nombre: 'Farol Navideño Musical con Nieve - Santa Claus',
        descripcion: 'Farol vintage con efecto continuo de nieve brillante, luz LED cálida y melodías navideñas clásicas. Ideal para sala, escritorio o regalo.',
        precio: 129.00,
        precio_anterior: 159.00,
        stock: 8,
        activo: true,
        destacado: true,
        imagen_url: 'img/farol-santa.jpg', // <-- Cambia por el nombre exacto de tu foto en web-faroles/img/
        video_url: '', // Opcional: pega enlace a video si tienes
        especificaciones: {
            medidas: '26 cm alto x 12 cm ancho',
            alimentacion: 'Cable USB incluido o 3 pilas AA',
            musica: '8 melodías navideñas con interruptor'
        }
    },
    {
        id: 'farol-muneco-nieve',
        nombre: 'Farol Navideño Musical con Nieve - Muñeco de Nieve',
        descripcion: 'Diseño navideño con nieve giratoria en movimiento continuo y luz LED cálida. Probado antes del envío.',
        precio: 129.00,
        precio_anterior: 159.00,
        stock: 6,
        activo: true,
        destacado: true,
        imagen_url: 'img/farol-muneco.jpg', // <-- Cambia por el nombre exacto de tu foto en web-faroles/img/
        video_url: '',
        especificaciones: {
            medidas: '26 cm alto x 12 cm ancho',
            alimentacion: 'Cable USB incluido o 3 pilas AA',
            musica: '8 melodías navideñas con interruptor'
        }
    }
];

const SupabaseAPI = {
    async getProductos() {
        return PRODUCTOS_LOCALES.filter(p => p.activo);
    },

    async crearPedido(payload) {
        return {
            ...payload,
            id: `CY-${Date.now().toString().slice(-6)}`
        };
    },

    async notificarN8N(pedidoCompleto) {
        if (typeof CONFIG === 'undefined' || !CONFIG.N8N_WEBHOOK_URL) return;
        try {
            await fetch(CONFIG.N8N_WEBHOOK_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    evento: 'nuevo_pedido_web',
                    tienda: CONFIG.STORE_NAME,
                    pedido: pedidoCompleto
                })
            });
        } catch (err) {
            console.warn('Webhook n8n no respondió:', err);
        }
    }
};
