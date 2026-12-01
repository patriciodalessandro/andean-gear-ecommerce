# Práctica integradora — Backend I, clase 15

**Reconstrucción aproximada**, no copia exacta de la computadora original.

## Estado alcanzado
- Express con CommonJS.
- Handlebars configurado (sin vistas funcionales implementadas todavía).
- MongoDB Atlas conectado con Mongoose antes de iniciar el servidor.
- Modelo de productos con `title`, `description`, `price`, `stock`, `status`, `code`, `category` y `thumbnails`.
- `GET /api/products` implementado y probado: respondió `{ "status": "success", "payload": [] }` con la base vacía.

## Cómo ejecutar
1. Instalar Node.js si no está instalado.
2. Abrir una terminal en esta carpeta.
3. Ejecutar `npm install`.
4. Copiar `.env.example` como `.env` y reemplazar la URI de ejemplo por tu conexión de MongoDB Atlas. **Nunca publicar `.env`**.
5. Ejecutar `npm start`.
6. En Postman: `GET http://localhost:8080/api/products`.

## Próximo paso de la clase
Implementar `POST /api/products`, aprendiendo a leer `req.body` y a usar `productModel.create()`.

## Advertencias
- Las versiones de dependencias del package.json son una reconstrucción orientativa, no las versiones verificadas de la PC de casa.
- No incluye `node_modules`, `.env` real, productos de MongoDB ni archivos que no quedaron documentados en la conversación.
- La conexión de Atlas que funcionó en la PC de casa usaba una **Legacy URI String** (`mongodb://` con tres hosts), porque el DNS local bloqueaba la consulta TXT de `mongodb+srv://`. En otra PC puede funcionar la URI SRV normal.
