# Movimientos de Stock

> **¿Dónde está en el sistema?:** Menú principal → **Stock** → **Stock** → **Movimientos** (o **Movimientos** → **Movimientos**)  
> **¿Quién lo usa?:** Depósito, Encargados y Dueños  

---

## 🎯 ¿Qué es y para qué sirve esta pantalla?

Todo lo que subió o bajó el stock: ventas, compras, conteos, mermas y cargas a mano. Sirve para averiguar **por qué** un número no da, y para cargar o deshacer una entrada o una salida.

---

## 🔑 Requisitos para empezar a usarlo

- Tener el permiso **Stock** (solapa **Operaciones**) en [Permisos por Rol](/user-guide/permisos-por-rol).

---

## 🎨 Botones y Campos: ¿Qué es cada cosa?

| Botón / Campo | ¿Dónde está? | ¿Qué hace al tocarlo / completarlo? |
|---|---|---|
| 🔍 **Buscar por nombre** | Arriba | Muestra los movimientos de un producto. |
| 📅 **Período** | Pantalla nueva | Hasta dónde mirar. Viene en **7 días**. |
| 🏷️ **Ventas / Compras / Conteos / Mermas / Producción / A mano** | Pantalla nueva | Filtra por tipo. |
| 🔄 **Entró / Salió** | Pantalla nueva, al tocar un producto | Carga una entrada o una salida. En la anterior, **Agregar Movimiento de Stock**. |
| ↩️ **Deshacer** | Pantalla nueva, en cada movimiento | Anula una carga a mano, una merma o una producción. |
| 📊 **Descargar Excel** | Arriba | Baja los movimientos. |

---

## 📑 Guía Paso a Paso: ¿Cómo se usa?

### Paso 1: Averiguar qué pasó con un producto
1. Buscalo por nombre y ajustá el **Período**.
2. Mirá qué lo subió y qué lo bajó. Si falta una compra o una producción, ahí está la diferencia.

### Paso 2: Cargar una entrada o una salida
1. En **Stock**, tocá el producto y después **Entró / Salió**.
2. Elegí **Entró** o **Salió** y poné la cantidad.
3. Tocá **Guardar**.

En la pantalla anterior: **Agregar Movimiento de Stock**, elegí **ALTA** si entró o **BAJA** si salió (viene en **ALTA**), escribí el motivo, elegí el producto y **Guardar**.

⚠️ **Ojo:** no cargues como entrada lo que viene en una orden de compra. Se suma solo al [recibirla](/user-guide/flujo-de-compras) y quedaría doble.

### Paso 3: Deshacer un movimiento
1. Buscá el movimiento y tocá **Deshacer**.
2. Confirmá con **Deshacer**. La fila queda marcada **Deshecho**.

Lo demás se corrige así:

| Qué querés corregir | Qué hacer |
|---|---|
| Una venta | Anulá el producto en la mesa y contestá que **no** se preparó |
| Una compra con menos de lo que llegó | Volvé a **Recepción** y cargá lo que faltó |
| Una compra con más de lo que llegó, o un conteo | [Contá](/user-guide/stock-mercaderias) el producto |

### Paso 4: Pasar una parte a otro depósito
No hay traspaso en un solo paso. Cargá una **salida** en el depósito de origen y una **entrada** por lo mismo en el de destino. El producto tiene que estar sumado en los dos. Para mover todo, mirá [Depósitos](/user-guide/depositos).

---

## ⚠️ ¿Qué hacer si algo no sale bien? (Problemas Comunes)

| ¿Qué te pasa? | ¿Por qué puede ser? | ¿Cómo se soluciona? |
|---|---|---|
| No aparece **Deshacer**. | Las ventas, las compras y los conteos no se deshacen desde acá. | Usá la tabla del paso 3. |
| «Ya se contó después de este movimiento». | El conteo ya lo tapó. | [Contá](/user-guide/stock-mercaderias) de nuevo. |
| Cargaste **ALTA** o **BAJA** de un subproducto y se movieron los ingredientes. | En la pantalla anterior pasa cuando tiene receta. | Si se tiró, cargá un [desperdicio](/user-guide/desperdicios). Si la cantidad está mal, contalo. |
