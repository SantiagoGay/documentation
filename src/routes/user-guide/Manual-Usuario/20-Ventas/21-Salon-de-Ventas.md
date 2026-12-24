# Salón de Ventas

> **Ubicación en el sistema:** Menú principal → **Ventas** → **Operación Diaria** → **Salón de Ventas** o **Salón (nuevo)**  
> **Usuarios habilitados:** Cajeros, Mozos y Encargados de Salón

---

## Descripción General

Es la pantalla principal del local: abrís las mesas, mandás los pedidos a la cocina, cobrás y terminás cada mesa. También aparecen acá los pedidos de delivery y mostrador.

**Una venta queda bien cuando la mesa pasó por tres botones: Cerrar, Cobrar y Checkout.**

| Color de la tarjeta | Qué significa | Qué falta |
|---|---|---|
| Blanco con borde azul | Está abierta | Cerrar, cobrar y checkout |
| Rojo | Está cerrada | Cobrar y checkout |
| Verde | Está cobrada | Solo el checkout |

![Vista del Salon de Ventas con mesas por mozo](images/ventas/salon-de-ventas.png)
_Vista del Salón de Ventas organizada por mozo, con tarjetas de mesas y botones de apertura_

Tu menú muestra una sola de las dos versiones. En **Salón (nuevo)** los pasos son los mismos y cambian algunos botones: están en la tabla de **Acciones Disponibles**, más abajo.

---

## Requisitos Previos

- Tener **tu caja abierta**. Si falta, al cobrar te ofrece **Abrir Caja** y el cobro sigue. La caja se asigna en [Listado de Cajas](/user-guide/listado-de-cajas).
- Tener el permiso **Salón** (solapa **Ventas**) y, para cobrar, **Cajero**, en [Permisos por Rol](/user-guide/permisos-por-rol).
- Tener al menos un mozo asignado a tu usuario, en [Usuarios del Sistema](/user-guide/usuarios-del-sistema).

---

## Guía de Uso

### Abrir una mesa y tomar el pedido

1. En la columna del mozo, tocá **Abrir Mesa**.
2. En **Descripción de Mesa**, escribí el número o el nombre, y tocá **Guardar**.
3. Tocá la mesa y después **Nueva Comanda**.
4. Tocá cada producto.
5. Tocá **Comandar**.

✅ **Quedó bien si:** el pedido figura en la mesa y en la cocina.

⚠️ **Ojo:** **Guardar sin imprimir** lo suma a la cuenta, pero la cocina no se entera. **Enviar Comanda** reimprime uno que ya salió: la cocina puede prepararlo dos veces.

### Cobrar y cerrar la mesa

1. Cuando pidan la cuenta, tocá **Cerrar**.
2. Tocá **Cobrar**.
3. Elegí el medio con el que pagó **de verdad**:
   - **Efectivo, paga justo:** tocá **Efectivo justo**.
   - **Efectivo, con vuelto:** escribí **¿Con cuánto paga el cliente?**, tocá **Cobrar con Efectivo** y dale el **Vuelto** que marca la pantalla.
   - **Tarjeta, transferencia o QR:** elegí el medio. Con terminal, QR o link, esperá a verlo acreditado.
4. Tocá **Checkout** y confirmá con **Sí, checkout**.

✅ **Quedó bien si:** la mesa sale del salón y suma en **Cobrado hoy**, en el inicio.

⚠️ **Ojo:** cobrar no termina la mesa. Sin **Checkout**, la plata está en la caja, pero la mesa sigue ocupada y no suma en **Cobrado hoy**.

### Dividir el pago o cobrar una parte

1. En **Cobrar**, tocá **Dividir** y elegí en cuántos pagos.
2. Poné el monto de cada uno y elegí el medio con **+ Método**.
3. Cuando diga **Completo**, confirmá los pagos.

Si paga solo una parte, escribí ese monto y tocá **Confirmar Cobro Parcial**. Por el resto, **Agregar Cobro**.

### Aprobar un cobro pendiente

El mozo ve **Informar pago** en vez de **Cobrar**. Eso no entra a la caja hasta que se aprueba.

1. En la mesa, buscá **Pendientes**.
2. Tocá **✓** en el cobro, o **Aprobar todos**. El efectivo entra en la caja de quien aprueba.

⚠️ **Ojo:** con cobros pendientes no toques **Checkout de todos modos**: la venta queda sin plata en la caja.

### Hacer la factura

1. Si la pide a su nombre, elegí el [cliente](/user-guide/clientes) en **Opciones** → **Cliente**.
2. En **Factura Fiscal**, tocá **Imprimir**, o **Emitir** si no querés papel.

El tipo sale solo, según tus datos fiscales y los del cliente. El **Remito** no es una factura.

### Sacar un producto mal cargado

1. Si la mesa está cerrada, tocá **Reabrir**.
2. En el producto, tocá **⇩**. Saca de a una unidad.
3. Si pregunta **¿Ya se elaboró?**, contestá la verdad: con **No, no se elaboró** vuelve al stock; con **Sí, ya se elaboró**, no.

### Corregir o anular un cobro

- **Te equivocaste de medio:** no anules. Cambialo desde [Transacciones de Cobro](/user-guide/transacciones-de-cobro), antes de cerrar la caja.
- **El cobro no existió** (encargado o dueño): en la mesa, abrí **Cobros**, tocá la flecha **Corregir cobro**, escribí el motivo y tocá **Anular** con el importe.

Anular el cobro no anula la factura: para eso, hacé la nota de crédito en [Tickets Fiscales](/user-guide/tickets-fiscales). No uses **Eliminar (forzado)**: cambia una caja ya cerrada y no se deshace.

### Anular una mesa (encargado o dueño)

Usalo solo si la venta no existió. Para un producto mal cargado, sacá el producto.

1. Tocá **Opciones** → **Anular Mesa**.
2. Confirmá con **Si, anular!**

La venta y sus cobros se borran, y los productos vuelven al stock. Si fue un error, se restaura en [Histórico de Mesas](/user-guide/historico-de-mesas).

---

## Acciones Disponibles

| Acción | En Salón (nuevo) | Descripción |
|---|---|---|
| **Abrir Mesa** | **Abrir mesa** | Abre una mesa en la columna de un mozo. |
| **Nueva Comanda** | **Agregar comanda** | Carga productos a la mesa. |
| **Comandar** | **Comandar** | Manda el pedido a la cocina y la barra. |
| **Cerrar** | **Cerrar mesa** | Deja la cuenta lista. No se agregan más productos. |
| **Cobrar** | **Cobrar** | Registra con qué pagó. |
| **Dividir** | **Dividir el pago** | Reparte el cobro entre varios medios o personas. |
| **Checkout** | **Hacer checkout** | Termina la mesa. Si tocás **Listo**, la mesa queda en **Cerradas** → **Cobradas**. |
| **⇩** en un producto | Tocá el producto y bajá la **Cantidad** | Saca unidades de la cuenta. |
| **Opciones** → **Cliente** | — | Elegilo antes del descuento, porque lo cambia o lo borra. |
| **Opciones** → **Descuento** | — | Aplica uno de los creados en [Descuentos](/user-guide/descuentos), con la mesa abierta. |
| **Opciones** → **Mozo** | — | Pasa la mesa abierta a otro mozo. |
| **Opciones** → **Dividir Mesa** | — | Crea otra mesa con lo que marques, sin el descuento. |

---

## Resolución de Problemas

| Situación | Solución |
|---|---|
| Cobraste y la mesa sigue en el salón. | Falta el **Checkout**. |
| **Cobrado hoy** da de menos. | Hay mesas cobradas sin checkout. Buscá las verdes y tocá **Checkout**. |
| Los reportes dan más que lo cobrado. | Quedaron mesas sin cobrar. Buscalas en [Histórico de Mesas](/user-guide/historico-de-mesas). |
| Una venta de madrugada figura en el día anterior. | Es correcto: cuenta el día en que se abrió la mesa. |
| Dice **Caja Cerrada** o **Tu caja está cerrada** al cobrar. | Tocá **Abrir Caja**: el cobro sigue. |
| Dice **Pago informado** o **Pendiente**. | Que lo apruebe un cajero o encargado con su caja abierta. |
| Dice «Esta mesa tiene cobros ya procesados o de una caja cerrada». | Para anular la mesa, anulá primero cada cobro. |
| Dice que **la factura electrónica NO se emitió**. | ARCA la rechazó. Corregí los datos del cliente y repetí. |
| La comanda no sale en la cocina. | Revisá que el producto tenga [impresora](/user-guide/configuracion-impresion) o [puesto](/user-guide/puestos-de-comanda), y que Fiscalberry esté abierto. |
| Dice **No tenés mozos asignados**. | Pedí que te tilden uno en [Mozos](/user-guide/mozos). |
| No aparece **Reabrir**. | La mesa ya tuvo checkout. Reabrila en [Histórico de Mesas](/user-guide/historico-de-mesas). |
| Falta un botón. | Tu rol no lo tiene. Pedíselo al encargado. |
| Dice **Cobro guardado**. | No hay internet. Se envía solo: no cambies de equipo. |
