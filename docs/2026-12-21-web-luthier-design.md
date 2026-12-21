# Web del luthier — diseño corto (aprobado 2026-12-21)

## Para qué
Web vitrina para dar a conocer el trabajo del hermano de Mariano como luthier (violines y restauraciones) y que lo contacten. No es e-commerce. Referencia de estilo: violincellomaker.com (limpio, clásico, foco en la persona y el taller).

## Objetivos
- Mostrar proyectos con fotos.
- Contar quién es y cómo trabaja (blog).
- Facilitar el contacto: email y WhatsApp.
- Costo cero.

## No-objetivos (por ahora)
Tienda, pagos, newsletter, formulario de contacto, videos, dominio propio.

## Secciones (ES + EN, selector de idioma)
- Inicio: foto grande, frase corta, últimos proyectos, última entrada del blog, botón WhatsApp.
- Proyectos: galería con filtro Violines / Restauraciones; ficha por proyecto con fotos y detalles (madera, barniz, tiempo).
- Blog: entradas sobre él y su proceso.
- Contacto: email y WhatsApp (enlaces mailto y wa.me).
- Botón WhatsApp fijo en todas las páginas.

## Enfoques considerados
1. Sitio estático editado a mano — gratis, pero el hermano no puede editar.
2. **Sitio estático + editor web (elegido)** — gratis, editable por ambos.
3. Constructor tipo Wix/Squarespace — cómodo, pero pago mensual.

## Cómo se construye (decisiones de Claude)
- Astro con i18n (es por defecto, en).
- GitHub Pages, dirección `<usuario>.github.io`.
- Pages CMS para editar desde el navegador; cada entrada tiene versión ES y EN.
- Fotos optimizadas para web; originales quedan en el Drive "Luteria".

## Contenido inicial (Drive "Luteria")
- Restauración Giovanni Capalbo: 69 fotos → elegir 15–20, antes/después.
- Violín julio 2026: 4 fotos.
- Violín agosto 2026: 4 fotos.
- Textos de ejemplo hasta tener los reales.

## Pendiente
Nombre de la web, email y número de WhatsApp, textos reales, cuenta de GitHub donde se publica.
