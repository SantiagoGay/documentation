# Carga Manual de Gastos

> **¿Dónde está en el sistema?:** Menú principal → **Compras y pagos** → **Gastos y pagos** → **Cargar gasto**  
> **¿Quién lo usa?:** Encargados, Administración de compras y Dueños  

---

## 🎯 ¿Qué es y para qué sirve esta pantalla?

Cargás una factura, un ticket o un gasto sin papel, y en el mismo paso decís si ya lo pagaste. Con tres datos alcanza: a quién, qué día y cuánto.

| Qué es | Cómo cargarlo |
|---|---|
| Luz, alquiler, internet | **Subir foto o PDF** |
| Flete, sueldo, un gasto sin factura | **Sin comprobante** |
| Mercadería que contás en el stock | Primero [recibí la orden de compra](/user-guide/flujo-de-compras) y cargá el gasto desde ahí |

Un gasto sin orden de compra no suma stock.

---

## 🔑 Requisitos para empezar a usarlo

- Tener el permiso **Gastos** (solapa **Finanzas**) en [Permisos por Rol](/user-guide/permisos-por-rol).
- Si lo pagaste en efectivo, tener [tu caja abierta](/user-guide/arqueos-de-caja) con tu usuario.

---

## 🎨 Botones y Campos: ¿Qué es cada cosa?

| Campo / Botón | ¿Dónde está? | ¿Qué hace al completar / tocar? |
|---|---|---|
| 📷 **Subir foto o PDF** | Al entrar | [Completa los datos](/user-guide/digitalizar-factura-gasto) desde la factura. |
| ✍️ **Cargar a mano** | Al entrar | Para escribir los datos de la factura. |
| 🚫 **Sin comprobante** | Al entrar | Para gastos que no tienen papel. |
| 🏢 **Proveedor** | Formulario | Escribí el nombre y elegilo. Si no está, se crea solo. |
| 💵 **Total** | Formulario | Importe final del comprobante. |
| 📅 **Vence** | Formulario | Hasta cuándo se puede pagar. Vacío, vence el mismo día. |
| ❓ **¿Ya lo pagaste?** | Formulario | **Sí, ya lo pagué** o **No, queda a pagar**. |

---

## 📑 Guía Paso a Paso: ¿Cómo se usa?

### Paso 1: Cargar un gasto que ya pagaste
1. Si fue en efectivo, abrí tu caja antes.
2. Tocá **Subir foto o PDF**, **Cargar a mano** o **Sin comprobante**.
3. Completá **Proveedor** y **Total**. La **Fecha** ya viene con la de hoy.
4. En **¿Ya lo pagaste?**, tocá **Sí, ya lo pagué**.
5. En **¿Cómo lo pagaste?**, elegí el medio real.
6. Tocá **Guardar y registrar el pago**.

✅ **Quedó bien si:** aparece «Gasto guardado y pagado (Efectivo).» y tu caja ya descontó esa plata.

⚠️ **Ojo:** el efectivo sale de la caja abierta **de quien carga el gasto**. Si no tenés ninguna, se guarda igual, no avisa y al cerrar falta plata. No cargues además un **Retiro**: se resta dos veces.

### Paso 2: Cargar un gasto para pagar después
1. Completá proveedor, total y **Vence**.
2. Dejá marcado **No, queda a pagar**.
3. Tocá **Guardar gasto**. Queda en [Pagar](/user-guide/pagos-egresos).

### Paso 3: Cargar un pago en parte
1. Tocá **Sí, ya lo pagué** y tildá **Pagar otro importe**.
2. En **Importe**, poné lo que pagaste.
3. Tocá **Guardar y registrar el pago**. El resto queda a pagar.

---

## ⚠️ ¿Qué hacer si algo no sale bien? (Problemas Comunes)

| ¿Qué te pasa? | ¿Por qué puede ser? | ¿Cómo se soluciona? |
|---|---|---|
| Falta plata en la caja. | El pago fue a otra caja o a ninguna. | **Pagos hechos** → menú de la fila → **Cambiar de caja**, antes de cerrar. |
| Falta plata y el gasto figura a pagar. | Quedó marcado **No, queda a pagar**. | Pagalo desde [Pagar](/user-guide/pagos-egresos). |
| Sobra plata en la caja. | Pusiste **Efectivo** y fue otro medio. | **Pagos hechos** → menú de la fila → **Editar**. |
| Está mal el proveedor, la fecha o el total. | Error de carga. | [Gastos](/user-guide/historial-de-gastos) → menú de la fila → **Editar**. |
| Está cargado dos veces. | Lo cargaron dos personas. | [Gastos](/user-guide/historial-de-gastos) → menú → **Borrar**. Se borra también su pago, salvo que cubra otros gastos. |
| El stock no subió. | Un gasto suelto no suma stock. | [Recibí la orden de compra](/user-guide/flujo-de-compras). |
| No pregunta si lo pagaste. | No tenés permiso para pagar. | Guardalo y avisá a quien paga. |
