const express = require('express');
const cors = require('cors');
const { esperarYPrepararBD, verificarConexionBD } = require('./src/db');
const paisRoutes = require('./src/routes/paisRoutes');

const app = express();
const PORT = Number(process.env.PORT || 3000);

app.use(cors({
  origin: process.env.CORS_ORIGIN || '*'
}));
app.use(express.json());

app.get('/api', (req, res) => {
  res.json({
    mensaje: 'API de Gestión de Países - Agencia de Viajes (Aplicaciones Distribuidas)',
    estado: 'activo'
  });
});

app.get('/api/salud', async (req, res) => {
  try {
    await verificarConexionBD();
    res.json({
      backend: 'ok',
      base_datos: 'conectada',
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    res.status(503).json({
      backend: 'ok',
      base_datos: 'desconectada',
      error: error.message,
      timestamp: new Date().toISOString()
    });
  }
});

app.use('/api', paisRoutes);

app.use((err, req, res, next) => {
  console.error('Error en backend:', err);
  if (
    ['ECONNREFUSED', 'PROTOCOL_CONNECTION_LOST', 'ER_ACCESS_DENIED_ERROR'].includes(err.code) ||
    (err.message && err.message.includes('connect'))
  ) {
    return res.status(503).json({
      error: 'Servicio temporalmente no disponible: error de conexión con MySQL'
    });
  }
  res.status(500).json({ error: 'Error interno del servidor' });
});

async function iniciar() {
  await esperarYPrepararBD();
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Servidor backend escuchando en el puerto ${PORT}`);
  });
}

iniciar();