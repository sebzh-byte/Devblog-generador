# Mi dev-blog — API de generación de páginas estáticas

Convierte las notas del dev-blog en **HTML estático** (sin servidor ni base de datos):

- Una nota en Markdown → una página `.html`.
- El blog completo → un `.zip` con `index.html`, `post/<nombre>.html` y `style.css`.

Usa el mismo lector de Markdown del blog, así que entiende `:::nota`, `:::pensamiento`, código, imágenes y videos. Tiene una página en `/` para usarla sin escribir código.

## Rutas

| Método | Ruta | Qué hace |
|---|---|---|
| POST | `/api/page` | JSON `{ title, content, excerpt?, author?, tags?, cover? }` → HTML (`?download=1` lo descarga) |
| GET | `/api/site?source=URL` | Blog completo como `.zip` |
| GET | `/api/site?source=URL&format=json` | Lista de archivos que se generan |
| GET | `/api/preview?source=URL` | Vista previa de la portada (`&slug=` para una nota) |
| GET | `/api/health` | Estado del servicio |

`source` es la dirección de tu blog (lee `/api/posts` y `/api/settings`). Si pones la variable `BLOG_URL`, ya no hace falta mandarla.

## Correr en local

```powershell
npm run dev   # http://localhost:4200
```

## Desplegar en Vercel

1. Sube la carpeta a un repo de GitHub e impórtalo en Vercel.
2. En **Settings > Environment Variables** agrega `BLOG_URL` = la dirección de tu blog (ej. `https://mi-dev-blog.vercel.app`).
3. **Deploy**. No necesita base de datos.
