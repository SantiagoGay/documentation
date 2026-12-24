# Resumen de Stock

> **¿Dónde está en el sistema?:** Menú principal → **Stock** → **Stock** (o **Inventario** → **Resumen de Stock**)  
> **¿Quién lo usa?:** Depósito, Cocina, Encargados y Dueños  

---

## 🎯 ¿Qué es y para qué sirve esta pantalla?

Cuánto hay de cada mercadería y qué está por debajo del mínimo. Para que el número dé bien, tres reglas:

1. **Lo que no sumaste al stock no se mueve**, ni al vender ni al comprar. Se suma en [Stock de Mercaderías](/user-guide/stock-mercaderias).
2. **Baja al comandar y sube al recibir la orden de compra.** Cobrar o cargar la factura no lo cambia.
3. **Si el plato tiene receta, se controlan los ingredientes, no el plato.**

| Qué hacés | Qué pasa con el stock |
|---|---|
| Comandar, o cobrar en **Caja Rápida** | Baja |
| Cerrar o cobrar una mesa | No cambia: ya bajó al comandar |
| Anular y contestar que **no** se preparó | Vuelve a subir |
| [Recibir una orden de compra](/user-guide/flujo-de-compras) | Sube |
| Cargar el gasto o pagarlo | No cambia |

Tu organización puede haber elegido que suba al cargar la factura de la orden o al autorizarla: se ve en **Configuración general** → **Compras y stock** → **Recepción de mercadería**.

---

## 🔑 Requisitos para empezar a usarlo

- Tener el permiso **Stock** (solapa **Operaciones**) en [Permisos por Rol](/user-guide/permisos-por-rol).
- Saber qué pantalla tenés. Si en **Stock** ves **una sola opción**, es la nueva. Si ves varias, como **Stock Mercaderías**, es la anterior. Se cambia con **Stock nuevo**, en **Configuración general** → **Compras y stock**.

---

## 🎨 Botones y Filtros: ¿Qué es cada cosa?

| Botón / Filtro | ¿Dónde está? | ¿Qué hace al tocarlo? |
|---|---|---|
| ⚠️ **bajo el mínimo** / **sin stock** | Pantalla nueva, arriba de la lista | Muestra solo lo que falta. |
| 🔔 **Avisarme** | Pantalla nueva, al tocar un producto | Carga el mínimo y avisa cuando baja de ahí. |
| 📉 **Alertas Stock Bajo** | Pantalla anterior | Dice cuántos productos están bajo el mínimo. |
| 📋 **Productos con Stock Bajo** | Pantalla anterior | La lista, con lo que hay y cuánto falta. |

---

## 📑 Guía Paso a Paso: ¿Cómo se usa?

### Paso 1: Ver qué falta
- **Pantalla nueva:** tocá **bajo el mínimo** o **sin stock**.
- **Pantalla anterior:** mirá **Productos con Stock Bajo**.

Solo avisa de los productos que tienen un mínimo cargado.

### Paso 2: Recibir un aviso cuando quede poco
1. En la pantalla nueva, tocá el producto y después **Avisarme**.
2. En **Avisarme cuando baje de…**, poné la cantidad y tocá **Guardar**.

Llega por el chat del sistema a quien tiene permiso de stock o de compras. En la pantalla anterior, el mínimo se carga en [Stock de Mercaderías](/user-guide/stock-mercaderias).

### Paso 3: Comprobar que un producto descuenta bien
Seguí este ejemplo con uno tuyo. Gaseosa que se compra por caja de 12:

| Qué pasa | Cambio | Quedan |
|---|---|---|
| Contás y la sumás al stock | + 24 | 24 |
| Pedís 2 cajas | 0 | 24 |
| Recibís las 2 cajas | + 24 | 48 |
| Cargás la factura y la pagás | 0 | 48 |
| Se comandan 3 | − 3 | 45 |
| Se cobra la mesa | 0 | 45 |

Con una pizza con receta de 0,3 kg de masa y 250 g de muzzarella, comandar 2 baja 0,6 kg de masa y 0,5 kg de muzzarella. Para eso sumá al stock la masa y la muzzarella, **no la pizza**.

---

## ⚠️ ¿Qué hacer si algo no sale bien? (Problemas Comunes)

| ¿Qué te pasa? | ¿Por qué puede ser? | ¿Cómo se soluciona? |
|---|---|---|
| Vendés y no baja. | El producto no está sumado al stock. | [Sumalo](/user-guide/stock-mercaderias) con lo que hay hoy. |
| Compraste y no subió. | No recibiste la orden, o no está sumado. | [Recibí la orden](/user-guide/flujo-de-compras), o sumalo y contá. |
| Entraron 2 en vez de 24. | La **Equivalencia** quedó en 1. | Corregila en [Mercaderías](/user-guide/mercaderias) y contá. |
| Vendés un plato y no bajan sus ingredientes. | Está sumado el plato. | Tocá el plato → **Más opciones** → **Dejar de controlar**. |
| Está en negativo. | Se vendió más de lo que figuraba: falta anotar una compra o una producción. | Corregí la causa y después [contá](/user-guide/stock-mercaderias). |
| El stock físico no coincide con el sistema. | Faltó anotar mermas, compras o producciones. | [Contá](/user-guide/stock-mercaderias): el stock queda en lo que escribís. |
