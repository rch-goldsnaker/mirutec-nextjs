# Portafolio de demostraciones

La sección `#demos` está disponible en `/es#demos` y `/en#demos`. Mantiene la identidad visual de Mirutec y reúne once proyectos: siete aplicaciones de negocio, una colección de tres landings y tres experiencias 3D. Las demostraciones se identifican como conceptos ficticios, sin presentarlas como clientes o resultados comerciales reales.

## Enlaces

| Proyecto | Web pública | Panel demo |
| --- | --- | --- |
| Lúmina Dental | https://dental.mirutec.net/ | `/recepcion/` |
| NODO · Comercio | https://comercio.mirutec.net/ | `/comercial/` |
| Miga · Restaurante | https://restaurante.mirutec.net/ | `/cocina/` |
| Sora · Hotel | https://hotel.mirutec.net/ | `/recepcion/` |
| RUTA · Taller | https://taller.mirutec.net/ | `/taller/` |
| UMBRAL · Inmobiliaria | https://inmobiliaria.mirutec.net/ | `/gestion/` |
| PAUSA · Estancias | https://estancias.mirutec.net/ | `/anfitrion/` |
| Mirutec · Landings | https://landing.mirutec.net/ | No aplica |
| Mirutec Restaurant · 3D | https://restaurant.mirutec.net/ | No aplica |
| Mirutec Home · 3D | https://smarthome.mirutec.net/ | No aplica |
| Mirutec Drive · 3D | https://smartcar.mirutec.net/ | No aplica |

El dominio de landings es **landing** en singular. Sus enlaces directos son `/alba/`, `/petalo/` y `/norte/`. Miga utiliza **restaurante**; **restaurant** corresponde al proyecto 3D anterior. Las rutas de los paneles se añaden al dominio de su respectivo demo y son vistas públicas de demostración.

## Mantener la sección

- `lib/demo-projects.ts`: marcas, grupos, dominios y rutas. Todas las tarjetas leen este registro.
- `components/DemoProjects.tsx`: filtros accesibles, contador de resultados, tarjetas y colección de landings. Los filtros no guardan datos ni realizan solicitudes a servicios externos.
- `dictionaries/es.json` y `dictionaries/en.json`: textos, categorías, etiquetas y descripciones de las imágenes. Mantener ambas estructuras sincronizadas.
- `public/demos/`: capturas JPEG de las páginas publicadas. Las siete aplicaciones y los tres ejemplos de landing se capturaron desde sus despliegues; los tres proyectos 3D conservan sus capturas anteriores. Las capturas muestran las interfaces, no son fotografías de clientes de Mirutec.
- `components/LandingPage.tsx`: acceso al portafolio desde el menú y la portada. El cambio de idioma conserva la ruta de ancla para continuar en la misma sección.

Para añadir un demo: incorporar su registro, una captura, sus textos en ambos idiomas y, si corresponde, un icono en el componente. Revisar la web y las rutas directamente antes de publicar. No incluir credenciales, información privada ni datos de clientes en las imágenes.

## Verificar

```bash
pnpm install --frozen-lockfile
pnpm lint
pnpm exec tsc --noEmit
pnpm build
pnpm start
```

Revisar `/es#demos` y `/en#demos` en escritorio y móvil: los cuatro filtros, los contadores, los enlaces de cada tarjeta, los tres ejemplos de landing, el menú móvil y el cambio de idioma. Los destinos externos deben usar HTTPS y abrirse en una nueva pestaña con `noopener noreferrer`. Comprobar también las imágenes a través de `next/image`.

La aplicación conserva la configuración existente de Next.js, su proxy de idioma y su despliegue habitual. Esta actualización no añade backend de negocio, formularios nuevos, variables de entorno ni dependencias.

### Verificación inicial

Se comprobaron los 21 destinos HTTPS del registro: once portadas de proyectos, siete paneles demo y tres landings. Todos devolvieron HTTP 200. En el navegador se revisaron los cuatro filtros, sus contadores, el menú móvil y el cambio de idioma conservando `#demos`; ambas versiones mostraron los proyectos y las rutas esperadas, sin errores de consola en el recorrido revisado. La disponibilidad de servicios externos puede cambiar después de esta comprobación.
