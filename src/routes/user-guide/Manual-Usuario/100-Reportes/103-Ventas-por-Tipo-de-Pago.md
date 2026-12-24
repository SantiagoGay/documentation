# Ventas por Tipo de Pago

> **Ubicación en el sistema:** Menú principal → **Reportes** → **Ventas** → **Ventas x Tipos de Cobro**  
> **Perfil de usuario:** Dueños, encargados y auditores  

---

## ¿Qué es y para qué sirve esta pantalla?

Muestra cuánto te pagaron con cada medio: efectivo, tarjeta, QR o transferencia.

Suma **cobros**, no ventas: una mesa sin cobrar no aparece acá. Para saber cuánta plata de tarjetas y QR ya te depositaron, usá **Liquidaciones (a acreditar)** (Paso 3).

---

## Requisitos para empezar a usarlo

- Tener el permiso **Reportes Básicos** (solapa **Reportes**) en [Permisos por Rol](/user-guide/permisos-por-rol).
- Tener activos los medios con los que cobrás en [Tipos de Pago](/user-guide/tipos-de-pago).

---

## Botones, Filtros y Métricas: ¿Qué es cada cosa?

| Elemento / Columna | Ubicación | Función |
|---|---|---|
| **Fechas** y **Aceptar** | Encabezado | Eligen el período. De entrada muestra los últimos 30 días. |
| **Total Recaudado** | Tarjetas | La plata que entró, con todos los medios. |
| **Transacciones** | Tarjetas | Cantidad de cobros. |
| **Detalle por Tipo de Pago** | Tabla | Cantidad, total, promedio y porcentaje de cada medio. |
| **Por Hora del Día** / **Por Día de la Semana** | Gráficos | Cuándo te pagan más. |

---

## Guía Paso a Paso: ¿Cómo se usa?

### Paso 1: Ver cuánto entró por cada medio
1. Entrá a **Reportes** → **Ventas** → **Ventas x Tipos de Cobro**.
2. Elegí las fechas y tocá **Aceptar**.
3. En **Detalle por Tipo de Pago**, buscá el medio que te interesa.

✅ **Quedó bien si:** cada medio que usaste aparece con su total.

### Paso 2: Comparar el efectivo con la caja
1. Cerrá, cobrá y hacé el checkout de todas las mesas.
2. Elegí un solo día y anotá el total de **Efectivo**.
3. Sumá los cobros en efectivo de todos los [arqueos](/user-guide/arqueos-de-caja) de ese día.
4. Compará solo cobros: el importe inicial, los retiros y los pagos no están en este reporte.

⚠️ **Ojo:** este reporte corta a las 00:00 y la caja no. Si el turno pasa la medianoche, los cobros de la madrugada están en el día siguiente: sumalos antes de comparar.

Si no coincide, revisá **Finanzas** → **Caja** → **Cobros sin arqueo**: son los cobros que no entraron en ninguna caja.

### Paso 3: Ver la plata que falta que te depositen
1. Entrá a **Reportes** → **Ventas** → **Liquidaciones (a acreditar)**.
2. Elegí las fechas de los cobros y tocá **Aceptar**.
3. Mirá **Pendiente de liquidación (neto)**: es lo que todavía no te depositaron.
4. En **Próximas acreditaciones**, buscá la fecha en **Se acredita el**.

**Comisiones del procesador** es lo que se quedó la tarjeta o el QR. Mercado Pago trae el dato real. Los que dicen **estimado** usan la comisión y los días de cada medio: se cargan en [Tipos de Pago](/user-guide/tipos-de-pago), con la rueda dentada (**Más opciones**), en **Días hasta acreditación** y **Comisión (%)**.

---

## Consejos de Gestión y Buenas Prácticas

- **Tarjetas:** compará el total de cada tarjeta con el cierre de lote del posnet el mismo día. Una diferencia se encuentra más fácil con pocos cobros.

---

## ¿Qué hacer si algo no sale bien? (Problemas Comunes)

| Situación | Causa Posible | Solución |
|---|---|---|
| Da menos que las ventas. | Hay mesas sin cobrar. | Cobralas o anulalas. |
| Da más que las ventas. | Se cobraron propinas junto con la mesa, o mesas de otro día. | Es normal: mirá [por qué dos reportes no dan igual](/user-guide/resumen-general). |
| Las tarjetas no coinciden con el posnet. | Un cobro se cargó con otro medio. | Corregí el medio en [Transacciones de Cobro](/user-guide/transacciones-de-cobro). |
| La plata de la tarjeta no llegó al banco. | Cobrar no es acreditar. | Fijate cuándo entra en **Liquidaciones (a acreditar)**. |
| Liquidaciones avisa que hay cobros sin datos. | A ese medio le faltan la comisión y los días. | Cargalos como en el Paso 3. |
| «Reporte no disponible todavía». | Liquidaciones no está activado en tu organización. | Escribile a soporte. |
