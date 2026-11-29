# hello-server

Servidor HTTP mínimo en Node.js, sin dependencias (requiere Node 18+).

```bash
node server.mjs                       # http://127.0.0.1:3000
PORT=8080 HOST=0.0.0.0 node server.mjs  # accesible desde la red, puerto 8080
```

## Rutas

| Método | Ruta      | Respuesta                                   |
|--------|-----------|---------------------------------------------|
| GET    | `/`       | `Hello World!` (texto plano)                |
| GET    | `/health` | `{"status":"ok","uptime":...}`              |
| GET    | `/time`   | `{"now":"2026-11-29T..."}`                  |
| GET    | `/hello`  | `{"message":"Hola, mundo!"}` — acepta `?name=` |

Cualquier otra ruta devuelve `404` en JSON.
