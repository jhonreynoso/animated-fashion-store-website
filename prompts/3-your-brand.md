# Prompt para adaptar este código a tu marca

Abre tu asistente de código dentro de esta carpeta y pega esto. Cambia lo que está en MAYÚSCULAS.

```text
Lee README.md, src/data y src/components, y explícame en pocas líneas cómo está armado. Después adáptalo a mi marca:
- Marca: NOMBRE
- Mis fotos: están en CARPETA y se llaman ARCHIVOS
- Productos, con categoría, color, material, descripción, precio y si llevan talla: LISTA
- Looks, con su título y sus tres productos: LISTA
- Moneda: SÍMBOLO
- Botón final: ACCIÓN (WhatsApp o tienda en línea) con este dato: ENLACE O NÚMERO

Guarda las fotos en src/assets/images como WebP con transparencia y recortadas al borde. Cambia productos, looks y precios en src/data, no dentro de los componentes. Los colores están al inicio de src/styles/global.css: elígelos a partir de mis fotos y revisa que el texto se lea bien. No toques las animaciones si no hace falta.

Al terminar, corre npm run check y npm run test:e2e. Las pruebas mencionan productos de ejemplo: actualízalas con los míos. Toma capturas en celular (390 px) y computadora (1366 px) y corrige lo que se vea mal.
```
