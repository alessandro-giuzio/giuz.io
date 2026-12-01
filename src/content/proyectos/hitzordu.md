---
title: Hitzordu, reservas de citas accesibles
description: Un widget de reservas para WordPress hecho en Vue que funciona con cualquier tema, nunca reserva dos veces la misma hora y se usa con teclado.
client: Proyecto propio · Código abierto
cover: ./images/hitzordu-calendario.png
coverAlt: El widget de Hitzordu mostrando el calendario del mes con los días que tienen horas libres.
year: 2026
stack: [Vue 3, TypeScript, PHP, WordPress, Pest]
repo: https://github.com/alessandro-giuzio/hitzordu
results: []
order: 1
draft: false
---

## Por qué lo construí

Los widgets de reservas de terceros pesan mucho, cuesta adaptarlos al diseño y guardan los datos de los visitantes en servidores ajenos. Hitzordu es una alternativa pequeña que se aloja en la propia web. _Hitzordu_ significa «cita» en euskera.

![El widget de Hitzordu: elegir un día en el calendario del mes](./images/hitzordu-calendario.png)

## Cuatro requisitos

- **Funciona dentro de cualquier tema.** El widget vive en un shadow DOM: el CSS del tema no lo rompe y el suyo no se escapa.
- **Nunca reserva dos veces la misma hora.** Cada reserva se comprueba en el servidor con un bloqueo en la base de datos, así que dos visitantes no pueden coger el mismo hueco a la vez.
- **Se usa con teclado y lector de pantalla.** El calendario sigue el patrón de rejilla de WAI-ARIA: una sola parada de tabulador, navegación con flechas y avisos de estado que se leen en voz alta.
- **Acierta con las zonas horarias.** Las horas se guardan en UTC y se muestran en la zona de cada persona, también cuando cambia el horario de verano.

![El widget de Hitzordu: elegir una hora del día seleccionado](./images/hitzordu-horas.png)

## Cómo está hecho

- Un componente de Vue 3 con TypeScript, publicado como custom element: `<hitzordu-widget>`.
- Una librería PHP sin framework con las reglas de huecos y reservas, con tests en Pest.
- Un plugin de WordPress con sus propias tablas, su API REST, los correos y las pantallas de administración.

El widget solo habla con una API JSON pequeña. Hoy la implementa el plugin de WordPress. La siguiente será una API en Laravel para webs estáticas, que reutiliza la misma librería y el mismo widget sin cambios.

## Qué hace

Para quien reserva: un calendario que solo muestra los días con horas libres, hasta dos meses vista; las horas en su propia zona horaria; un formulario corto y un correo de confirmación. El enlace para cancelar pide confirmar antes, así los escáneres de correo no cancelan la cita al abrir el mensaje.

Para quien gestiona la web: la lista de reservas, el horario de trabajo y los ajustes en el panel de WordPress, un aviso por correo de cada reserva nueva, protección contra spam y estilos que se cambian con unas pocas propiedades CSS.

## Estado

El plugin de WordPress funciona hoy, con WordPress 6.5 o superior y PHP 8.2 o superior. La API en Laravel está en camino. Todo el código está en GitHub, con licencia GPL-2.0 o posterior.
