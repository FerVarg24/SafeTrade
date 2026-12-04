# SafeTrade CDMX · lo que el documento promete de la aplicación

Fuente: `FEPI Indice 3.pdf` (fuera del repo), apartados 1.4, 2.2, 2.2.1, 2.2.4, 2.3.3 y 3.4. Este archivo es la
referencia para los agentes: no hace falta abrir el PDF. Las citas entre comillas son textos que el documento pone
en pantalla y la app debe respetar tal cual.

## Qué es

Aplicación web responsiva que actúa como **intermediaria neutral** en la compraventa entre particulares (P2P) que
ya se pactó en Facebook Marketplace, Instagram o WhatsApp. No es un marketplace: el vendedor no sube inventario;
la plataforma entra cuando ya hay un trato, mediante un **enlace de trato seguro**.

Protección dual:

- **Patrimonio.** El comprador paga a una **pasarela de pagos regulada** que retiene el dinero hasta la entrega.
  SafeTrade CDMX **no recibe ni administra los fondos**: coordina la operación y da la orden de liberarlos. Solo se
  aceptan pagos ya liquidados, lo que bloquea el fraude "Salvo Buen Cobro" (cheques sin fondos que aparecen como
  saldo "en proceso") y los comprobantes SPEI falsos.
- **Integridad física.** Un mapa sugiere **puntos de encuentro intermedios y vigilados** en la CDMX: plazas
  comerciales, estaciones del Metro en superficie, módulos de policía o comisarías y zonas con cámaras del C5.

Eslogan: **"Tu transacción merece un trato seguro"**. Subtítulo de los mockups: "Plataforma de Intercambio Seguro C2C".

## Flujo de 6 pasos (apartado 2.2, el orden importa)

1. **Enlace en el perfil del vendedor.** El vendedor publica como siempre en sus redes y comparte su enlace de
   trato seguro de SafeTrade CDMX (en su biografía o por mensaje directo).
2. **Autenticación de identidad.** Vendedor y comprador validan Nombre Completo, CURP y fotografía de su INE
   (o pasaporte) y obtienen la insignia de verificado.
3. **Sala de Match.** Al abrir el enlace, ambos ven las credenciales verificadas de la contraparte, el concepto de
   la venta y el monto acordado, y aceptan un **match bilateral** (impide la suplantación por terceros).
4. **Punto medio seguro.** *Antes de comprometer el dinero* se abre el mapa; el algoritmo propone puntos
   intermedios seguros entre las ubicaciones de ambos. Cuando están de acuerdo con lugar y horario, pulsan
   **"Confirmar Punto de Encuentro"**, que habilita el pago.
5. **Ticket de custodia (escrow).** Se genera el ticket formal (ej. **ID: ST-94828**). El comprador paga en la
   pasarela; cuando la pasarela confirma que el pago está liquidado, ambos ven:
   **"Fondos asegurados: retenidos en custodia por la pasarela"**.
6. **Encuentro y liberación por QR.** Tras revisar el producto, ambas partes escanean desde el navegador el
   **código QR con límite de tiempo**. SafeTrade ordena a la pasarela liberar el pago al vendedor, descontando la
   comisión.

## Requerimientos funcionales (tabla 3.27)

| ID | Nombre | Lo que el usuario ve y hace |
|---|---|---|
| RF1 | Enlace único de trato | El vendedor tiene un botón para **generar y copiar** su enlace personalizado y compartirlo en redes. Al abrirlo, el comprador entra directo a la sesión de compraventa desde su navegador, sin instalar nada. |
| RF2 | Verificación de identidad (KYC) | Formulario con **Nombre Completo** y **CURP**, carga de foto de la **identificación oficial vigente** y **captura de prueba de vida** con la cámara. Resultado: insignia **"Identidad Verificada"** en el perfil. |
| RF3 | Sala de Match | Comprador y vendedor ven la **fotografía verificada**, el **nombre** de la contraparte, el **concepto del artículo** y el **monto acordado**. **Ambos** deben pulsar confirmar para establecer el Match bilateral. |
| RF4 | Punto seguro en mapa | Mapa con marcadores de puntos medios seguros (plazas, Metro en superficie, comisarías, zonas C5). Botones **"Iniciar ruta segura"** y **"Confirmar Punto de Encuentro"**. Los mockups agregan **"Ver plazas y comisarías"**. |
| RF5 | Pago en custodia y ticket | Confirmado el lugar, el comprador ve el monto a pagar (**el precio acordado, sin cargos adicionales**) y paga en la pasarela. Liquidado el pago, ambos ven el **ID de la transacción** y el indicador **"Fondos asegurados: retenidos en custodia por la pasarela"**. |
| RF6 | QR dinámico | En el encuentro, la pantalla muestra un **QR exclusivo de la operación** y el botón **"Escanear / Confirmar Entrega"**, que abre la cámara en el navegador para que ambas partes escaneen tras inspeccionar el producto. |
| RF7 | Liberación y comprobante | Tras validar el QR, la pasarela libera el pago y aparece la notificación de **transferencia exitosa**. Comprobante **descargable** con: precio de venta, comisión de SafeTrade CDMX (**7.4%**) y **monto neto** depositado al vendedor. |
| RF8 | Rechazo en sitio | El comprador tiene el botón **"Rechazo en Sitio por Discrepancia"** para cancelar en el punto de encuentro si el artículo es clonado, tiene defectos no informados o acude un tercero desconocido. Inicia la **devolución íntegra** de sus fondos. |
| RF9 | Bitácora | Desde el **menú lateral**, listado cronológico de ventas y compras realizadas o en curso: **fechas, montos, contrapartes verificadas y estatus final** de cada ticket. |
| RF10 | SafeTrade Plus | En su perfil el vendedor elige: **comisión del 7.4% por venta concluida** (sin cuota mensual) o **membresía SafeTrade Plus de $95.00 MXN mensuales** (ventas exentas de comisión). |

Registro, vinculación y ruteo son gratuitos. Solo el vendedor paga la comisión, y solo si la venta se concluye.

## Pantallas dibujadas en el documento

Las figuras están en `mockups/`. Son renders de Gemini: sirven para saber **qué contiene** cada pantalla, **no**
como referencia de estilo (sus brillos, fondos de mapamundi y degradados son exactamente lo que no queremos).

| Figura | Archivo | Contenido |
|---|---|---|
| 1.1 | `mockups/fig-1.1-movil-modulos.png` | Tres pantallas móviles: "Puntos Intermedios" (mapa con Parque La Cantera y Plaza Coyoacán, "Iniciar ruta segura", "Ver plazas y comisarías"); "Valida tu Identidad" (Nombre Completo, CURP, INE/Pasaporte, "Identidad Verificada"); "Pago Retenido en Custodia" ($1,500 MXN, "Fondos Asegurados con Éxito", QR, "Escanea el código QR de la otra persona para liberar los fondos", "Escanear / Confirmar Entrega"). |
| 1.2 | `mockups/fig-1.2-escritorio-mapa.png` | Escritorio: panel lateral "Puntos Intermedios" y mapa grande con ruta entre dos puntos. |
| 1.3 | `mockups/fig-1.3-escritorio-identidad.jpg` | Escritorio: menú lateral con pasos (Proceso, Valida tu Identidad, Carga de documento, Valida tu verificado) y formulario de identidad sobre el mapa. URL `safetrade.cdmx.com/verificar`. |
| 1.4 | `mockups/fig-1.4-escritorio-custodia-qr.png` | Escritorio: "Pago Retenido en Custodia", "Transacción Segura C2C", $1,500 MXN, ID ST-9482B, "Estatus: Retenido en Custodia", QR y "Escanear / Confirmar Entrega". Menú lateral con Puntos Intermedios, Valida tu identidad (palomita) y Pago Retenido en Custodia. |

Vistas que el texto exige y **no** están dibujadas: generación del enlace (RF1), Sala de Match (RF3), comprobante
(RF7), rechazo en sitio (RF8), bitácora (RF9) y perfil con SafeTrade Plus (RF10).

## Marca (apartados 2.2.1 y 2.2.3)

- **Nombre:** SafeTrade CDMX. **Logo:** `logo.jpg`, un pin de ubicación con un candado al centro y trazos curvos
  continuos. En el original los colores pasan de azul a turquesa con un degradado: la app usa una versión **plana en
  dos tonos** (azul cobalto y verde turquesa), sin degradado.
- **Colores:** azul profundo y azul cobalto (confianza, seguridad) con verde turquesa (innovación). Interfaz en
  **modo oscuro** con alto contraste para leer bajo el sol en la vía pública.
- **Logo anclado** en la parte superior de todas las vistas del flujo.
- **Plataformas:** 100% responsiva (teléfono, tableta, escritorio), sin instalación ("0 MB").

## Usuario de referencia (apartado 2.3.3)

**Gael Arizmendi**, 20 años, estudiante en Tláhuac. Vende ropa estampada personalizada y productos digitales por
Instagram y WhatsApp a jóvenes de 18 a 30 años. Hace de 4 a 8 entregas por semana en el Metro, de 1 a 2 horas cada
una. Ticket promedio de $500 a $1,500 MXN.

- Le quita el sueño el cobro: comprobantes falsos, perfiles desechables y "ya te pagué".
- Teme que un intermediario retenga su dinero o tarde en liberarlo después del QR.
- Rechaza formularios largos. Una herramienta le sirve "si se siente igual de rápida que su chat habitual pero mucho
  más segura que una captura de pantalla".

## Lo que el documento describe pero esta demo no implementa

Arquitectura de la tabla 3.4: servidor Node.js/Express en Debian, MongoDB con índices 2dsphere, cifrado AES-256 y
SHA-256 de expedientes KYC, QR firmados con JWT cada 30 s, llaves de idempotencia, PIN/TOTP offline, webhooks de la
pasarela/SPEI y SLA de 99.9%. La materia no evalúa el código; ver `IDEA.md` §9 para qué es real y qué es simulado.
