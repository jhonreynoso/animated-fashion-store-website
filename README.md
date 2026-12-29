<div align="center">

# 👗 Orla

**Una tienda de ropa que se compra por looks. Las modelos se turnan, la prenda sale del perchero balanceándose y cae dentro de la bolsa.**

Astro · TypeScript estricto · GSAP · Probada en computadora y celular

[Empieza aquí](#empieza-en-un-minuto) · [Hazla tuya](#hazla-tuya) · [Prompts](#prompts) · [Cómo funciona](#cómo-funciona) · [Código](#cómo-está-hecho-el-código) · [Publícala](#publícala)

<img src="screenshots/demo.webp" alt="Recorrido por la tienda Orla" width="100%">

</div>

Es una página de ejemplo para una tienda de ropa. Sirve también para zapatos, joyas, lentes o cualquier producto que se combine. Aquí está todo: el código, las fotos y los prompts para hacer la tuya.

## Lo que trae

<table>
<tr>
<td width="50%"><img src="screenshots/1.jpg" alt="Looks"><br><b>Looks</b><br>Tres modelos en un carrusel. Al cambiar de look, sus piezas suben una detrás de otra.</td>
<td width="50%"><img src="screenshots/2.jpg" alt="El perchero"><br><b>El perchero</b><br>Las prendas entran balanceándose y conservan su proporción real entre sí.</td>
</tr>
<tr>
<td width="50%"><img src="screenshots/3.jpg" alt="La prenda"><br><b>La prenda</b><br>Tocas una y sale del perchero hasta quedar en grande, con sus tallas al lado.</td>
<td width="50%"><img src="screenshots/4.jpg" alt="La bolsa"><br><b>La bolsa</b><br>Cantidades, subtotal y la modelo que lleva puesta la última prenda.</td>
</tr>
</table>

**En el celular** cada vista se reacomoda y el perchero se desliza con el dedo:

<img src="screenshots/mobile.jpg" alt="La tienda Orla en el celular" width="100%">

## Empieza en un minuto

Necesitas [Node.js](https://nodejs.org) 22.23.4 o más nuevo. Con nvm, `nvm install` lee la versión correcta del proyecto.

```bash
git clone https://github.com/jhonreynoso/animated-fashion-store-website.git
cd animated-fashion-store-website
npm install
npm run dev
```

Abre `http://localhost:4321`. Cada cambio que guardes se ve al instante.

## Hazla tuya

### El camino corto: que lo haga la IA

Abre tu asistente de código dentro de la carpeta, pega [este prompt](prompts/3-your-brand.md) y dale tu marca, tus productos y tus fotos.

### El camino manual

**1. Haz tus fotos.** Usa [los prompts de imágenes](prompts/1-images.md). Cada prenda va sola, de frente, en su percha y con **fondo transparente**. Las modelos van de cuerpo entero, con las mismas prendas que vendes.

**2. Guárdalas en WebP**, recortadas al borde, dentro de `src/assets/images`: las prendas en `pieces`, las modelos en `models` y la bolsa en `bag`. Astro crea los tamaños para cada pantalla.

Si tu foto no trae transparencia, haz dos copias idénticas, una sobre negro y otra sobre blanco, y ejecuta:

```bash
pip install pillow numpy
python3 tools/matte.py negro.jpg blanco.jpg src/assets/images/pieces/mi-prenda.webp
```

**3. Cambia los datos.** Todo lo que se vende está en `src/data`. Las prendas están en [`products.ts`](src/data/products.ts):

| Campo                                      | Qué es                                                                       |
| ------------------------------------------ | ---------------------------------------------------------------------------- |
| `id`                                       | Nombre corto y único, en minúsculas y con guiones. Aparece en el enlace      |
| `name`, `category`, `description`, `price` | Lo que se lee en la tienda                                                   |
| `color`, `material`                        | El punto de color y el texto que lo acompaña                                 |
| `image`                                    | La foto dentro de `src/assets/images`, sin `.webp`                           |
| `relativeHeight`                           | Alto comparado con la prenda más larga, que vale 1                           |
| `hasSizes`                                 | `true` si lleva talla y cuelga del perchero. `false` para bolsos y similares |

Los looks están en [`looks.ts`](src/data/looks.ts): una modelo, un título y tres prendas. El nombre de la tienda y la moneda, en [`site.ts`](src/data/site.ts). Los colores, al inicio de [`global.css`](src/styles/global.css).

**4. Revísala en tu celular** antes de enseñarla.

## Prompts

| Prompt                                        | Para qué                                        |
| --------------------------------------------- | ----------------------------------------------- |
| [Imágenes](prompts/1-images.md)               | Hacer prendas, modelos y bolsa con la misma luz |
| [Página desde cero](prompts/2-page.md)        | Pedir una tienda parecida, vista por vista      |
| [Adaptar a tu marca](prompts/3-your-brand.md) | Cambiar este código sin tocarlo tú              |

## Cómo funciona

<details>
<summary><b>El carrusel de looks</b></summary>

Cada modelo ocupa un lugar: centro, izquierda o derecha. Las flechas solo cambian ese lugar, y CSS anima el tamaño y la posición. La que da la vuelta pasa por detrás de las demás.

</details>

<details>
<summary><b>La prenda que cae en la bolsa</b></summary>

La bolsa son dos fotos: la bolsa completa y solo su frente. La prenda se mueve entre las dos, así que al bajar queda tapada por el frente y parece entrar de verdad. El contador cambia cuando la prenda aterriza, no antes.

</details>

<details>
<summary><b>La prenda que sale del perchero</b></summary>

El código mide dónde cuelga la prenda y dónde va a quedar. Luego la mueve de un punto al otro mientras se balancea desde el gancho.

</details>

<details>
<summary><b>Los enlaces</b></summary>

Cada vista tiene su dirección, como `#rail` o `#piece-emerald-dress`. El botón de atrás funciona y se puede compartir una prenda. La bolsa se guarda en el navegador de cada persona.

</details>

Si alguien tiene activado "reducir movimiento" en su equipo, todo cambia al instante, sin las animaciones. También se puede comprar solo con el teclado, y los lectores de pantalla anuncian cada cambio de la bolsa.

## Cómo está hecho el código

Cada parte es un componente de [Astro](https://astro.build) con su HTML y sus estilos. El navegador recibe el HTML ya hecho y solo descarga el JavaScript de las interacciones.

```text
src/
  pages/        La página: solo une las vistas
  layouts/      Metadatos, tipografías y precarga
  components/   Una carpeta por vista: looks, rail y bag
  data/         Prendas, looks y datos de la tienda, con tipos
  lib/          Precios, bolsa, rutas y carrusel, sin tocar la pantalla
  scripts/      Un módulo por comportamiento
  assets/       Las fotos
  styles/       Variables y estilos generales
tests/          Pruebas en el navegador
tools/          Quitar el fondo y separar el frente de la bolsa
prompts/        Los prompts, listos para copiar
```

| Comando            | Qué hace                                               |
| ------------------ | ------------------------------------------------------ |
| `npm run dev`      | Abre la página mientras trabajas                       |
| `npm run build`    | Revisa los tipos y crea la versión final en `dist/`    |
| `npm run check`    | Formato, ESLint, Stylelint, tipos y pruebas unitarias  |
| `npm run test:e2e` | Pruebas en el navegador, con revisión de accesibilidad |

La primera vez, instala el navegador de las pruebas con `npx playwright install chromium`. GitHub repite todas las revisiones en cada cambio.

## Publícala

**Con GitHub Pages:**

1. Entra a **Settings**, luego a **Pages**, y en **Source** elige **GitHub Actions**.
2. Entra a **Actions**, abre **Deploy to GitHub Pages** y presiona **Run workflow**.

Con una cuenta gratis, el repositorio debe ser público.

**Con Netlify:** corre `npm run build` y arrastra la carpeta `dist` a [Netlify Drop](https://app.netlify.com/drop).

## Si algo no sale bien

| Problema                                   | Solución                                                                                                       |
| ------------------------------------------ | -------------------------------------------------------------------------------------------------------------- |
| La página avisa que falta una foto         | Revisa que el archivo esté en `src/assets/images` y se llame igual que en los datos, con las mismas minúsculas |
| Una prenda se ve enorme o diminuta         | Ajusta su `relativeHeight`                                                                                     |
| La prenda cae por delante de tu bolsa      | Cambia el contorno `PANEL` y `HANDLE` en `tools/bag_front.py` y vuelve a crear el frente                       |
| La bolsa muestra una modelo que no combina | Pon la prenda en algún look de `looks.ts`                                                                      |

## Antes de usarla con un cliente

- La bolsa suma, pero no cobra ni envía nada. Conéctala a WhatsApp o a tu sistema de pagos.
- No revisa inventario: todas las tallas aparecen disponibles.
- La marca, los textos y los precios son inventados. Cámbialos todos.
- Usa fotos reales de las prendas cuando las tengas. Una foto de IA no debe prometer una tela o un corte distinto al que se entrega.

## Más páginas como esta

- 🍕 [Brasa, una pizzería](https://github.com/jhonreynoso/animated-pizza-website)
- 🍝 [Sugo, un restaurante de pasta](https://github.com/jhonreynoso/animated-pasta-restaurant-website)

## Créditos

Hecha por [@jhonreynoso.ai](https://www.instagram.com/jhonreynoso.ai/). Las fotos se generaron con ChatGPT; las personas no existen. Está construida con [Astro](https://astro.build) y las animaciones usan [GSAP](https://gsap.com), que tiene [su propia licencia](https://gsap.com/standard-license).
