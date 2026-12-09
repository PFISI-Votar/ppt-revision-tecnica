/*
  FULLSCREEN CON MOUSE3 EN FIREFOX:

  1. Escribir "about:config" en la barra de direcciones.
  2. Buscar "full-screen-api.mouse-event-allow-left-button-only" 
  3. Ponerlo en false. 
*/


/* =====================================================================
   CONTROLES DE LA PRESENTACIÓN VOTAR
   ---------------------------------------------------------------------
   Este archivo define TODOS los controles de la presentación y qué hace
   cada uno. Para cambiar un control, editá solo este archivo: no hace
   falta tocar presentacion-votar.html.

   IMPORTANTE: este archivo tiene que estar en la misma carpeta que
   presentacion-votar.html (se carga con <script src="controles.js">).
   Las notas del expositor (tecla N) viven en notas.js, en la misma carpeta.

   ---------------------------------------------------------------------
   CÓMO SE ESCRIBEN LOS CONTROLES
   ---------------------------------------------------------------------
   teclas  : lista de valores de event.key, tal cual los reporta el
             navegador. Distingue mayúsculas de minúsculas, por eso 'f' y
             'F' van los dos. Ejemplos: 'ArrowRight', 'ArrowLeft',
             ' ' (barra espaciadora), 'PageDown', 'PageUp', 'Home',
             'End', 'Escape', 'Enter', 'g', 'G'.
   mouse   : lista de botones del mouse. Nombres válidos:
               'izquierdo'  (alias 'mouse1')  click izquierdo
               'derecho'    (alias 'mouse2')  click derecho
               'central'    (alias 'mouse3')  click en la ruedita
               'atras'      (alias 'mouse4')  botón lateral de atrás
               'adelante'   (alias 'mouse5')  botón lateral de adelante
   rueda   : 'arriba' o 'abajo' = giro de la ruedita del mouse.
   deslizar: 'izquierda' o 'derecha' = swipe en pantallas táctiles.

   Una lista vacía ([]) o quitar la propiedad desactiva ese control.
   Una misma acción puede tener varios controles a la vez.
   Un mismo botón puede estar en más de una acción (se ejecutan todas),
   pero en general conviene que cada control haga una sola cosa.
   ===================================================================== */

window.CONTROLES = {

  /* Poner en true para ver en la consola del navegador (F12) cada botón
     del mouse que llega a la página y cada acción que se dispara.
     Sirve para diagnosticar un botón que "no anda". */
  depurar: false,

  /* -------------------------------------------------------------------
     ACCIONES DE LA PRESENTACIÓN
     ------------------------------------------------------------------- */
  acciones: {

    siguienteSlide: {
      descripcion: 'Avanza una diapositiva (un control = una diapositiva).',
      teclas: ['ArrowRight', ' ', 'PageDown'],
      mouse: ['izquierdo'],
      rueda: 'abajo',
      deslizar: 'izquierda'
    },

    anteriorSlide: {
      descripcion: 'Retrocede una diapositiva.',
      teclas: ['ArrowLeft', 'PageUp'],
      mouse: ['derecho'],
      rueda: 'arriba',
      deslizar: 'derecha'
    },

    primerSlide: {
      descripcion: 'Salta a la primera diapositiva.',
      teclas: ['Home']
    },

    ultimoSlide: {
      descripcion: 'Salta a la última diapositiva.',
      teclas: ['End']
    },

    pantallaCompleta: {
      descripcion: 'Entra o sale de pantalla completa.',
      teclas: ['f', 'F'],
      mouse: ['atras', 'central']            /* Mouse 4 */
    },

    mapaSlides: {
      descripcion: 'Abre o cierra el mapa con todas las diapositivas (para saltar a cualquiera).',
      teclas: ['g', 'G']
    },

    notas: {
      descripcion: 'Abre o cierra las notas del expositor de la diapositiva actual (el guión). Es un panel que ocupa el 50% de la pantalla y se arrastra con el mouse desde su barra superior. El texto está en notas.js.',
      teclas: ['n', 'N']
    },

    escape: {
      descripcion: 'Cierra lo que esté abierto, en este orden: imagen ampliada, mapa de diapositivas, notas; si no hay nada abierto, sale de pantalla completa.',
      teclas: ['Escape'],
      mouse: ['adelante']         /* Mouse 5 */
    }
  },

  /* -------------------------------------------------------------------
     RATÓN: AJUSTES DE LA RUEDITA Y DEL SWIPE
     ------------------------------------------------------------------- */
  rueda: {
    umbral: 25,        /* giro mínimo para que cuente (ignora temblores) */
    bloqueoMs: 380     /* pausa entre un giro y el siguiente, en milisegundos */
  },

  tactil: {
    umbralPx: 50       /* distancia mínima del swipe, en píxeles */
  },

  /* -------------------------------------------------------------------
     IMÁGENES AMPLIABLES (las que muestran el cursor de lupa)
     ------------------------------------------------------------------- */
  imagen: {

    ampliar: {
      descripcion: 'Abre la imagen en grande. Se usa sobre imágenes con cursor de lupa y sobre los botones "Ver completo". Sobre estas imágenes no se cambia de diapositiva.',
      mouse: ['izquierdo']
    },

    zoom: {
      descripcion: 'Con la imagen abierta, la ruedita acerca (hacia arriba) o aleja (hacia abajo), centrado en el cursor.',
      rueda: true,         /* false = desactivar el zoom con ruedita */
      min: 1,              /* 1 = tamaño original */
      max: 40,             /* zoom máximo (40 = 40 veces, ideal para diagramas vectoriales grandes) */
      sensibilidad: 0.0015,/* más alto = zoom más rápido */
      invertir: false      /* true = invierte el sentido de la ruedita */
    },

    arrastrar: {
      descripcion: 'Con la imagen ampliada, mantener apretado este botón y mover el mouse desplaza la imagen.',
      mouse: ['izquierdo']
    },

    cerrarClickFondo: true /* true = un click en el fondo oscuro cierra la imagen (además de la acción "escape") */
  }
};
