// Catálogo completo 2026 (cargado localmente sin depender de Supabase)
const PRODUCTOS_LOCALES = [
    {
        id: 'AVCM-01',
        nombre: 'Funda de Cojín Navideño',
        descripcion: 'Funda decorativa navideña en material algodón lino con cierre.',
        precio: 2.00,
        precio_anterior: 15.00,
        stock: 20,
        activo: true,
        destacado: true,
        imagen_url: 'img/avcn-01.avif',
        video_url: '',
        especificaciones: {
            medidas: '40 x 42 cm',
            alimentacion: 'No requiere (Algodón lino con cierre)',
            musica: 'Decorativo'
        }
    },
    {
        id: 'AVCM-02',
        nombre: 'Funda de Cojín Gobelino Navideño',
        descripcion: 'Funda decorativa navideña en material gobelino de alta calidad con cierre.',
        precio: 2.50,
        precio_anterior: 17.00,
        stock: 20,
        activo: true,
        destacado: true,
        imagen_url: 'img/avcn-02.jpg',
        video_url: '',
        especificaciones: {
            medidas: '40 x 42 cm',
            alimentacion: 'No requiere (Gobelino con cierre)',
            musica: 'Decorativo'
        }
    },
    {
        id: 'AVCN-03',
        nombre: 'Papanoel Musical 65 cm',
        descripcion: 'Papanoel musical en peluche de felpa y poliéster con relleno de algodón. 5 modelos diferentes.',
        precio: 59.90,
        precio_anterior: 200.00,
        stock: 10,
        activo: true,
        destacado: true,
        imagen_url: 'img/avcn-03.jpg',
        video_url: '',
        especificaciones: {
            medidas: '65 cm de alto',
            alimentacion: 'A pilas',
            musica: 'Musical'
        }
    },
    {
        id: 'AVCN-04',
        nombre: 'Cortina de Luces Cascada Esfera y Aro 3MT',
        descripcion: 'Cortina de luces LED cálida con diseño de esferas y aros navideños.',
        precio: 19.90,
        precio_anterior: 60.00,
        stock: 15,
        activo: true,
        destacado: true,
        imagen_url: 'img/avcn-04.webp',
        video_url: '',
        especificaciones: {
            medidas: '3 metros',
            alimentacion: 'Corriente eléctrica',
            musica: 'Luz LED cálida'
        }
    },
    {
        id: 'AVCN-05',
        nombre: 'Cortina de Luces Cascada Reno, Árbol y Estrella 3MT',
        descripcion: 'Cortina de luces LED con figuras de reno, árbol y estrella. Disponible en luz cálida o multicolor.',
        precio: 29.90,
        precio_anterior: 80.00,
        stock: 15,
        activo: true,
        destacado: true,
        imagen_url: 'img/avcn-05.jfif',
        video_url: '',
        especificaciones: {
            medidas: '3 metros',
            alimentacion: 'Corriente eléctrica',
            musica: 'Luz LED cálida o multicolor'
        }
    },
    {
        id: 'AVCN-06',
        nombre: 'Corona de Bienvenida con Luces Feliz Navidad',
        descripcion: 'Corona decorativa en madera, peluche de felpa y poliéster con relleno de algodón. 4 modelos diferentes.',
        precio: 24.90,
        precio_anterior: 100.00,
        stock: 12,
        activo: true,
        destacado: true,
        imagen_url: 'img/avcn-06.jfif',
        video_url: '',
        especificaciones: {
            medidas: '46 cm de alto',
            alimentacion: 'Funciona con 2 pilas AAA',
            musica: 'Con luces LED'
        }
    },
    {
        id: 'AVCN-08',
        nombre: 'Farolito de Mesa Modelo 2 - 24 cm',
        descripcion: 'Farolito en ABS con agua interna, luces LED y copos de nieve en movimiento. 4 modelos disponibles.',
        precio: 54.90,
        precio_anterior: 150.00,
        stock: 8,
        activo: true,
        destacado: true,
        imagen_url: 'img/avcn-08.jfif',
        video_url: '',
        especificaciones: {
            medidas: '24 x 9 cm',
            alimentacion: 'A pilas y corriente (incluye cable USB)',
            musica: 'Nieve en movimiento + luz LED'
        }
    },
    {
        id: 'AVCN-09',
        nombre: 'Farolito de Mesa Modelo 5 - 29 cm',
        descripcion: 'Farolito en ABS con agua interna, luces LED y copos de nieve en movimiento. 4 modelos disponibles.',
        precio: 59.90,
        precio_anterior: 180.00,
        stock: 6,
        activo: true,
        destacado: true,
        imagen_url: 'img/avcn-09.jfif',
        video_url: '',
        especificaciones: {
            medidas: '29 x 11 cm',
            alimentacion: 'A pilas y corriente (incluye cable USB)',
            musica: 'Nieve en movimiento + luz LED'
        }
    },
    {
        id: 'AVCN-10',
        nombre: 'Farolito de Mesa Modelo 7 - 30 cm',
        descripcion: 'Farolito panorámico en ABS con agua interna, luces LED y copos de nieve en movimiento. 4 modelos disponibles.',
        precio: 64.90,
        precio_anterior: 200.00,
        stock: 5,
        activo: true,
        destacado: true,
        imagen_url: 'img/avcn-10.jpg',
        video_url: '',
        especificaciones: {
            medidas: '22 x 30 cm',
            alimentacion: 'A pilas y corriente (incluye cable USB)',
            musica: 'Nieve en movimiento + luz LED'
        }
    },
    {
        id: 'AVCN-11',
        nombre: 'Villa Navideña "Cabaña de Papanoel"',
        descripcion: 'Villa navideña en resina, musical, con reno giratorio y luces. Presentación en caja.',
        precio: 99.90,
        precio_anterior: 260.00,
        stock: 5,
        activo: true,
        destacado: true,
        imagen_url: 'img/avcn-11.jpg',
        video_url: '',
        especificaciones: {
            medidas: '25 x 25.5 x 21 cm',
            alimentacion: 'Corriente por USB o 3 pilas AA (no incluye)',
            musica: 'Musical + reno giratorio y luces'
        }
    },
    {
        id: 'AVCN-12',
        nombre: 'Villa Navideña "Casa Celeste"',
        descripcion: 'Villa navideña en resina, musical, con árbol giratorio y luces. Presentación en caja.',
        precio: 99.90,
        precio_anterior: 260.00,
        stock: 5,
        activo: true,
        destacado: true,
        imagen_url: 'img/avcn-12.jfif',
        video_url: '',
        especificaciones: {
            medidas: '26 x 27.5 x 18 cm',
            alimentacion: 'Corriente por USB o 3 pilas AA (no incluye)',
            musica: 'Musical + árbol giratorio y luces'
        }
    },
    {
        id: 'AVCN-13',
        nombre: 'Villa Navideña "Papanoel Sentado Grande"',
        descripcion: 'Villa navideña grande en resina, musical, con movimiento en tren y luces. Presentación en caja.',
        precio: 399.90,
        precio_anterior: 850.00,
        stock: 3,
        activo: true,
        destacado: true,
        imagen_url: 'img/avcn-13.jfif',
        video_url: '',
        especificaciones: {
            medidas: '42 x 39 x 40 cm',
            alimentacion: 'Corriente por USB o 3 pilas AA (no incluye)',
            musica: 'Musical + tren en movimiento y luces'
        }
    },
    {
        id: 'AVCN-14',
        nombre: 'Villa Navideña "Centro Comercial de Papanoel"',
        descripcion: 'Villa navideña en resina, musical, con árbol y movimiento de juguetes y luces. Presentación en caja.',
        precio: 449.90,
        precio_anterior: 950.00,
        stock: 3,
        activo: true,
        destacado: true,
        imagen_url: 'img/avcn-14.jfif',
        video_url: '',
        especificaciones: {
            medidas: '38 x 46 x 27 cm',
            alimentacion: 'Corriente por USB o 3 pilas AA (no incluye)',
            musica: 'Musical + árbol y juguetes en movimiento'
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
