# IDEA · SafeTrade CDMX

> Proyecto: FEPI (Formulación y Evaluación de Proyectos Informáticos), ESCOM-IPN · Pitch empresarial: 14 de diciembre de 2026.
> Etiquetas: **[Decidido]** · **[Recomendado]** · **[Por validar]**. La fuente de todo lo prometido es
> `fuente/requerimientos.md` (resumen del documento del proyecto). §4 → tareas verticales · §9 → qué es real y qué es simulado.
> La materia **no evalúa el código**: la app existe para mostrarse en el pitch. Todo lo difícil es visual o simulado.

## 0. Nombre y marca
- Nombre: **SafeTrade CDMX** · repo `FerVarg24/SafeTrade` · dominio de los mockups `safetrade.cdmx.com` · eslogan: **"Tu transacción merece un trato seguro"**. [Decidido]
- Logo: `fuente/logo.jpg`, un pin de ubicación con un candado al centro, trazado con líneas curvas continuas. El original usa un degradado de azul a turquesa; la app lo redibuja como **SVG plano en dos tonos**, sin degradado. [Decidido]
- Colores de marca (muestreados del logo): azul cobalto `#0D4A92` y verde turquesa `#10807A`. Base en **modo oscuro** con alto contraste para leer en la calle bajo el sol (RNF7 del documento). En oscuro el turquesa puede aclararse para cumplir contraste, sin perder el tono. [Decidido]
- Look: productos reales cuyo tipo de pantalla se parece al nuestro. Son referencia de oficio, no de estilo a copiar. [Recomendado]
  - Mercado Pago (https://www.mercadopago.com.mx): estado de un pago y comprobante claros.
  - Nubank México (https://nu.com.mx): una app financiera sobria, con tipografía con carácter.
  - Uber (https://www.uber.com/mx/es/): mapa con un panel de decisión al lado o abajo.
  - Linear (https://linear.app): densidad tranquila, jerarquía tipográfica y nada de decoración.
- La dirección visual se elige **viendo capturas** en `/uak-design-lock`, nunca por una frase de este archivo.
- Prohibido en cualquier dirección (además de la lista de `DESIGN.template.md`). [Decidido]
  - **Ningún degradado**: ni en fondos, botones, textos, bordes ni en el logo.
  - Sin brillos neón, resplandores, vidrio esmerilado ni sombras de color.
  - Sin el fondo de mapamundi con puntos y círculos de los mockups de Gemini (`fuente/mockups/`): esos mockups dicen *qué* hay en cada pantalla, no *cómo* se ve.
  - Sin emojis, ilustraciones 3D genéricas, fotos de stock ni escudos o candados repetidos en cada tarjeta como "seguridad".
  - Sin cifras, testimonios, logos de clientes ni contadores inventados. Cada número en pantalla sale del trato o de §10.
  - Sin texto de relleno (lorem ipsum, "Bienvenido a la plataforma del futuro"): copy real en español de México, directo como un chat de WhatsApp.

## 1. Una línea
Para **vendedores y compradores de Facebook Marketplace, Instagram y WhatsApp en la CDMX**, donde el fraude digital es el segundo ciberdelito más frecuente, **SafeTrade CDMX** les permite **cerrar la venta con el pago retenido en una pasarela regulada, la identidad de la otra persona verificada y un punto de encuentro vigilado**, a diferencia de **una captura de pantalla de una transferencia y una cita en cualquier esquina**.

Diferencia frente a alternativas (benchmarking del documento): Mercado Pago no valida la entrega física, Uber Flash expone a choferes desconocidos, Escrow.com es burocrático y OfferUp o Wallapop no operan en México. SafeTrade junta identidad, punto seguro y custodia en un solo enlace, sin instalar nada.

## 2. Usuarios
| Persona | Momento | Necesidad | Paso |
|---|---|---|---|
| Gael Arizmendi, 20 años, vende ropa estampada desde Tláhuac | Cierra un pedido por WhatsApp y tiene que verse con alguien en el Metro | Cobrar seguro sin que le paguen con un "Salvo Buen Cobro", y sin perder 2 horas | 1, 4, 6 |
| Comprador joven (18 a 30 años) | Recibe el enlace del vendedor | Saber que el vendedor es real y que su dinero vuelve si el producto no coincide | 2, 3, 5, 6 |

## 3. Caso de demo
Gael vende una **"Sudadera estampada edición Metro CDMX"** en **$1,200.00 MXN** a una compradora (Daniela). Gael está en Tláhuac y Daniela en Coyoacán; el punto medio que proponen es una plaza comercial o una estación del Metro en superficie de la zona sur. Comisión 7.4% = **$88.80**; neto para Gael = **$1,111.20**. Si Gael tiene SafeTrade Plus, la comisión es $0.00 y recibe $1,200.00.

Por qué este caso: está dentro del ticket promedio del Buyer Persona ($500 a $1,500), los números se entienden de un vistazo y el rechazo en sitio (una sudadera con defecto no informado) es creíble.

## 4. Flujo de la demo
| # | El usuario hace | Ve en pantalla | API | Prio |
|---|---|---|---|---|
| 1 | Gael (ya verificado) crea el trato "Sudadera, $1,200" y copia su enlace | Enlace de trato seguro listo para pegar en WhatsApp o Instagram, con el resumen del trato | local (`src/lib/trade/`) | P0 |
| 2 | Daniela abre el enlace en otra pestaña y valida su identidad | Formulario de Nombre Completo, CURP, INE y prueba de vida; insignia "Identidad Verificada" | local, simulado | P0 |
| 3 | Ambos confirman en la Sala de Match | Foto y nombre verificado de la contraparte, concepto y monto; el Match se completa cuando los dos confirman | local, entre pestañas | P0 |
| 4 | Eligen un punto seguro en el mapa y lo confirman | **Wow:** mapa real de la CDMX con puntos vigilados entre Tláhuac y Coyoacán, ruta trazada y "Confirmar Punto de Encuentro" | local (Leaflet + OpenStreetMap) | P0 |
| 5 | Daniela paga | Ticket ST-XXXXX con "Fondos asegurados: retenidos en custodia por la pasarela" | simulado | P0 |
| 6 | En el encuentro, uno muestra el QR y el otro confirma | QR con cuenta regresiva de 30 s, "Escanear / Confirmar Entrega", y luego el comprobante: $1,200 − $88.80 = $1,111.20 | local | P0 |

- Wow en una frase: el mapa propone un punto vigilado entre las dos casas y, al confirmarlo, el pago aparece como "Fondos asegurados" en ambas pantallas a la vez. · segundos hasta el wow: 40 o menos con datos precargados.
- Rutas alternas (no van en el minuto principal): **Rechazo en Sitio por Discrepancia** con devolución íntegra (RF8), **Bitácora** (RF9) y **Perfil con SafeTrade Plus** (RF10).
- Plan B para cámara y red: la cámara nunca es necesaria (el escaneo es un botón); el mapa trae los puntos en el código, y si las teselas de OpenStreetMap no cargan, se ve la lista de puntos con su dirección.
- Ask: Crear trato seguro

## 5. Núcleo técnico
- Sin IA ni algoritmo pesado. El "motor de puntos medios" es un cálculo simple en el navegador: el punto medio geográfico entre las dos ubicaciones de ejemplo y los puntos seguros fijos más cercanos a él, ordenados por distancia. [Decidido]
- La máquina de estados del trato (`borrador → verificado → match → punto → custodia → liberado | devuelto`) y el cálculo de la comisión son el único código "de negocio" y llevan pruebas.

## 6. Datos (contrato en `src/lib/trade/`)
| Entidad | Campos clave | Fuente |
|---|---|---|
| Usuario | id, nombre, CURP (enmascarada en pantalla), foto, verificado, plan (`comision` o `plus`) | datos de ejemplo (Gael, Daniela) |
| Trato | id `ST-NNNNN`, vendedorId, compradorId, concepto, monto, estado, confirmaciones del match, puntoId, horario, fechas | creado en el navegador, guardado en `localStorage` |
| Punto seguro | id, nombre, tipo (plaza, Metro en superficie, comisaría o módulo de policía, zona C5), coordenadas, dirección, horario | lista fija de unos 12 lugares reales de la CDMX, escrita a mano |
| Comprobante | tratoId, precio, comisión, neto, fecha | calculado del trato |

## 7. IA y APIs externas
| Uso | API | Dueño de la llave | Respaldo |
|---|---|---|---|
| Teselas del mapa | OpenStreetMap vía Leaflet (sin llave) | nadie | lista de puntos sin mapa |

No hay ninguna otra API. La pasarela de pagos, la validación de CURP e INE, la prueba de vida y el C5 se simulan.

## 8. Rúbrica → evidencia
| Criterio interno | Peso | Paso o artefacto que lo prueba |
|---|---|---|
| C1 El recorrido completo funciona en vivo | 40 | pasos 1 a 6 en dos pestañas, prueba e2e ST-014 |
| C2 Se ve como un producto real a 1280 y a 390 | 35 | design lock y capturas de cada pantalla con el veredicto del `design-critic` |
| C3 Cumple lo que promete el documento (RF1 a RF10) | 25 | una pantalla por requerimiento, con los textos de `fuente/requerimientos.md` |

## 9. Alcance
- **Real (funciona en el navegador):**
  - el recorrido completo, sin callejones sin salida, en teléfono y escritorio;
  - formularios que guardan lo que se escribe y lo muestran en el siguiente paso;
  - el enlace de trato se copia de verdad y, al abrirlo en otra pestaña, entra como comprador al mismo trato; las dos pestañas se sincronizan (`localStorage` y el evento `storage`);
  - mapa Leaflet con los puntos seguros fijos; elegir y confirmar uno cambia el estado del trato;
  - el monto viaja del trato al ticket y al comprobante; el comprobante calcula el 7.4% o $0 con Plus y se puede descargar (imprimir a PDF);
  - QR dibujado de verdad con el id del trato, que se regenera cada 30 s con una cuenta regresiva;
  - "Escanear / Confirmar Entrega" es un botón de la otra parte: no depende de la cámara ni de dos celulares;
  - rechazo en sitio que pasa el trato a "devuelto";
  - bitácora que sobrevive a recargar la página;
  - datos de ejemplo precargados y un botón para reiniciar la demo.
- **Simulado (solo visual):**
  - CURP, INE y prueba de vida: cualquier dato con formato válido "verifica"; la foto de la INE es una vista previa del archivo elegido; la prueba de vida es una animación de captura sin abrir la cámara;
  - pasarela, SPEI y custodia: "Pagar" espera unos segundos y emite el ticket;
  - cobro de la comisión y de los $95 de Plus: Plus es un interruptor que cambia el desglose;
  - C5, cámaras y policía: son una etiqueta del punto seguro;
  - PIN offline: una línea de texto bajo el QR;
  - notificaciones: avisos dentro de la página.
- **Fuera:** servidor, API, base de datos (MongoDB), cifrado AES/SHA, JWT, idempotencia, cuentas reales e inicio de sesión. No se escribe backend.
- Honestidad: un solo distintivo discreto "Modo demostración" en el shell indica que pagos y verificación son simulados. Nada de `demo_data`, `undefined` ni IDs crudos en pantalla.
- Idioma de la UI: español de México. Montos con formato `$1,200.00 MXN` y cifras tabulares.
- Fuera del kit: pitch deck, video y entrega; eso lo hace el equipo.

## 10. Datos citables
| Dato | URL de la fuente |
|---|---|
| La Policía Cibernética de la SSC atendió cerca de 9 mil reportes por delitos digitales en los primeros cinco meses de 2026; el fraude es el segundo ciberdelito más frecuente en la CDMX | https://www.ssc.cdmx.gob.mx/comunicacion/nota/COM1580-01-06-2026 |
| 82.28% de aceptación de la propuesta en la encuesta del proyecto (n = 378) | `FEPI Indice 3.pdf`, apartado 2.3.5 |
