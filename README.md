# Panelsecc | Placas antihumedad en Balcarce

Landing page para Panelsecc, un comercio de placas antihumedad y revestimientos de Balcarce, Buenos Aires. Muestra los productos, los trabajos realizados y cómo trabajan, y lleva todas las consultas a **WhatsApp** con el mensaje ya escrito.

**Sitio en vivo: [genson01.github.io/panelsecc](https://genson01.github.io/panelsecc/)**

Estado: **maqueta en desarrollo**. Los textos marcados como "pendiente" se completan con las respuestas del formulario del cliente.

## Funcionalidades

- **Comparador antes/después:** se desliza con el mouse, con el dedo o con las flechas del teclado.
- **Consultas por WhatsApp:** cada producto abre el chat con su propio mensaje, y el formulario de presupuesto arma el mensaje con nombre, ciudad, ambiente, producto y medidas.
- **Galería de trabajos con lightbox.**
- **Slider con fotos del local** en Nosotros: flechas, puntos, deslizar con el dedo o flechas del teclado.
- **Menú hamburguesa** en celulares: se cierra al tocar un link, con Escape o al agrandar la ventana.
- **Botón de WhatsApp flotante** y diseño responsive.

## Estructura

```
index.html          página
css/styles.css      estilos (paleta de la marca en :root)
js/main.js          menú, WhatsApp, comparador y galería
assets/images/      logo y fotos (sacadas del Instagram del cliente)
docs/               script del formulario de Google para el cliente
_leads/             herramientas e informes de búsqueda de clientes (no son parte de la web)
```

## Datos a confirmar

- Número de WhatsApp (en `js/main.js`, constante `WA`)
- Horarios, formas de pago, zonas, años de experiencia, garantía y preguntas frecuentes
- Foto de cielorrasos
- Dominio (no tiene; la marca está registrada)
