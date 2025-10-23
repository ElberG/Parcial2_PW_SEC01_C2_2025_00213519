const express = require('express');
const app = express();
const cuentasRoutes = require('./routes/cuentas');

const PORT = 3130;

app.use(express.json());

app.use('/cuentas', cuentasRoutes);

app.get('/', (req, res) => {
  res.send('API Activa - /cuentas');
});

app.use((req, res) => {
  res.status(404).json({ error: 'Ruta no encontrada' });
});

app.listen(PORT, () => {
  console.log(`Servidor escuchando en http://localhost:${PORT}`);
});