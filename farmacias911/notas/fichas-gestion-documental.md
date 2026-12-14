# Fichas — gestión documental (2 casos)

**Ticket:** aprobaciones, permisos o trazabilidad documental  
**Casos:** solo estos dos. Salen del mismo sistema de gestión de calidad.  
**Regla:** sin nombres de cliente, sin cifras, sin rutas internas, sin datos sensibles  
**Verificación oral:** quien implementó el módulo de calidad  
**Notas fuera del repo:** en caso de haber acta o transcript, no se copia en este repo ni se cita su ruta.  

**No entra en estas fichas.** Muestras y programación de planta ya están en logística. Cruce de factura contra un monto aprobado, y reparto de presupuesto, ya están en conciliación. Carga masiva y conexión por API a un ERP ya están en integración. Un aviso de uso de datos personales quedó fuera: el equipo pidió no tomarlo. El mismo patrón de documento firmado se repite en otros módulos de ese sistema; en la verificación no se nombraron.

---

## Caso 1 — Formulario de control que arma un administrador

| Campo | Contenido |
|--------|-----------|
| **Problema** | Cada lote que entra pasa control de calidad. El formulario no es el mismo para todos: cambia según el tipo de producto. Cada variante pedía una pantalla hecha por desarrollo. |
| **Dónde se trababa** | En el cambio de formulario. El control esperaba una pantalla nueva para poder registrarse. |
| **Quién intervenía** | Dirección técnica revisa el lote. Un administrador define el tipo de campo y el orden. Quien revisa abre el lote, marca si está conforme o qué falla, guarda y deja la observación. |
| **Qué hizo Manticore** | Sistema de gestión de calidad para esa dirección. El administrador configura el formulario sin programar. Al cerrar el chequeo, el sistema genera un PDF y un XML con el formato que pide el ente regulador. |
| **Qué cambió** | El formulario se adapta al tipo de producto sin un desarrollo nuevo. El control queda en un documento listo para entregar. |
| **Qué evidencia quedó** | PDF y XML del chequeo, con la observación de quien lo hizo. |
| **Visual** | Diagrama de flujo: *tipo de producto → formulario configurado (campo y orden) → revisión del lote → PDF y XML*. *(Pendiente: capturar o dibujar el visual y adjuntar al ticket.)* |
| **Fuente interna de respaldo** | Verificación oral con quien implementó el módulo (registrar nombre en el ticket al cerrar AC1). |
| **¿Se puede mostrar?** | Sí, en versión portafolio (capacidad + flujo), sin cliente ni números. Confirmar con el verificador antes de demo con pantallas reales. |
| **Cifras** | No incluir (sin evidencia en este paquete). |

### Relato 60–90 s (notas)

> Una operación que importa y distribuye controla cada lote que llega. El problema era el formulario: un tipo de producto pide unos datos y otro tipo pide otros. Antes eso era una pantalla nueva. Ahora un administrador arma el formulario una vez, elige el tipo de campo y el orden, y quien revisa el lote marca si está bien o qué falló. El sistema saca el PDF y el XML con el formato del ente regulador. **Para otro cliente:** formularios que cambian por tipo de trámite o de producto, con salida en un documento de formato fijo, sin un desarrollo por cada variante.

---

## Caso 2 — Lo que se firmó no se reescribe

| Campo | Contenido |
|--------|-----------|
| **Problema** | El control deja un documento firmado. Si el informe lee el catálogo en vivo, corregir después el nombre del producto cambia también el documento viejo. Deja de ser lo que la persona vio y firmó. |
| **Dónde se trababa** | En la prueba. El documento firmado se pisaba cuando alguien corregía el catálogo. |
| **Quién intervenía** | Quien revisa y firma el control. Quien mantiene el catálogo. Quien después consulta el historial o descarga una versión. |
| **Qué hizo Manticore** | Cada guardado queda con usuario, fecha, hora y observación. El sistema guarda cada versión. El reporte muestra la última. Cualquier versión anterior se descarga. Los datos de catálogo quedan copiados dentro del documento firmado. Corregir el catálogo después no altera lo ya firmado. |
| **Qué cambió** | Hay traza de quién hizo qué y cuándo. La evidencia queda congelada. El historial no se pisa cuando el maestro de datos cambia. |
| **Qué evidencia quedó** | Bitácora de la acción y versiones descargables. En la verificación, un número de versiones se usó como ejemplo, no como métrica. |
| **Visual** | Diagrama: *guardado con usuario y hora → versión congelada → reporte muestra la última → versiones anteriores descargables*. *(Pendiente: capturar o dibujar el visual y adjuntar al ticket.)* |
| **Fuente interna de respaldo** | Misma verificación oral. Quien lo explicó lo contrastó con una base normal: al actualizar el registro, el informe viejo también cambiaría. En este sistema no. |
| **¿Se puede mostrar?** | Sí, como trazabilidad de lo firmado, sin cliente ni números. Confirmar con el verificador antes de demo con pantallas reales. |
| **Cifras** | No incluir. El ejemplo de versiones no es un resultado medido. |

### Relato 60–90 s (notas)

> El control ya se firmó con un nombre de producto. Después alguien corrige ese nombre en el catálogo. Si el documento viejo está pegado en vivo a la base, el informe firmado cambia solo y deja de ser lo que la persona vio. Aquí cada guardado registra usuario, fecha, hora y observación. Se guardan todas las versiones, el reporte muestra la última y se puede descargar cualquiera anterior. El dato del catálogo queda copiado dentro de lo firmado. **Para otro cliente:** actas, controles o aprobaciones donde lo firmado tiene que seguir siendo la prueba aunque después cambie el maestro de datos.

---

## Match explícito al ticket

| Requisito de alcance | Formulario configurable | Documento que no se reescribe |
|----------------------|------------------------|-------------------------------|
| Dónde se trababa | Esperar una pantalla nueva por cada tipo de producto | El documento firmado cambiaba si se corregía el catálogo |
| Quién intervenía | Dirección técnica, administrador del formulario, quien revisa el lote | Quien firma, quien mantiene el catálogo, quien consulta el historial |
| Qué evidencia quedó | PDF y XML del chequeo | Bitácora y versiones descargables, con el catálogo copiado al firmar |
| Qué no afirmar | Que hay captura de pantalla en este paquete | Que el ejemplo de versiones es una cifra medida. Tampoco nombrar los otros módulos: no se dijeron |

## AC — checklist corto

| AC | Estado | Nota |
|----|--------|------|
| AC1 ≥2 candidatos + verificador | Casi | Dos casos fijados; **anotá en el ticket** con quién verificaste cada uno |
| AC2 ficha + visual + fuente | Parcial | Texto listo; **faltan los dos visuales** adjuntos |
| AC3 relato 60–90 s | Listo (notas) | Ensayar en voz alta; sin cifras ni nombres de cliente |

## Evidencia sugerida para el ticket

- Este archivo: `farmacias911/notas/fichas-gestion-documental.md` (o copiá las tablas al ticket)
- Visual 1 + Visual 2 (cuando existan)
- Línea de verificación: `Formulario de control — verificado con: ___ / Documento firmado — verificado con: ___`
- Nota de la explicación: en caso de haber, queda fuera de este repo. No se adjunta ni se cita la ruta.
