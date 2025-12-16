const express = require('express');
const sensorRouter = require('./src/routers/sensorRouter');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use('/lecturas', sensorRouter);
app.use('/sensores', sensorRouter);

app.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PORT}`);
});

