---
slug: como-funciona-la-web
title: "¿Qué pasa al abrir una página web?"
description: "Sigue el recorrido desde que tocas un enlace hasta que ves la página, y aprende a distinguir una respuesta lenta de una descarga pesada."
---

Imagina que abres el menú de una cafetería desde un enlace. Lo que ves como una sola página puede llegar en varias partes. El navegador primero busca dónde pedir el menú, recibe un documento y, a partir de él, carga lo que necesita para mostrarlo.

## Del enlace a la respuesta

En una dirección como `https://cafeteria.example/menu`, el dominio es `cafeteria.example` y la ruta es `/menu`. Si el navegador necesita resolver el dominio, el sistema DNS le ayuda a encontrar la dirección del servicio. Una vez establecida la conexión, el navegador envía una petición HTTP para obtener el menú. [MDN explica el recorrido de una petición](https://developer.mozilla.org/es/docs/Learn_web_development/Getting_started/Web_standards/How_the_web_works).

El servidor puede devolver un documento que ya tiene preparado o generarlo en ese momento. Por ejemplo, podría consultar qué platos están disponibles hoy antes de responder. La respuesta incluye un código de estado. Un `200` indica que la petición tuvo éxito. Un `404` indica que el recurso solicitado no se encontró.

## Cómo aparece el menú en pantalla

El HTML organiza el contenido en títulos, párrafos y enlaces. El CSS define cómo se ve en distintas pantallas. JavaScript puede agregar interacciones como un filtro para ver únicamente los platos vegetarianos. Las fotos, las fuentes y algunas hojas de estilo suelen llegar en solicitudes separadas. El navegador también puede reutilizar archivos guardados en caché si siguen siendo válidos.

Por eso podrías empezar a leer los nombres de los platos mientras todavía se descargan las fotos. Si el sitio pide los precios por separado, el documento también puede aparecer antes de que los botones de compra estén listos.

## Qué revisar cuando la página tarda

Abre la pestaña **Red** de las herramientas del navegador y recarga. Compara el documento principal con la imagen más pesada. Si el documento pasa mucho tiempo esperando el primer byte, revisa el tiempo de respuesta y la latencia de la conexión. Si la espera está en la descarga de una foto, prueba una versión más pequeña y vuelve a medir en las mismas condiciones. [Referencia del panel Red de Chrome DevTools](https://developer.chrome.com/docs/devtools/network/reference/#timing-explanation).

Haz la prueba con Wi-Fi y con datos móviles. Anota qué tarda en aparecer, como el texto del menú, la foto o el botón para pedir. Esa observación te da un punto de partida para investigar.
