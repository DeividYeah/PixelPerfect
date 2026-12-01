# AforoYa · Pixel Perfect (Misión 5)

Landing page de **AforoYa**, nuestro proyecto de Proyectos III: una app que muestra el aforo real de los gimnasios de Madrid usando los datos de los tornos de entrada.

Está hecha con **Tailwind CSS v4** y Vite. Es responsive (móvil, tablet y escritorio), tiene modo oscuro y usa una paleta propia en azul pavo real.

## Cómo arrancarla

```
npm install
npm run dev
```

y abre la dirección que sale en la terminal (normalmente http://localhost:5173).

## Estructura

- `index.html`: toda la maqueta de la página (cabecera, héroe, cómo funciona, aforo, planes y pie).
- `src/style.css`: configuración de Tailwind v4. `@import "tailwindcss"`, la variante `dark` y mis tokens en `@theme`.
- `src/gimnasios.js`: datos de 3 gimnasios de ejemplo y la función `colorAforo` (semáforo).
- `src/main.js`: pinta las tarjetas de aforo, abre y cierra el menú del móvil y cambia el tema claro/oscuro.
- `vite.config.js`: Vite con el plugin `@tailwindcss/vite`.

## Decisiones

- **Tailwind v4 CSS-first**: no hay `tailwind.config.js`. Los colores (`pavo-50` a `pavo-900`, `noche`, `libre`, `medio`, `lleno`), las fuentes, el radio de las tarjetas y la animación están en `@theme` dentro de `style.css`.
- **Mobile-first**: las clases sin prefijo son para el móvil y luego `md:` (768px) y `lg:` (1024px) añaden columnas o agrandan el título.
- **Grid para las rejillas y flex para alinear**: las secciones de tarjetas (cómo funciona, aforo y planes) son `grid` que pasa de 1 a 3 columnas con `md:grid-cols-3`. La cabecera, los botones y el contenido de cada tarjeta usan `flex`.
- **Modo oscuro con botón**: con `@custom-variant dark` el modo oscuro depende de la clase `.dark` en `<html>`, que pone y quita el botón "Tema". Se guarda en `localStorage`.
- **Bonus**: animación `entrada` con `@keyframes` dentro de `@theme`, que crea la utilidad `animate-entrada` (la uso en el héroe).

## Uso de IA

He usado **Claude** (Claude Code) para generar la página. La estructura, el HTML con las clases de Tailwind, los tokens y el JavaScript los generó la IA y yo los revisé.

Prompts reales:

1. «quiero que lo hagas de manera simple, de forma que no se me complique mucho la defensa, puedes hacerlo de AforoYa»
2. «con que me lo hagas funcional y por ejemplo de un color azul pavo real me conformo»

Cómo lo verifiqué: arranqué el proyecto con `npm run dev`, lo miré a 360px, 768px y 1280px con las herramientas de desarrollo del navegador, probé el menú del móvil y el botón de tema, y comprobé que no hay scroll horizontal y que se lee bien en los dos temas.

A mano: elegí el producto (AforoYa) y el color, revisé los textos y los ajusté a nuestro proyecto.

## Autopsia

1. **Modo oscuro con clase en vez de automático.** Tailwind v4 por defecto usa `prefers-color-scheme` (el tema del sistema). Lo cambié a la clase `.dark` con `@custom-variant` para poder enseñarlo con un botón. La alternativa descartada era dejarlo automático: es menos código, pero no se puede cambiar desde la página.
2. **Tarjetas de aforo generadas con JavaScript.** Las tres tarjetas salen de un array con `map` y `join` en `main.js` en vez de escribirlas en el HTML. Descarté copiarlas a mano porque el color del semáforo depende del porcentaje y así lo calcula `colorAforo` en un solo sitio. Lo malo es que esas clases de Tailwind están dentro de un string de JS, aunque Tailwind las detecta igual porque lee también los `.js`.
