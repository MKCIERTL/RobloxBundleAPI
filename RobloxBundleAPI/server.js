const express = require('express');
const fetch = require('node-fetch');
const app = express();

app.use(express.json());

// Endpoint que recibe un assetId y devuelve el bundleId
app.post('/getBundle', async (req, res) => {
    const { assetId } = req.body;
    if (!assetId) return res.status(400).json({ error: "assetId requerido" });

    try {
        // Llamada a la API de Roblox para obtener bundles de ese asset
        const url = `https://catalog.roblox.com/v1/assets/${assetId}/bundles`;
        const response = await fetch(url);
        const data = await response.json();

        if (data.data && data.data.length > 0) {
            return res.json({ assetId, bundleId: data.data[0].id });
        } else {
            return res.json({ assetId, bundleId: null });
        }
    } catch (err) {
        console.error(err);
        return res.status(500).json({ error: "Error al consultar Roblox API" });
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Servidor corriendo en puerto ${PORT}`));
