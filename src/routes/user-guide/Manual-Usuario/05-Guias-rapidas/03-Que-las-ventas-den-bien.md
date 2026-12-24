# Que las ventas den bien

Una venta queda bien cuando la mesa pasó por tres botones: Cerrar, Cobrar y Checkout. Acá está el porqué y cómo comparar los números.

## Los tres pasos de cada mesa

1. **Cerrar**: la cuenta queda lista y no se agregan más productos.
2. **Cobrar**: registrás con qué pagó. La plata entra en la caja.
3. **Checkout**: la mesa se va del salón y pasa a «Cobrado hoy».

> [!OJO] Cobrar no termina la mesa. Sin **Checkout**, la plata está en la caja pero la mesa sigue ocupada y no suma en «Cobrado hoy».

## Encontrar las mesas que quedaron colgadas

En **Salón de Ventas**, por el color de la tarjeta:

| Color | Qué falta |
|---|---|
| Blanco con borde azul | Está abierta: cerrar, cobrar y checkout |
| Rojo | Está cerrada: cobrar y checkout |
| Verde | Está cobrada: solo el checkout |

## Por qué Ventas, Cobros y Caja no son el mismo número

Miden cosas distintas. Que no coincidan no siempre es un error.

| Número | Qué suma | De qué día |
|---|---|---|
| **Ventas** | El total de las mesas, **aunque no estén cobradas** | Del día en que se **abrió** la mesa |
| **Cobros** | La plata que entró, con todos los medios | Del momento del cobro |
| **Caja** | Solo efectivo | Del turno: desde que se abre hasta que se cierra |

El día de una venta no termina a medianoche. De fábrica, en un restaurante termina a las 6: una mesa abierta a la 1 cuenta para el día anterior.

**Ejemplo.** Mesa abierta a las 23:30 y cobrada a las 00:30 con tarjeta. La venta es de ayer y el cobro es de hoy. En el efectivo de la caja no aparece, porque fue con tarjeta.

## Comparar ventas con caja sin confundirse

1. Cerrá, cobrá y hacé el checkout de todas las mesas.
2. Entrá a Reportes › **Ventas x Tipos de Cobro** y elegí el día.
3. Mirá solo la fila **Efectivo**.
4. Comparala con los cobros en efectivo de todos los arqueos de ese día.

> [!OJO] Ese reporte corta a la medianoche y la caja no. Si tu turno la pasa, los cobros de la madrugada están en el día siguiente: sumalos antes de comparar.

Si no coinciden, revisá Finanzas › **Cobros sin arqueo**: ahí están los cobros que no entraron en ninguna caja.

## Errores que cambian el número

| Qué pasó | Qué provoca | Qué hacer |
|---|---|---|
| Mesa abierta que nadie usó | Suma como venta | Anulala (lo hace el encargado) |
| «Cambiar Estado» a Cobrada para sacarla | Venta sin plata en la caja | Usá Cobrar y Checkout |
| «Checkout de todos modos» con pagos pendientes | Venta sin cobro | Elegí **Aprobar pagos primero** y tocá **✓** en cada uno |
| Se anuló la mesa para corregir un producto | Se borran la venta y los cobros a mano | Reabrila y sacá solo ese producto |
| Cobraste en efectivo y era tarjeta | La caja da faltante | [Corregí el medio de cobro](/user-guide/cobros) |
