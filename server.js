const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;
// Publica los archivos de la carpeta del proyecto
app.use(express.static(__dirname));
app.listen(PORT, () => {
  console.log(`Servidor activo en http://localhost:${PORT}`);
});