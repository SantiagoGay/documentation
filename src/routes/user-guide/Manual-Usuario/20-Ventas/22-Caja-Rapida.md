# Caja Rápida

> **Ubicación en el sistema:** Menú principal → **Ventas** → **Operación Diaria** → **Caja Rápida**  
> **Usuarios habilitados:** Cajeros, Adicionistas y Encargados

---

## Descripción General

Vendés en el mostrador sin abrir una mesa: tocás productos y cobrás. La venta cuenta en el momento, acá no hay Checkout.

---

## Requisitos Previos

- Que la Caja Rápida esté activada en tu organización. Si no lo está, no aparece en el menú.
- Tener el permiso **Registradora** (solapa **Ventas**) en [Permisos por Rol](/user-guide/permisos-por-rol).
- Tener tu caja abierta. Si falta, la pantalla te muestra **Abrir caja**.
- Que tu usuario esté vinculado a un mozo en [Mozos](/user-guide/mozos).

---

## Guía de Uso

### Seleccionar productos y armar el carrito

1. Tocá el producto. Para llevar tres, tocalo tres veces.
2. Si no se agrega solo, escribí el importe y tocá **Agregar**.
3. Repetí con cada producto.

El teclado numérico carga importes, no cantidades.

### Corregir antes de cobrar

- **Cambiar un precio:** tocá el precio, escribí el nuevo y tocá **Guardar precio**.
- **Sacar un producto:** tocá su renglón. Tenés 5 segundos para **Deshacer**.
- **Empezar de cero:** tocá **Vaciar**.

### Cobrar y emitir el ticket

1. Revisá el total y tocá **Cobrar**.
2. En **¿Cómo paga?**, tocá el medio de pago. Si no está, abrí **Más medios de pago**.
3. Con QR o terminal, esperá: la venta se termina sola cuando el cobro se acredita.
4. Si te piden factura, tocá **Imprimir Ticket Fiscal** en el aviso final. De fábrica sale el remito, no la factura.

✅ **Quedó bien si:** la pantalla dice **Venta cobrada**.

⚠️ **Ojo:** al tocar el medio de pago, la venta se cobra en ese momento. No pide confirmación ni calcula el vuelto.

---

## Acciones Disponibles

| Acción | Descripción |
|---|---|
| **Productos** | Agrega el producto a la venta. Si hay muchos, usá **Buscar producto**. |
| **Agregar** | Suma el producto con el importe que escribiste. |
| **Vaciar** | Borra todo lo cargado, sin cobrar. |
| **Cobrar** | Abre los medios de pago. |
| **Imprimir Remito / Imprimir Ticket Fiscal** | Imprimen el comprobante desde el aviso **Venta cobrada**. |
| **Abrir caja** | Abre tu caja para empezar a vender. |
| **Ingresar dinero / Retirar dinero** | Registran la plata que ponés o sacás del cajón. Están en el menú con el nombre de tu caja. |
| **Cerrar caja** | Cierra tu caja. Está en el mismo menú. Ver [Arqueos de Caja](/user-guide/arqueos-de-caja). |

---

## Resolución de Problemas

| Situación | Solución |
|---|---|
| **Cobrar** está apagado. | La venta está vacía. Agregá un producto. |
| Dice **Abrí la caja para empezar a vender**. | Tocá **Abrir caja** y poné con cuánta plata arrancás. |
| Dice **Debe configurar al menos 1 mozo con su usuario**. | Pedile al encargado que vincule tu usuario a un mozo en [Mozos](/user-guide/mozos). |
| El cliente cambia de medio mientras esperás el QR o la terminal. | Tocá **Cancelar** y elegí otro medio. |
| Dice **Venta cobrada sin conexión**. | No hay internet. Seguí vendiendo: la venta se envía sola cuando vuelve. |
| Dice **Ventas cobradas sin registrar**. | El sistema las rechazó: no están en las ventas ni en la caja. Cargalas de nuevo y después tocá **Ya la cargué, quitar**. |
