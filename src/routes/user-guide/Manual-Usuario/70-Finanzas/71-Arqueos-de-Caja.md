# Arqueos de Caja

> **¿Dónde está en el sistema?:** Menú principal → **Finanzas** → **Caja** → **Arqueos de Caja**  
> **¿Quién lo usa?:** Cajeros, Encargados y Dueños  

---

## 🎯 ¿Qué es y para qué sirve esta pantalla?

Abrís la caja al empezar el turno y la cerrás contando los billetes. El sistema te dice si falta o sobra. Solo cuenta **efectivo**:

**Esperado = importe inicial + cobros en efectivo + ingresos − pagos en efectivo − retiros**

| Movimiento del turno | Importe |
|---|---|
| Abriste con cambio | 20.000 |
| Cobros en efectivo | + 85.000 |
| Trajeron cambio (Ingreso) | + 10.000 |
| Le pagaste al verdulero en efectivo | − 12.000 |
| Llevaste plata a la caja fuerte (Retiro) | − 50.000 |
| **Tenés que contar** | **53.000** |

Si contás 51.500, **faltan** 1.500. Si contás 54.000, **sobran** 1.000. Tarjeta, transferencia, QR y propinas no entran en esta cuenta.

---

## 🔑 Requisitos para empezar a usarlo

- Tener el permiso **Arqueo de Caja** (solapa **Finanzas**) en [Permisos por Rol](/user-guide/permisos-por-rol).
- Estar habilitado en una caja del [Listado de Cajas](/user-guide/listado-de-cajas).
- Los ingresos, los retiros, aceptar plata de otra caja y reabrir los hacen, por defecto, el encargado y el dueño.

---

## 🎨 Botones y Pantallas: ¿Qué es cada cosa?

| Botón / Campo | ¿Dónde está? | ¿Qué hace al tocarlo? |
|---|---|---|
| 🔓 **Iniciar nuevo arqueo** | Tarjeta de cada caja cerrada | Abre la caja con el efectivo inicial. |
| 👁️ **Ver** (ojo) | Arqueo abierto | Muestra los movimientos y los botones **Ingreso** y **Retiro**. |
| 🔒 **Cerrar** (candado) | Arqueo abierto | Abre el conteo de billetes para cerrar el turno. |
| 📥 **Ingreso** | Dentro del arqueo | Anota plata que ponés en la caja (ejemplo: *cambio*). |
| 💸 **Retiro** | Dentro del arqueo | Anota plata que sacás (ejemplo: *a la caja fuerte*). |
| ✅ **Aceptar** | **ingresos pendientes de aceptar** | Suma la plata que te mandaron desde otra caja. |

---

## 📑 Guía Paso a Paso: ¿Cómo se usa?

### Paso 1: Abrir la caja al iniciar el turno
1. Contá el cambio que hay en el cajón.
2. Tocá la tarjeta de tu caja, **Iniciar nuevo arqueo**.
3. En **Importe Inicial**, escribí lo que contaste.
4. Tocá **Abrir Arqueo**.

✅ **Quedó bien si:** la caja aparece en **Arqueos Abiertos - Pendientes de Cierre**.

⚠️ **Ojo:** abrila antes del primer cobro y del primer gasto. Un gasto en efectivo cargado sin caja abierta se guarda igual, no avisa, y después falta plata.

### Paso 2: Anotar la plata que entra o sale durante el turno
1. En el arqueo abierto, tocá el ojo.
2. Tocá **Ingreso** o **Retiro** y escribí el **Monto**.
3. Si la plata va a otra caja, elegila en **A Caja (opcional)**.
4. Tocá **Registrar Ingreso** o **Registrar Retiro**.

⚠️ **Ojo:** lo que le pagás a un proveedor en efectivo va como [gasto](/user-guide/gasto-manual), no como retiro. Si cargás los dos, se resta dos veces.

### Paso 3: Preparar el cierre
1. Cargá los gastos, retiros e ingresos que falten.
2. Aprobá los cobros pendientes.
3. Si te mandaron plata de otra caja, tocá **Aceptar**. No cargues además un **Ingreso**.

### Paso 4: Cerrar la caja al finalizar el turno
1. En el arqueo abierto, tocá el candado.
2. Resolvé los avisos: **Aprobar** los cobros pendientes o **Traer a esta caja** los que quedaron sueltos.
3. En **Contar Billetes**, poné **cuántos** billetes hay de cada uno, no el importe.
4. Tocá **Usar este total como Importe Final**. También podés escribirlo directo.
5. Tocá **Cerrar Arqueo**.

✅ **Quedó bien si:** dice «Se ha cerrado el arqueo exitosamente.»

### Paso 5: Corregir una caja que ya cerraste
1. En **Historial de Arqueos Cerrados**, tocá los tres puntos y **Ver**.
2. En **Acciones**, tocá **Reabrir** y confirmá.
3. Corregí lo que estaba mal y volvé a cerrarla con lo que contaste.

⚠️ **Ojo:** si esa caja ya tiene otro arqueo abierto, cerralo antes: quedarían dos.

### Paso 6: Revisar los cierres (encargado o dueño)
- **Finanzas** → **Caja** → **Auditoría de Cierres**: cuánto faltó y sobró en cada cierre, por caja y por cajero.
- **Finanzas** → **Caja** → **Cobros sin arqueo**: cobros que no entraron en ninguna caja. Tildalos, elegí la caja en **Asignar los tildados a** y confirmá.

---

## ⚠️ ¿Qué hacer si algo no sale bien? (Problemas Comunes)

| ¿Qué te pasa? | ¿Por qué puede ser? | ¿Cómo se soluciona? |
|---|---|---|
| Falta plata: pagaste algo en efectivo y no lo cargaste. | El sistema no sabe que esa plata salió. | [Cargá el gasto](/user-guide/gasto-manual) como pagado en **Efectivo**. |
| Falta plata y el gasto está cargado. | Quedó en la caja de quien lo cargó, o en ninguna. | **Compras y pagos** → **Pagos hechos** → **Cambiar de caja**. |
| Falta plata: un cobro con tarjeta quedó como efectivo. | Se eligió mal el medio al cobrar. | [Corregí el medio](/user-guide/transacciones-de-cobro) antes de cerrar. |
| Falta el mismo importe que te mandaron de otra caja. | Aceptaste la plata y además cargaste un **Ingreso**. | Borrá el ingreso cargado a mano en [Traspasos](/user-guide/traspasos-de-caja). |
| Sobra plata. | Un cobro en efectivo quedó con otro medio, hay cobros pendientes o pusiste cambio sin anotarlo. | Corregí el medio, aprobá los pendientes o cargá un **Ingreso**. |
| Sobra lo mismo que un pago. | Está cargado como gasto y también como retiro. | Borrá el retiro. |
| Dice **SALDO Faltante** con la caja abierta. | Todavía no contaste. | Nada: se ajusta al cerrar. |
| **Saldo de Caja** en negativo. | Sobra plata, aunque la leyenda diga «falta». | Buscá un ingreso sin cargar. |
| No ves tu caja para cerrarla. | Es una caja ciega. | Cerrala desde el salón o pedíselo al encargado. |
| «No hay cajas configuradas». | Están todas abiertas. | No crees otra: buscalas más abajo, en los arqueos abiertos. |
