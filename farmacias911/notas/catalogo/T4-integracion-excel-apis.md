# T4 — Consolidación Excel / APIs / terceros

**Ticket:** Catálogo — Integración de sistemas  
**Objetivo del ticket:** Levantar casos de consolidación desde Excel, APIs o integración con fuentes de terceros.  
**Alcance:** (1) cómo circulaban los datos · (2) qué se implementó · (3) qué trabajo manual cambió.  
**Uso en landing:** versión pública anonimizada — sin nombres de cliente ni marcas de producto.  
**Responsable:** Mateo Calvache  

---

## Cumplimiento de criterios

| Criterio | Estado | Evidencia en este archivo |
|----------|--------|---------------------------|
| **AC1** ≥2 casos candidatos + con quién se verificó + cuáles se pueden mostrar | Cumple | Tabla § AC1 abajo |
| **AC2** Ficha con problema, qué hizo Manticore, qué cambió, visual, fuente; cifras solo con evidencia | Cumple | § Caso 1 y § Caso 2 (sin cifras inventadas) |
| **AC3** Relato 60–90 s + relevancia para otro cliente | Cumple (texto listo) | § Relato + § Relevancia en cada caso; ensayar en voz antes de la demo |
| **Evidencia** Enlace a fichas, visuales y notas de relato en el ticket | Cumple al pegar path/URL de este MD | `farmacias911/notas/catalogo/T4-integracion-excel-apis.md` |

### AC1 — Casos candidatos y verificación

| Caso | Verificado con | ¿Se puede mostrar? | Notas |
|------|----------------|--------------------|-------|
| **Zonales** (cargas masivas / planificación territorial) | Cinthia Burbano Rosero · Ángeles Correa | **Sí** — versión anonimizada | Confirmado en reunión de proyectos; sin nombrar cliente |
| **Integración SAP** (API / ERP de terceros) | Ángeles Correa (Cinthia en contexto) | **Sí** — como capacidad / patrón | No desarrollar dentro de SAP; conectar por API + jobs |

**Fuente de verificación:** reunión interna de proyectos (Cinthia + Ángeles) + portafolio de productos (fichas Zonales / cierres a ERP).

---

## Caso 1 — Zonales (planificación territorial y cargas masivas)

### Problema
La planificación por territorio y el seguimiento de presupuestos / indicadores de campo suelen vivir en hojas y archivos sueltos. Cuando hay que cargar volúmenes grandes (presupuestos, datos de cobertura y recetas a escala nacional), el trabajo manual se vuelve lento y frágil: cuesta decidir con datos actualizados y por rol (visitador, supervisor, gerencia).

### Cómo circulaban los datos
1. Armado o consolidación en archivos tipo Excel (presupuestos e información de campo).  
2. Carga masiva al sistema (archivos con muchas columnas).  
3. Procesamiento pesado fuera de la sesión del usuario (base de datos / trabajos asíncronos).  
4. Distribución por zona, cuenta/territorio y rol.  
5. Esa misma información alimenta otros módulos operativos (misma base / esquemas).

### Qué implementó Manticore
- Web + API de planificación territorial y presupuestos de visita / campo.  
- Catálogos (territorio, posición, producto/línea, colaborador, etc.).  
- Cargas masivas con procesamiento en base de datos (tablas externas) y vía asíncrona para no trabar la interfaz.  
- Análisis y seguimiento de objetivos / indicadores de campo, con vistas por rol.  
- Dashboards para decidir dónde invertir y cómo: la data cargada queda registrada y seccionada por usuario/rol (no solo un BI de lectura).  
- Calendario / sincronización de presupuestos hacia otros sistemas del ecosistema.

### Qué trabajo manual cambió
- Menos dependencia de armar y cruzar la decisión solo en hojas sueltas.  
- Quien planifica carga y sigue en la herramienta: no espera a que una carga enorme congele la sesión.  
- Cada perfil ve lo suyo (territorio / zona) sin rearmar el Excel para cada reunión de planificación o seguimiento.

### Visual
```mermaid
flowchart TD
  A[Excel / archivo masivo] --> B[Carga]
  B --> C[Procesamiento BD / async]
  C --> D[Zonales: catálogos · presupuestos · indicadores · dashboards por rol]
  D --> E[Otros módulos operativos]
```

```
[Excel / archivo masivo]
        │
        ▼
[Carga → procesamiento BD / async]
        │
        ▼
[Zonales: catálogos · presupuestos · indicadores · dashboards por rol]
        │
        ▼
[Otros módulos operativos / misma base]
```

### Cifras
No se incluyen. No hay evidencia numérica documentada en la verificación; el ticket pide cifras solo cuando existen.

### Relato 60–90 s (notas para AC3)
> “Cuando hay que repartir presupuesto e indicadores de campo a escala nacional, el Excel no aguanta: o se fragmenta entre áreas o la carga traba a quien planifica. En Zonales tomamos el archivo masivo, lo procesamos en la base de forma pesada o asíncrona, y dejamos la decisión en una herramienta con catálogos, dashboards por rol y datos que quedan registrados. Quien entra ve su territorio; la gerencia ve el consolidado. Para un cliente con varios sistemas, la misma idea aplica: el Excel sigue siendo entrada familiar, pero deja de ser el sistema.”

**Duración estimada al leer en voz:** ~70–85 s.  
**Gancho si preguntan “¿y si no es farma?”:** multi-zona, cupos por punto, cargas periódicas, roles distintos.

### Relevancia para otro cliente (ej. retail / farmacia)
Multi-local o multi-zona, presupuestos o cupos por punto, cargas periódicas, necesidad de que cada rol vea solo lo suyo y que eso alimente otros sistemas (ERP/WMS).

### Fuente interna de respaldo
- Portafolio de productos — ficha **Zonales**  
- Reunión Cinthia / Ángeles — proceso de carga (tablas externas / async)  
- **Mostrable en catálogo:** sí, anonimizado  

---

## Caso 2 — Integración con SAP (API / sistemas de terceros)

### Problema
El cliente ya opera un ERP de mercado (SAP u módulo asociado). Ese núcleo es una “caja negra”: no conviene ni es viable reescribirlo. Aun así, la operación necesita que datos y documentos fluyan entre SAP y las aplicaciones a medida (planificación, operación de campo, programación de planta, etc.).

### Cómo circulaban los datos
1. Procesos de negocio viven en apps Manticore y/o archivos.  
2. El cierre o el maestro crítico está en SAP.  
3. Sin integración: exportes manuales, cargas a mano o dobles digitaciones.  
4. Con integración: SAP expone API → Manticore consume, guarda y programa jobs (cron) para mantener el flujo.

### Qué implementó Manticore
- Conexión por **API** a SAP / módulos SAP ligados a facturación u operación.  
- Lectura / escritura según contrato de la API; almacenamiento y orquestación en nuestros servicios.  
- Jobs programados para sincronizar sin intervención diaria.  
- Principias: **no** desarrollamos dentro de SAP; nos integramos como sistema externo cuando hay API.

### Qué trabajo manual cambió
- Menos “bajar a Excel y subir a SAP” como puente cotidiano.  
- Menos doble carga entre la herramienta operativa y el ERP.  
- El usuario termina el flujo en la app de negocio; el ERP recibe lo acordado por integración.

### Visual
```mermaid
flowchart TD
  A[App operativa Manticore] -->|API + jobs| B[SAP / módulo ERP]
  B --> C[Documentos / maestros / facturación según proceso]
```

```
[App operativa Manticore]
        │
        │  API + jobs
        ▼
[SAP / módulo ERP]
        │
        ▼
[Documentos / maestros / facturación según proceso]
```

### Cifras
No se incluyen. El valor defendible es el patrón técnico (API + jobs) y la reducción del puente manual; sin métrica numérica verificada en esta evidencia.

### Relato 60–90 s (notas para AC3)
> “Muchas empresas ya tienen SAP u otro ERP. No les pedimos cambiarlo. Si hay API, nos conectamos, guardamos lo que necesitamos y dejamos jobs que mantengan el flujo. El equipo trabaja en pantallas hechas a su proceso; el ERP sigue siendo la caja fuerte. Eso es integración de terceros sin pelear contra el core.”

**Duración estimada al leer en voz:** ~55–70 s.  
**Gancho si preguntan “¿y sin API?”:** se evalúa bot o carga controlada (otro capítulo); este caso es el happy path con API.

### Relevancia para otro cliente (ej. cadena de farmacias)
Conviven ERP + WMS + sistemas sin código fuente. Mensaje: **API cuando existe**; si no hay API, otro approach. Aquí el caso mostrable es API ↔ SAP.

### Fuente interna de respaldo
- Reunión Ángeles Correa — SAP / API / cronjobs; no desarrollo dentro de SAP  
- Portafolio — cierres de herramientas operativas hacia ERP/planta (sin nombrar cuenta)  
- **Mostrable en catálogo:** sí, como capacidad transversal  

---

## Uso conjunto en landing (bloque T4)

| Bloque | Contenido |
|--------|-----------|
| Historia 1 | Zonales — del Excel masivo a la decisión por territorio |
| Historia 2 | SAP — el ERP se queda; nos conectamos por API |
| Cierre | Entrada familiar (archivo) + procesamiento serio + integración al sistema que ya usan |

**Tags:** `integración` · `excel` · `cargas masivas` · `API` · `ERP` · `farmacia/retail` · `campo`

### No publicar
- Nombres de cliente  
- Marcas de producto / líneas comerciales  
- Detalle de reuniones internas del cliente  
- Credenciales, rutas, esquemas reales de BD  
- Limitaciones o conflictos con terceros nombrados  

---

## Checklist evidencia en el ticket

- [x] Enlace / path a este archivo en el ticket T4  
- [x] Fichas (2) con alcance completo  
- [x] Visuales (mermaid + ASCII)  
- [x] Notas de relato 60–90 s + relevancia otro cliente  
- [ ] Ensayo oral del relato antes de presentar al cliente (responsable)
