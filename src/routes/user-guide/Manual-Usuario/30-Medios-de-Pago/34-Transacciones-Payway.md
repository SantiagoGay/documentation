# Transacciones Payway

> **Ubicación en el sistema:** Menú principal → **Cobros electrónicos** → **Transacciones Payway**  
> **Usuarios habilitados:** Encargados y Dueño

---

## Descripción General

Consultás en Payway lo que pasó por tus terminales, un día por vez. Para buscar en varios días, por mesa o por monto, usá [Cobros](/user-guide/transacciones-de-cobro).

---

## Requisitos Previos

- Que **Terminal SmartPOS** use Payway en [Configuración › Cobros](/user-guide/configuracion-procesadores). Si no, esta opción no aparece en el menú.
- Tener los permisos **Configuración de Cobros** (solapa **Sistema**) y **Gastos** (solapa **Finanzas**) en [Permisos por Rol](/user-guide/permisos-por-rol).

---

## Guía de Uso

### Consultar un cobro específico con tarjeta

1. En **Fecha a Buscar**, elegí el día.
2. Si querés, elegí el **Estado del Pago** o escribí el **ID Terminal (opcional)**.
3. Tocá **Buscar Pagos**.
4. Tocá el ojo (**Ver detalles**).

### Revisar un cobro que quedó dudoso

1. Buscá el cobro.
2. Tocá la lupa (**Verificar estado actual**).

✅ **Quedó bien si:** ves el estado que tiene Payway en ese momento.

### Devolverle la plata al cliente

1. Entrá a la mesa. Si ya la cerraste, buscala en [Cobros](/user-guide/transacciones-de-cobro) y tocá su número.
2. En la lista de cobros, tocá **Corregir**.
3. Escribí el **Motivo (obligatorio)** y tocá el botón rojo **Anular** con el monto.

Así se devuelve en Payway y también queda anulado en el sistema.

⚠️ **Ojo:** el botón **Anular pago (Reversal)** de esta pantalla también devuelve la plata, y no se puede deshacer. No lo uses para probar.

---

## Acciones Disponibles

| Acción | Descripción |
|---|---|
| **Buscar Pagos** | Trae los pagos del día elegido. |
| **Limpiar** | Borra los filtros. |
| **Verificar estado actual** (lupa) | Le pregunta a Payway cómo está ese pago ahora. |
| **Ver detalles** (ojo) | Muestra los datos del pago. |
| **Cancelar pago** | Cancela uno que todavía está pendiente. |
| **Anular pago (Reversal)** | Devuelve un pago aprobado. |

---

## Resolución de Problemas

| Situación | Solución |
|---|---|
| No aparece el cobro. | Fue otro día o en otra terminal. Cambiá la fecha y borrá el **ID Terminal**. |
| Figura rechazado. | No se cobró. Pedile al cliente otro medio de pago. |
| Dice que está pendiente de confirmación. | Confirmalo en la terminal y volvé a buscar. |
| Dice **No se pudo confirmar la operación**. | No lo intentes de nuevo todavía: primero tocá la lupa y mirá si ya se hizo. |
