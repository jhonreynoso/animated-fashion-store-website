# Imágenes de la página Orla

Úsalos en ChatGPT, en el mismo chat y en orden. Primero las prendas: después las modelos se visten con ellas.

## Cada prenda

```text
Crea una imagen: fotografía de catálogo hiperrealista de un vestido largo de satén verde esmeralda, con tirantes finos y escote drapeado, colgado de una percha de madera clara con gancho metálico. Vista exactamente de frente, prenda completa, centrada y sin recortar. Luz suave de estudio desde arriba a la izquierda, textura de la tela visible. Fondo transparente. Sin persona, sin maniquí, sin sombra, sin texto. Imagen vertical 2:3.
```

Repite en el mismo chat cambiando solo la prenda:

```text
La misma foto, con la misma percha, la misma luz y fondo transparente, pero con un abrigo cruzado de lana verde oliva, largo y con cinturón.
```

## Los bolsos

```text
Con la misma luz y fondo transparente: un bolso de mano pequeño y estructurado de piel color chocolate, con asa superior y cierre dorado. De frente, completo, sin percha, sin logo y sin texto.
```

## Las modelos

Pídelas en el mismo chat para que lleven exactamente tus prendas.

```text
Crea una imagen: fotografía de moda de cuerpo entero de una mujer adulta de pelo largo castaño que camina hacia la cámara. Lleva el vestido esmeralda, el blazer caramelo sobre los hombros y el bolso chocolate de este chat, sin cambiarles nada. De la cabeza a los pies, sin recortar, con aire arriba y abajo. Misma luz de estudio. Fondo transparente. Sin texto. Imagen vertical 2:3.
```

Usa personas inventadas. No pidas a nadie famoso ni a nadie que conozcas sin su permiso.

## La bolsa de compras

```text
Crea una imagen: fotografía de producto de una bolsa de compras de papel verde oscuro, abierta y vacía, vista de frente y un poco desde arriba para que se vea el interior. Dos asas de cordón negro, una delante y otra detrás. En el frente, solo la palabra "ORLA" en letras crema con serifa. Fondo transparente, sin sombra. Imagen cuadrada 1:1.
```

La página necesita dos fotos de la bolsa: completa y solo el frente. La segunda sale de la primera:

```bash
pip install pillow
python3 tools/bag_front.py src/assets/images/bag/shopping-bag.webp src/assets/images/bag/shopping-bag-front.webp
```

El contorno del frente está escrito para esta bolsa. Con otra foto, cambia los puntos `PANEL` y `HANDLE` del programa.
