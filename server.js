const express = require('express');
const puppeteer = require('puppeteer');
const { exec } = require('child_process');

const app = express();
const port = 8085; // Puerto libre

// Servir archivos estáticos si los usas
app.use(express.static('public'));

// Ruta principal para reproducir el video en bucle
app.get('/play', async (req, res) => {
  // URL del video de YouTube que deseas reproducir
  const url = 'https://www.facebook.com/share/p/19Ujhq7NBT/';

  // Inicia un navegador controlado por Puppeteer
  const browser = await puppeteer.launch({
    headless: false, // Mostrar ventana del navegador
    defaultViewport: null,
    args: [
      '--start-maximized',
      '--autoplay-policy=no-user-gesture-required',
      '--disable-infobars',
      '--no-sandbox',
      '--disable-setuid-sandbox'
    ]
  });

  // Abre una nueva pestaña en YouTube
  const page = await browser.newPage();
  await page.goto(url, { waitUntil: 'networkidle2' });

  // Esperar a que aparezca el reproductor de video
  await page.waitForSelector('video', { timeout: 15000 });

  // Reproducir y activar el bucle automático
  await page.evaluate(() => {
    const video = document.querySelector('video');
    if (video) {
      video.loop = true;
      video.play();
    }
  });

  console.log('🎬 El video se está reproduciendo en bucle de forma indefinida.');
  res.send('✅ El video se está reproduciendo automáticamente en modo bucle.');

  // Mantiene el proceso activo
  await new Promise(() => {});
});

// Iniciar el servidor
app.listen(port, () => {
  console.log(`Servidor activo en http://localhost:${port}/play`);

  // Abre el navegador Chrome automáticamente en la URL
  exec(`start chrome http://localhost:${port}/play`, (err) => {
    if (err) console.error('No se pudo abrir Chrome:', err);
  });
});
