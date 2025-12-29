const express = require('express');
const { exec } = require('child_process');

const app = express();
const port = 8085;

// Servir archivos estáticos desde la carpeta "public"
app.use(express.static('public'));

// Ruta raíz
app.get('/', (req, res) => {
  res.sendFile(__dirname + '/public/index.html');
});

// Iniciar el servidor
app.listen(port, () => {
  console.log(`Servidor activo en http://localhost:${port}`);
  exec(`start chrome http://localhost:${port}`, (err) => {
    if (err) console.error('No se pudo abrir Chrome:', err);
  });
});
