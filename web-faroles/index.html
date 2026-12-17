// Catálogo local directo (sin depender de Supabase)
const PRODUCTOS_LOCALES = [
    {
        id: 'farol-hexagonal-nieve',
        nombre: 'Farol Navideño Clásico con Nieve en Movimiento',
        descripcion: 'Farol hexagonal estilo vintage con efecto continuo de nieve brillante, luz LED cálida y melodías navideñas. Disponible en 4 modelos.',
        precio: 129.00,
        precio_anterior: 159.00,
        stock: 8,
        activo: true,
        destacado: true,
        imagen_url: 'img/avcn-08.jfif',
        video_url: '',
        especificaciones: {
            medidas: '26 cm alto x 12 cm ancho',
            alimentacion: 'Cable USB incluido o 3 pilas AA',
            musica: '8 melodías navideñas con interruptor'
        }
    },
    {
        id: 'farol-quinque-nieve',
        nombre: 'Farol Navideño Tipo Quinqué con Nieve',
        descripcion: 'Diseño elegante tipo lámpara de kerosene con nieve giratoria en movimiento continuo y luz LED cálida. Disponible en 3 modelos.',
        precio: 119.00,
        precio_anterior: 149.00,
        stock: 6,
        activo: true,
        destacado: true,
        imagen_url: 'img/avcn-09.jfif',
        video_url: '',
        especificaciones: {
            medidas: '24 cm alto x 10 cm ancho',
            alimentacion: 'Cable USB incluido o 3 pilas AA',
            musica: '8 melodías navideñas con interruptor'
        }
    },
    {
        id: 'farol-cuadrado-panoramico',
        nombre: 'Farol Navideño Cuadrado Panorámico Vintage',
        descripcion: 'Escena navideña amplia de Santa Claus, renos y árbol con nieve brillante en movimiento continuo. Acabado en bronce envejecido.',
        precio: 139.00,
        precio_anterior: 169.00,
        stock: 5,
        activo: true,
        destacado: true,
        imagen_url: 'img/avcn-10.jpg',
        video_url: '',
        especificaciones: {
            medidas: '22 cm alto x 18 cm ancho',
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
