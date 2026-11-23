const supabaseClient = window.supabase.createClient(
    CONFIG.SUPABASE_URL,
    CONFIG.SUPABASE_ANON_KEY
);

const SupabaseAPI = {
    async getProductos() {
        const { data, error } = await supabaseClient
            .from('productos')
            .select('*')
            .eq('activo', true)
            .order('destacado', { ascending: false })
            .order('created_at', { ascending: true });

        if (error) {
            throw new Error(`Error al consultar productos: ${error.message}`);
        }

        return data;
    },

    async crearPedido(payload) {
        const { data, error } = await supabaseClient
            .from('pedidos')
            .insert([payload])
            .select();

        if (error) {
            throw new Error(`Error al registrar pedido: ${error.message}`);
        }

        return Array.isArray(data) && data.length > 0 ? data[0] : null;
    },

    async notificarN8N(pedidoCompleto) {
        if (!CONFIG.N8N_WEBHOOK_URL) return;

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
            console.warn('Webhook n8n no respondió a tiempo, el pedido sí quedó guardado en Supabase:', err);
        }
    }
};