# Anulaciones Payway

> **Ubicación en el sistema:** Menú principal → **Cobros electrónicos** → **Anulaciones Payway**  
> **Usuarios habilitados:** Encargados y Dueño

---

## Descripción General

Consultás los cobros con terminal que se anularon y si Payway ya los confirmó. La anulación se hace desde la mesa, no acá.

---

## Requisitos Previos

- Que **Terminal SmartPOS** use Payway en [Configuración › Cobros](/user-guide/configuracion-procesadores). Si no, esta opción no aparece en el menú.
- Tener los permisos **Configuración de Cobros** (solapa **Sistema**) y **Gastos** (solapa **Finanzas**) en [Permisos por Rol](/user-guide/permisos-por-rol). Para anular, la acción es la de anular: de fábrica la tienen el encargado y el dueño.

---

## Guía de Uso

### Anular un cobro realizado en el día

1. Entrá a la mesa. Si ya la cerraste, buscala en [Cobros](/user-guide/transacciones-de-cobro) y tocá su número.
2. En la lista de cobros, tocá **Corregir**.
3. Escribí el **Motivo (obligatorio)** y tocá el botón rojo **Anular** con el monto.

⚠️ **Ojo:** anular devuelve la plata al cliente y no se puede deshacer. Tampoco anula la factura: para eso, hacé la nota de crédito en [Tickets Fiscales](/user-guide/tickets-fiscales).

### Ver si una anulación se confirmó

1. Elegí **Fecha Desde** y **Fecha Hasta**.
2. Tocá **Buscar Anulaciones**.
3. Tocá **Ver** para el detalle.

✅ **Quedó bien si:** el **Estado** está en verde (APPROVED o CONFIRMED). En amarillo está pendiente; en rojo, rechazada.

---

## Acciones Disponibles

| Acción | Descripción |
|---|---|
| **Buscar Anulaciones** | Trae las anulaciones entre las fechas elegidas. |
| **Ver** | Muestra el detalle de la anulación. |
| **Cancelar** | Cancela una anulación que todavía está pendiente. |

---

## Resolución de Problemas

| Situación | Solución |
|---|---|
| En la mesa no aparece **Corregir**. | Tu rol no puede anular cobros. Pedíselo al encargado o al dueño. |
| La anulación sigue en amarillo. | Falta que la terminal la confirme. Fijate que esté prendida y con internet, y volvé a buscar. |
| Dice **No se encontraron anulaciones para los filtros especificados.** | Ampliá las fechas y volvé a buscar. |
