# Prompt para hacer una página como Orla

Cambia lo que está en MAYÚSCULAS, pégalo en tu asistente de código y pon tus fotos en `src/assets/images/`.

```text
Actúa como diseñador web y desarrollador front-end. Construye una tienda animada para mi marca MARCA, que vende PRODUCTO.

IMÁGENES
En src/assets/images/ tengo fotos con fondo transparente: NÚMERO prendas en su percha, tres modelos de cuerpo entero que las llevan puestas, y una bolsa de compras en dos partes (completa y solo el frente). Úsalas sin deformarlas. No dibujes ropa ni personas con código. Si te falta una foto, dímelo antes de seguir.

TECNOLOGÍA
Astro con TypeScript estricto y GSAP, instalados con npm. Sin React ni otros frameworks de interfaz.
- Un componente .astro por parte, con su HTML y sus estilos. La página solo los une.
- Prendas, looks y textos de la tienda en src/data, con tipos.
- Precios, bolsa, rutas y carrusel como funciones puras en src/lib, con pruebas.
- Las animaciones en src/scripts, un módulo por comportamiento.
- Nombres de código en inglés, sin innerHTML, sin any y sin números mágicos.
- ESLint, Stylelint, Prettier, Vitest, Playwright en computadora y celular, y accesibilidad con axe.

1. LOOKS
A la izquierda, tres modelos: la activa grande y las otras dos pequeñas y apagadas detrás. Las flechas las rotan en medio segundo, y la que da la vuelta pasa por detrás. A la derecha, el título del look y sus tres prendas con precio y botón. Al cambiar, cada columna sube dentro de su marco, una detrás de otra.

2. EL PERCHERO
Una barra a todo lo ancho con todas las prendas. Entran una por una y se balancean desde el gancho hasta quedar quietas. Conservan su proporción real entre sí. En celular se desliza con el dedo.

3. LA PRENDA
Al tocar una, sale del perchero balanceándose y crece hasta quedar en grande. Las demás se desvanecen sin irse. Al lado aparecen nombre, precio, color, descripción, tallas y el botón de añadir. Sin talla elegida, avisa con un mensaje claro.

4. AÑADIR A LA BOLSA, EN 1.7 SEGUNDOS
La bolsa sube desde abajo. La prenda se levanta, se inclina, hace un arco y cae entre las dos partes de la bolsa, de modo que el frente la tapa. El contador del menú cambia justo cuando aterriza. La prenda reaparece en su lugar y la bolsa se va.

5. TU BOLSA
Lista con foto, talla, cantidad, quitar y subtotal, junto a la modelo que lleva la última prenda. "Seguir comprando" empuja esta vista hacia la derecha. "Finalizar compra" solo muestra que es una demostración.

REGLAS
- Cada vista tiene su dirección con # y el botón de atrás funciona.
- La bolsa se guarda en el navegador.
- Todo se puede hacer con el teclado y los cambios se anuncian a lectores de pantalla.
- Revisa en 390 px, 820 px y 1366 px: sin desborde y sin texto tapado.
- Si la persona tiene activado "reducir movimiento", cambia todo sin animaciones.
- No inventes testimonios, descuentos ni cifras.
- Al terminar, toma capturas dentro de cada transición, no solo al final, y corrige lo que se vea mal.
```
