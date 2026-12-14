# Fichas — conciliación financiera (2 casos)

**Ticket:** cruce de lo aprobado contra lo gastado, detección de diferencias o automatización del cierre  
**Casos:** solo estos dos  
**Regla:** sin nombres de cliente, sin cifras, sin rutas internas, sin datos sensibles  
**Verificación oral:** quien mantiene GIP, REGA y Zonales  
**Notas fuera del repo:** en caso de haber acta o transcript, no se copia en este repo ni se cita su ruta.  

**No entra en estas fichas.** SID no quedó explicado en la verificación oral. El cruce masivo de facturas de contabilidad lo hace el propio cliente, con robots suyos. Eso no es un caso Manticore.

---

## Caso 1 — GIP + REGA (inversión aprobada contra factura)

| Campo | Contenido |
|--------|-----------|
| **Problema** | El gasto de campo con tarjeta corporativa se autoriza con un formato de inversión, pero el cierre contra la factura no era el mismo circuito. Había que saber si lo gastado coincidía con lo aprobado. Ese formato no es un cheque que se cobra en el banco: al aprobarse, habilita el cupo de la tarjeta. |
| **Qué hizo Manticore** | **GIP:** la solicitud y la aprobación. El visitador indica para qué y a quién va la inversión. El presupuesto sale de las líneas de producto. Aprueba primero el supervisor (está en campo) y después el gerente de producto. **REGA:** Manticore no lo construyó. Le da mantenimiento para que siga el comportamiento vigente de GIP. El colaborador sube la factura en PDF y XML. El sistema cruza ese monto contra el formato aprobado. |
| **Qué cambió en la operación** | La diferencia deja de reconstruirse en una hoja aparte. Si la factura supera lo aprobado, el exceso queda a cargo del colaborador. Si gasta de menos, el saldo queda. La tarjeta es beneficio y responsabilidad del colaborador. |
| **Datos que se usan** | Formato de inversión (motivo, destinatario, línea de producto, monto aprobado); aprobaciones de supervisor y de gerente de producto; factura en PDF y XML; monto gastado. |
| **Decisión que ayuda a tomar** | Si el gasto cabe en lo aprobado; qué parte se carga al colaborador; qué saldo queda. |
| **Parte del cruce que quedó automatizada** | La comparación del monto de la factura subida contra el formato de inversión ya aprobado. |
| **Cómo se ve la excepción** | No se describió una cola de revisión aparte. La diferencia queda en la cuenta del colaborador: exceso a su cargo, faltante como saldo. |
| **Visual** | Diagrama de flujo: *solicitud → aprobación del supervisor → aprobación del gerente de producto → cupo de tarjeta → factura PDF/XML → cruce contra el formato → diferencia a cargo del colaborador*. *(Pendiente: capturar o dibujar el visual y adjuntar al ticket.)* |
| **Fuente interna de respaldo** | Fichas de portafolio **GIP** y **REGA**; verificación oral con quien mantiene ambos (registrar nombre en el ticket al cerrar AC1). |
| **¿Se puede mostrar?** | Sí, en versión portafolio (capacidad + flujo), sin cliente ni números. Confirmar con el verificador antes de demo con pantallas reales. |
| **Cifras** | No incluir. El ejemplo de montos de la verificación oral ilustra la regla; no es un resultado medido. |

### Relato 60–90 s (notas)

> El gasto de campo no salía de un cheque. Salía de un formato de inversión: se pide, lo ve el supervisor y lo aprueba el gerente de producto, y eso habilita la tarjeta. Al rendir, el colaborador sube la factura en PDF y XML y el sistema la cruza contra lo aprobado. Si se pasó, la diferencia es del colaborador; si sobró, queda saldo. Manticore arma y mantiene ese circuito de aprobación y de cruce. El procesamiento masivo de facturas de contabilidad del cliente es otro sistema, de ellos. **Para otro cliente:** la misma lógica de *tope aprobado → gasto con respaldo → diferencia visible*, sin nombrar tarjeta ni industria.

---

## Caso 2 — Zonales (reparto del presupuesto que después se liquida)

| Campo | Contenido |
|--------|-----------|
| **Problema** | Antes del gasto hay que decidir dónde y cómo invertir. Ese presupuesto vivía en cargas grandes por zona, y sin ese reparto el cupo de la tarjeta no tiene origen. El seguimiento (recetas y DDD) no es caja: mide prescripción, no dinero. |
| **Qué hizo Manticore** | Planificación nacional y seguimiento de la inversión por zona. Carga masiva del presupuesto y vista según el rol: cada quien ve lo suyo. El dato queda guardado, no es solo un tablero. Lo gastado de esa inversión se vuelve a ver en REGA. |
| **Qué cambió en la operación** | El reparto deja de ser solo una hoja suelta. Lo asignado en Zonales es el presupuesto que después se gasta con la tarjeta y se cruza en el reembolso. |
| **Datos que se usan** | Presupuesto por zona; asignación a visitador; recetas (Rx) y DDD; calendario; rol de quien consulta. |
| **Decisión que ayuda a tomar** | Dónde invertir y cuánto le toca a cada zona o visitador. El cruce de la factura no ocurre aquí: ocurre en REGA. |
| **Parte del cruce que quedó automatizada** | Ninguna sobre la factura. Zonales reparte y guarda el presupuesto. El cruce del gasto está en el caso 1. |
| **Cómo se ve la excepción** | No aplica en este sistema. La diferencia de la factura se resuelve en REGA. |
| **Visual** | Diagrama: *plan nacional → carga de presupuesto → asignación por zona y rol → gasto con tarjeta → se ve en REGA*. *(Pendiente: capturar o dibujar el visual y adjuntar al ticket.)* |
| **Fuente interna de respaldo** | Ficha de portafolio **Zonales**; verificación oral con quien la explicó (registrar nombre en el ticket al cerrar AC1). La carga asíncrona actual de Rx/DDD la conoce otra persona: esta ficha no la describe. |
| **¿Se puede mostrar?** | Sí, como el reparto de presupuesto que alimenta la conciliación. No como el cruce de la factura. |
| **Cifras** | No incluir (sin evidencia en este paquete). |

### Relato 60–90 s (notas)

> El cupo no aparece de la nada. Primero se reparte: planificación nacional, carga de presupuesto por zona y cada rol ve solo lo suyo. Recetas y DDD sirven para seguir la prescripción, no para contar dinero. Cuando ese presupuesto se gasta, el mismo gasto reaparece en el reembolso y ahí sí se cruza contra la factura. **Para otro cliente:** *repartir un tope por territorio y después conciliar el gasto real contra ese tope*, aunque el vertical no sea visita médica.

---

## Match explícito al ticket

| Requisito de alcance | GIP + REGA | Zonales |
|----------------------|------------|---------|
| Qué parte del cruce se automatizó | Monto de factura (PDF/XML) contra formato de inversión aprobado | No cruza la factura. Reparte el presupuesto que después se ve en REGA |
| Cómo se revisa la excepción | La diferencia queda a cargo del colaborador (exceso) o como saldo (faltante). Sin cola de revisión descrita | No aplica |
| Cruce / diferencia / cierre | Sí | Alimenta el cierre; no lo hace |
| Qué no afirmar | Que Manticore construyó REGA, ni los robots de contabilidad del cliente | Que Zonales concilia la factura. La carga asíncrona de Rx/DDD no está contada aquí |

## AC — checklist corto

| AC | Estado | Nota |
|----|--------|------|
| AC1 ≥2 candidatos + verificador | Casi | Dos casos fijados; **anotá en el ticket** con quién verificaste cada uno |
| AC2 ficha + visual + fuente | Parcial | Texto listo; **faltan los dos visuales** adjuntos |
| AC3 relato 60–90 s | Listo (notas) | Ensayar en voz alta; sin cifras ni nombres de cliente |

## Evidencia sugerida para el ticket

- Este archivo: `farmacias911/notas/fichas-conciliacion-financiera.md` (o copiá las tablas al ticket)
- Visual 1 + Visual 2 (cuando existan)
- Línea de verificación: `GIP + REGA — verificado con: ___ / Zonales — verificado con: ___`
- Nota de la explicación: en caso de haber, queda fuera de este repo. No se adjunta ni se cita la ruta.
