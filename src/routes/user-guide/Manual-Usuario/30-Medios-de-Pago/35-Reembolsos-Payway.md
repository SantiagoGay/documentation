# Reembolsos Payway

> **Ubicación en el sistema:** Menú principal → **Cobros electrónicos** → **Reembolsos Payway**  
> **Usuarios habilitados:** Encargados y Dueño

---

## Descripción General

Consultás los reembolsos pedidos a Payway y en qué estado están. Desde acá no se crean: para devolverle la plata a un cliente, anulá el cobro desde la mesa.

---

## Requisitos Previos

- Que **Terminal SmartPOS** use Payway en [Configuración › Cobros](/user-guide/configuracion-procesadores). Si no, esta opción no aparece en el menú.
- Tener los permisos **Configuración de Cobros** (solapa **Sistema**) y **Gastos** (solapa **Finanzas**) en [Permisos por Rol](/user-guide/permisos-por-rol).

---

## Guía de Uso

### Buscar un reembolso

1. Elegí **Fecha Desde** y **Fecha Hasta**.
2. Tocá **Buscar Reembolsos**.
3. Mirá el **Monto** y el **Estado**. Salen en inglés:
   - Verde (APPROVED, CONFIRMED): confirmado.
   - Amarillo (PENDING, REFUND_REQUEST): pendiente.
   - Rojo (REJECTED, CANCELLED): rechazado o cancelado.
4. Tocá **Ver** para el detalle.

### Devolverle un cobro al cliente

1. Entrá a la mesa. Si ya la cerraste, buscala en [Cobros](/user-guide/transacciones-de-cobro) y tocá su número.
2. En la lista de cobros, tocá **Corregir**.
3. Escribí el **Motivo (obligatorio)** y tocá el botón rojo **Anular** con el monto.

✅ **Quedó bien si:** la devolución aparece en [Anulaciones Payway](/user-guide/anulaciones-payway). No se ve en esta pantalla.

⚠️ **Ojo:** anular el cobro no anula la factura. Para eso, hacé la nota de crédito en [Tickets Fiscales](/user-guide/tickets-fiscales).

---

## Acciones Disponibles

| Acción | Descripción |
|---|---|
| **Buscar Reembolsos** | Trae los reembolsos entre las fechas elegidas. |
| **Ver** | Muestra el detalle del reembolso. |
| **Cancelar** | Cancela un reembolso que todavía está pendiente. |

---

## Resolución de Problemas

| Situación | Solución |
|---|---|
| Devolviste un cobro y no aparece acá. | Se hizo como anulación. Buscalo en [Anulaciones Payway](/user-guide/anulaciones-payway). |
| No encontrás cómo crear un reembolso. | Desde acá no se puede. Anulá el cobro desde la mesa. |
| No aparece ningún reembolso. | Ampliá las fechas y volvé a buscar. |
