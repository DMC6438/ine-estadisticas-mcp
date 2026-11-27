# INE Estadísticas Oficiales — MCP para ChatGPT

Servidor MCP HTTP sin autenticación, preparado para desplegar en Vercel. Ofrece cinco herramientas de lectura que consultan la API pública del Instituto Nacional de Estadística (INE).

> Esta es una **adaptación JavaScript**, no el servidor Python original de [es-ine/mcp](https://github.com/es-ine/mcp). Utiliza los mismos endpoints de datos públicos, pero no reproduce exactamente la validación con estado entre pasos del proyecto original.

## Publicar en GitHub y Vercel

1. Crea un repositorio nuevo de GitHub, por ejemplo `ine-estadisticas-mcp` (público o privado).
2. Descomprime el ZIP y sube **los archivos de esta carpeta a la raíz del repositorio**: `package.json`, `vercel.json`, `worker.js`, `api/mcp.js` y este README. No subas la carpeta `ine-vercel` como un nivel adicional.
3. En Vercel, elige **Add New → Project → Import Git Repository** y selecciona ese repositorio.
4. Usa **Framework Preset: Other** y deja **Root Directory: `./`**. No requiere variables de entorno ni comando de compilación.
5. Pulsa **Deploy**. Comprueba que la URL de producción responde.
6. En ChatGPT: **Plugins → Add → Add custom MCP server**, introduce `https://TU-PROYECTO.vercel.app/mcp`, elige **No authentication**, revisa los permisos y crea el plugin.

La URL de Vercel debe ser pública y no tener Deployment Protection activado para esta conexión sin autenticación. No expongas secretos ni información interna en este servicio.

## Herramientas

- `ine_select_operation`: buscar operaciones estadísticas.
- `ine_select_multiple_tables`: localizar tablas.
- `ine_select_multiple_table_groups`: identificar variables.
- `ine_select_multiple_values`: obtener valores y códigos de filtro.
- `ine_select_multiple_table_data`: recuperar observaciones y URL de fuente.

El uso previsto sigue esta secuencia. En cada respuesta, cita la URL oficial de tabla y el periodo de los datos. Los filtros `tv` deben usar `FK_Variable:Id` tal como los devuelve la API.

## Prueba local básica

Con Node.js 20 o superior:

```bash
node --check worker.js
node --check api/mcp.js
```

La función HTTP pública se despliega en `/api/mcp` y `vercel.json` permite utilizar `/mcp` en ChatGPT.

## Fuente y condiciones

Fuente de datos: [API JSON del INE](https://www.ine.es/dyngs/DataLab/manual.html?cid=66). El código de referencia del INE es [es-ine/mcp](https://github.com/es-ine/mcp). Solo realiza consultas de lectura. Al carecer de autenticación, cualquier persona que conozca el endpoint puede hacer consultas, lo que podría consumir cuota de Vercel.
