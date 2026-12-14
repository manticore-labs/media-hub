# Fichas — logística / abastecimiento (2 casos)

**Ticket:** pronóstico de demanda, inventario o reposición  
**Casos:** solo estos dos  
**Regla:** sin nombres de cliente, sin cifras, sin rutas internas, sin datos sensibles  
**Verificación oral (reunión interna):** conocedores del dominio MM360 e inyección/planta  

---

## Caso 1 — MM360 (muestras médicas)

| Campo | Contenido |
|--------|-----------|
| **Problema** | El circuito de muestras (planificar → repartir → entregar) vivía en hojas y pasos sueltos: poca trazabilidad de qué salió, a quién y con qué lote; el control de stock no era un flujo único. |
| **Qué hizo Manticore** | Plataforma del circuito completo: planificación por periodo y tipología, pedidos con aprobación, distribución a campo, bodega virtual (recepción / movimientos), facturación o minuta logística asociada, y reportes de seguimiento y auditoría. |
| **Qué cambió en la operación** | Cálculos y movimientos pasan por el sistema; se puede seguir la muestra por lote y guía a lo largo de transferencias y entregas, en lugar de reconstruir el rastro a mano entre archivos y sistemas sueltos. |
| **Datos que se usan** | Plan / grilla de distribución; productos y tipologías de muestra; asignaciones a colaboradores; recepciones y salidas de bodega virtual; lotes y guías; estados de pedido / entrega; parámetros y catálogos del circuito. |
| **Decisión que ayuda a tomar** | Cuánto asignar a cada colaborador en el periodo; qué transferir o entregar; qué queda en saldo; dónde está una muestra en el circuito (plan → campo → entrega). |
| **Visual** | Diagrama de flujo: *planificación → pedido/aprobación → distribución → bodega virtual → entrega / transferencia* (+ caja “trazabilidad por lote/guía”). *(Pendiente: capturar o dibujar el visual y adjuntar al ticket.)* |
| **Fuente interna de respaldo** | Ficha de portafolio **MM360**; verificación con quien operó/implementó el módulo (registrar nombre en el ticket al cerrar AC1). |
| **¿Se puede mostrar?** | Sí, en versión portafolio (capacidad + flujo), sin cliente ni números. Confirmar con el verificador antes de demo con pantallas reales. |
| **Cifras** | No incluir (sin evidencia en este paquete). |

### Relato 60–90 s (notas)

> Había que controlar muestras médicas de punta a punta y el rastro se perdía entre planillas y pasos sueltos. Armamos un circuito único: se planifica la distribución, se aprueban pedidos, se mueve stock en una bodega virtual y cada entrega o transferencia queda ligada a lote y guía. La operación gana trazabilidad y deja de depender de reconstruir el Excel. **Para otro cliente** (p. ej. red farma / distribución): misma lógica de *planificar abastecimiento → mover inventario entre nodos → saber dónde está cada unidad* sin rehacer el ERP entero.

---

## Caso 2 — Herramienta de inyección (planificación de planta)

| Campo | Contenido |
|--------|-----------|
| **Problema** | La programación de lo que hay que fabricar en un periodo partía de la necesidad de pedidos/vendedores condensada en hojas pesadas: lentas, frágiles y difíciles de sostener cuando crece el volumen. |
| **Qué hizo Manticore** | Herramienta web/API donde se carga la **necesidad** del periodo y el sistema arma el **balance de capacidad** (máquinas, estaciones/ciclos, turnos, materiales/moldes) y la programación, incluyendo paros típicos de cambio, hasta poder cerrar hacia sistemas de planta. |
| **Qué cambió en la operación** | De un Excel que concentaba memoria y cálculo a un flujo guiado: cargar necesidad → obtener balance y programa → validar → enviar avisos/turnos a planta. La planificación deja de depender de un archivo único que se cae. |
| **Datos que se usan** | Archivo/listado de necesidad del periodo; catálogo de materiales, moldes, máquinas, tiempos y roles de planta; capacidad por estación/ciclo; turnos; paros de cambio (color/molde); resumen de lo programado vs lo solicitado (cualitativo en demo). |
| **Decisión que ayuda a tomar** | Qué fabricar en el periodo; cómo repartir carga por máquina/estación; qué paros anticipar; si el programa cubre la necesidad pedida. |
| **Visual** | Diagrama: *necesidad (pedidos) → carga → balance de capacidad → programa / paros → planta*. *(Pendiente: capturar o dibujar el visual y adjuntar al ticket.)* |
| **Fuente interna de respaldo** | Ficha de portafolio **Herramienta de inyección**; verificación con quien implementó la primera versión / operación (registrar nombre en el ticket al cerrar AC1). |
| **¿Se puede mostrar?** | Sí, como caso de *demanda/necesidad → plan de abastecimiento de planta*, sin nombrar cliente ni cifras. |
| **Cifras** | No incluir (sin evidencia en este paquete). |

### Relato 60–90 s (notas)

> Cuando la “demanda” de la semana llegaba como necesidad acumulada de pedidos, la planta la programaba en hojas que ya no aguantaban el volumen. Pasamos eso a una herramienta: se carga la necesidad, el sistema calcula balance de capacidad y arma el programa — con paros de cambio incluidos — listo para planta. **Para otro cliente** (retail farma / multi-local o planta): el patrón es el mismo — *señal de demanda o necesidad → plan de abastecimiento o producción → menos dependencia de Excel frágil* — aunque el vertical sea inyección/calzado y no góndola.

---

## Match explícito al ticket

| Requisito de alcance | MM360 | Herramienta de inyección |
|----------------------|-------|---------------------------|
| Datos usados | Sí (ficha) | Sí (ficha) |
| Decisión que ayuda | Asignar / mover / ubicar muestra | Programar planta vs necesidad |
| Qué cambió en operación | Trazabilidad y circuito único | Planificación fuera del Excel crítico |
| Pronóstico / inventario / reposición | Inventario + distribución/reposición de muestra | Demanda/necesidad → plan de abastecimiento (planta) |

## AC — checklist corto

| AC | Estado | Nota |
|----|--------|------|
| AC1 ≥2 candidatos + verificador | Casi | Dos casos fijados; **anotá en el ticket** con quién verificaste cada uno |
| AC2 ficha + visual + fuente | Parcial | Texto listo; **faltan los dos visuales** adjuntos |
| AC3 relato 60–90 s | Listo (notas) | Ensayar en voz alta; sin cifras ni nombres de cliente |

## Evidencia sugerida para el ticket

- Este archivo: `farmacias911/notas/fichas-logistica-abastecimiento.md` (o copiá las tablas al ticket)
- Visual 1 + Visual 2 (cuando existan)
- Línea de verificación: `MM360 — verificado con: ___ / Inyección — verificado con: ___`
