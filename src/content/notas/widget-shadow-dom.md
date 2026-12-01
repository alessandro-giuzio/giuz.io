---
title: 'Shadow DOM: un widget que el tema del cliente no rompe'
description: 'Cómo meto un widget en cualquier tema sin que se rompa nada: shadow DOM, qué atraviesa la frontera y una API de estilos con propiedades CSS personalizadas.'
pubDate: 2026-12-01
tags: [css, web-components, wordpress]
draft: false
---

Si habéis metido alguna vez un widget de terceros en la web de un cliente, conocéis la escena: el calendario sale con los botones del tema, el formulario hereda unos márgenes rarísimos o, al revés, el CSS del widget cambia la tipografía de toda la página.

Con [Hitzordu](/proyectos/hitzordu/), mi widget de reservas para WordPress, me puse una regla desde el principio: tenía que funcionar dentro de cualquier tema sin tocar el tema. Así es como lo resolví.

## El problema: dos hojas de estilo que se pisan

El CSS de un tema de WordPress está pensado para el tema, no para lo que metáis dentro. Un `button { border-radius: 0 }` o un `p { margin-bottom: 2rem }` en el tema se aplica también a los botones y párrafos del widget.

Y funciona en las dos direcciones. Si el widget trae su propio CSS con selectores genéricos, puede cambiar cosas fuera de él. Las soluciones de siempre (prefijos larguísimos, `!important` por todas partes) aguantan hasta que llega el siguiente tema.

## Shadow DOM en dos frases

El shadow DOM es un trozo de HTML con su propio ámbito de estilos, colgado de un elemento de la página. Los selectores de fuera no entran, y los de dentro no salen ([MDN lo explica con ejemplos](https://developer.mozilla.org/es/docs/Web/API/Web_components/Using_shadow_DOM)).

En Hitzordu, el widget es un componente de Vue publicado como custom element con [`defineCustomElement`](https://vuejs.org/guide/extras/web-components). En la página solo hay una etiqueta:

```html
<hitzordu-widget api-url="…" meeting-type="…"></hitzordu-widget>
```

Vue mete los estilos del componente dentro del shadow root (por eso el archivo se llama `.ce.vue`), así que el `button { border-radius: 0 }` del tema ya no llega a los botones del calendario.

## Lo que sí atraviesa la frontera

Aquí está el detalle que más gente se pierde: el shadow DOM aísla los **selectores**, pero no la **herencia**. Las propiedades que se heredan, como `font-family`, `color` o `line-height`, pasan del elemento de fuera a lo de dentro, igual que en el resto del documento.

Eso es una ventaja si lo usáis a propósito. En Hitzordu, la tipografía y el color del texto vienen del tema por defecto:

```css
:host {
  font-family: var(--hitzordu-font, inherit);
  color: var(--hitzordu-text, inherit);
}
```

[`:host`](https://developer.mozilla.org/es/docs/Web/CSS/Reference/Selectors/:host) es el propio `<hitzordu-widget>` visto desde dentro. Con `inherit`, el widget se ve como parte de la web, no como un iframe pegado encima.

Las propiedades CSS personalizadas (las variables, `--algo`) también se heredan y cruzan la frontera ([MDN](https://developer.mozilla.org/es/docs/Web/CSS/Guides/Cascading_variables/Using_custom_properties)). Y esa es la puerta que dejo abierta a propósito.

## Una API de estilos con propiedades CSS

En lugar de dejar que el tema toque las clases internas, el widget lee unas pocas propiedades con un valor por defecto razonable:

```css
:host {
  --_accent: var(--hitzordu-accent, #1d4ed8);
  --_radius: var(--hitzordu-radius, 0.75em);
}
```

Para adaptarlo a la marca del cliente basta una línea en el CSS del tema:

```css
hitzordu-widget {
  --hitzordu-accent: #0f766e;
}
```

Hay diez propiedades en total: color de acento, color del texto sobre el acento, fondo, bordes, texto secundario, radio, ancho máximo, tamaño de letra, tipografía y color del texto. Todo lo demás es interno y puedo cambiarlo sin romper ninguna web que lo use.

Un detalle más: el widget es un contenedor (`container-type: inline-size`) y adapta su diseño al hueco que le dejan, no al ancho de la pantalla. Así funciona igual en el contenido principal que en una barra lateral estrecha.

## Dos sorpresas de los temas reales

**La raíz al 62,5 %.** Algunos temas ponen `html { font-size: 62.5% }` para que `1rem` valga 10 píxeles. Un widget que mida todo en `rem` sale diminuto. Hitzordu fija su tamaño base así:

```css
:host {
  font-size: var(--hitzordu-font-size, max(1rem, 16px));
}
```

Nunca baja de 16 píxeles, aunque el tema haya reducido la raíz. Y en un tema con la raíz normal, si el visitante ha subido el tamaño de letra del navegador, `1rem` es mayor y el widget crece con él.

**Un recuadro alrededor de todo el widget.** En cada paso, el script mueve el foco a un título dentro del shadow DOM, para que el lector de pantalla anuncie dónde está. Cuando eso pasa, el navegador también considera enfocado al elemento anfitrión. Muchos temas dibujan entonces un contorno cuadrado alrededor de todo el widget. Lo quito solo en el anfitrión:

```css
:host(:focus),
:host(:focus-visible) {
  outline: none !important;
}
```

Los controles de dentro mantienen su propio anillo de foco, así que se sigue usando bien con teclado.

## Cuándo no lo usaría

El shadow DOM sirve para piezas que se instalan en muchas webs que no controláis: widgets, embeds, plugins. Para los componentes de un tema que hacéis vosotros, donde queréis que el CSS del tema lo controle todo, el aislamiento estorba más que ayuda.

## Checklist antes de meter un widget en el tema de un cliente

- ¿El CSS del tema cambia algo dentro del widget? Probadlo con dos o tres temas muy distintos.
- ¿El CSS del widget cambia algo fuera de él?
- ¿Hereda la tipografía y el color del tema, o los impone?
- ¿Se puede adaptar a la marca sin tocar el código, con unas pocas propiedades documentadas?
- ¿Se ve bien con la raíz al 62,5 % y con la letra del navegador ampliada?
- ¿El foco se ve en cada control, y no hay contornos raros alrededor de todo el widget?
- ¿Funciona en una columna estrecha?

Si queréis una pieza así para un proyecto vuestro, con vuestro nombre, es justo lo que hago en [desarrollo white-label](/#white-label). El código de Hitzordu está en [GitHub](https://github.com/alessandro-giuzio/hitzordu), con licencia GPL.
