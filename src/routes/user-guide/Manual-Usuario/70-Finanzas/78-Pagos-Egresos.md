# Pagos y Egresos

> **¿Dónde está en el sistema?:** Menú principal → **Compras y pagos** → **Gastos y pagos** → **Pagar** y **Pagos hechos**  
> **¿Quién lo usa?:** Encargados, Administración de compras y Dueños  

---

## 🎯 ¿Qué es y para qué sirve esta pantalla?

Son dos pantallas. En **Pagar** está todo lo que se debe, ordenado por vencimiento. En **Pagos hechos**, lo que ya pagaste, para consultarlo o corregirlo.

El gasto tiene que estar cargado antes en [Cargar gasto](/user-guide/gasto-manual).

---

## 🔑 Requisitos para empezar a usarlo

- Tener el permiso **Pagos** (solapa **Finanzas**) en [Permisos por Rol](/user-guide/permisos-por-rol).
- Si pagás en efectivo, tener [tu caja abierta](/user-guide/arqueos-de-caja).

---

## 🎨 Botones y Campos: ¿Qué es cada cosa?

| Campo / Botón | ¿Dónde está? | ¿Qué hace al completar / tocar? |
|---|---|---|
| 💳 **Pagar** | Barra de abajo, al tildar gastos | Abre el pago de lo que elegiste. |
| 🏢 **Por proveedor** | Arriba de la lista | Agrupa la deuda. Ahí está **Pagar todo lo de este proveedor**. |
| 🔀 **Cambiar de caja** | **Pagos hechos**, menú de la fila | Pasa el pago a la caja de donde salió la plata. |
| ✏️ **Editar** | **Pagos hechos**, menú de la fila | Corrige medio, fecha o número de operación. |
| 🗑️ **Eliminar** | **Pagos hechos**, menú de la fila | Borra el pago. El gasto vuelve a quedar a pagar. |

---

## 📑 Guía Paso a Paso: ¿Cómo se usa?

### Paso 1: Pagar una o varias facturas
1. En **Pagar**, tildá los gastos. Tienen que ser del mismo proveedor.
2. Tocá **Pagar**, en la barra de abajo.
3. Elegí el medio en **¿Cómo se paga?**
4. Revisá la **Fecha de pago** y el **Importe a pagar**. Si pagás una parte, tildá **Pagar otro importe**.
5. Tocá **Registrar pago**.

✅ **Quedó bien si:** aparece «Pago registrado.» y el gasto sale de la lista.

⚠️ **Ojo:** el efectivo sale de **tu** caja abierta, aunque pongas una fecha vieja. Sin caja abierta, no baja ninguna.

### Paso 2: Pasar un pago a la caja correcta
Si pagaste en efectivo sin tu caja abierta, o lo cargó otra persona:

1. En **Pagos hechos**, tocá la flechita al lado de **Ver** y después **Cambiar de caja**.
2. Elegí la caja de donde salió la plata.
3. Tocá **Asignar Arqueo**.

Solo aparecen cajas abiertas: hacelo antes de cerrar.

### Paso 3: Corregir un pago mal cargado
- **Medio, fecha o número:** menú de la fila → **Editar** → **Guardar cambios**.
- **Importe:** no se edita. Tocá **Eliminar** y volvé a pagarlo desde **Pagar**.

### Paso 4: Autorizar un pago antes de hacerlo
Solo si tu organización usa **Pagos a autorizar**. Una persona toca **Preparar pago**, otra lo aprueba en **Pagos a autorizar** con **Autorizar**, y después se toca **Hacer el pago**. La caja baja recién en ese último paso.

### Paso 5: Pagar un anticipo
1. Abrí la [orden de compra](/user-guide/todas-las-ordenes-compra) y tocá **Más** → **Pagar un anticipo**.
2. Poné el **Importe**, elegí **Cómo se paga** y tocá **Pagar el anticipo**.

Cuando llega la factura de esa orden, se descuenta solo.

---

## ⚠️ ¿Qué hacer si algo no sale bien? (Problemas Comunes)

| ¿Qué te pasa? | ¿Por qué puede ser? | ¿Cómo se soluciona? |
|---|---|---|
| «Un pago tiene un solo destinatario…». | Elegiste gastos de dos proveedores. | Pagalos por separado. |
| «Todavía no se puede pagar…». | La orden no se recibió, o la factura no coincide. | Resolvé lo que dice el aviso. |
| Un gasto no se puede tildar. | Ya tiene un pago en preparación. | Miralo en **Pagos a autorizar**. |
| «Lo preparaste vos: lo autoriza otra persona». | Tu organización no deja autorizar lo propio. | Pedíselo a otra persona. |
| No aparecen **Editar** ni **Eliminar**. | Se abrió otra caja después, o falta el permiso. | Pedíselo al dueño. |
| «No se puede operar en un arqueo cerrado». | Esa caja ya cerró. | Que el encargado [reabra el arqueo](/user-guide/arqueos-de-caja). |
