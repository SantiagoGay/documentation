# Historial de Gastos

> **¿Dónde está en el sistema?:** Menú principal → **Compras y pagos** → **Gastos y pagos** → **Gastos**  
> **¿Quién lo usa?:** Encargados, Administración y Dueños  

---

## 🎯 ¿Qué es y para qué sirve esta pantalla?

La lista de todo lo que se cargó: qué se debe, qué se pagó y qué falta completar. En el menú se llama **Gastos**. Desde acá se corrige o se borra un gasto.

---

## 🔑 Requisitos para empezar a usarlo

- Tener el permiso **Gastos** (solapa **Finanzas**) en [Permisos por Rol](/user-guide/permisos-por-rol).

---

## 🎨 Botones y Filtros: ¿Qué es cada cosa?

| Botón / Filtro | ¿Dónde está? | ¿Qué hace al tocarlo? |
|---|---|---|
| 🏷️ **A pagar / Vencidos / Por revisar / Del mes / Todos** | Arriba de la lista | Filtra los gastos por estado. |
| 🔍 **Buscar** | Barra superior | Busca por proveedor o número de comprobante, y entre **Desde** y **Hasta**. |
| ⌄ **Flechita** | Al lado del botón de cada fila | Abre **Editar** y **Borrar**. |
| 📊 **Exportar** | Arriba | Baja la lista a Excel. |

---

## 📑 Guía Paso a Paso: ¿Cómo se usa?

### Paso 1: Encontrar un gasto
1. Elegí un filtro o escribí el proveedor.
2. Para mirar más atrás, poné **Desde** y **Hasta**.
3. Tocá **Buscar**.

**Todos** muestra solo los últimos 3 meses. Un gasto más viejo no está perdido: poné las fechas.

### Paso 2: Corregir un gasto
1. Tocá la flechita de la fila y después **Editar**.
2. Corregí los datos y guardá.

Si viene de una orden de compra, el proveedor no se cambia acá. Si está mal con qué se pagó, corregí el [pago](/user-guide/pagos-egresos).

### Paso 3: Borrar un gasto repetido
1. Tocá la flechita de la fila y después **Borrar**.
2. Confirmá.

⚠️ **Ojo:** no se deshace. Se borra también su pago, salvo que ese pago cubra otros gastos.

### Paso 4: Bajar el Libro IVA Compras
Se baja desde [Cierres Contables](/user-guide/cierres-contables), después de armar el cierre del mes.

---

## ⚠️ ¿Qué hacer si algo no sale bien? (Problemas Comunes)

| ¿Qué te pasa? | ¿Por qué puede ser? | ¿Cómo se soluciona? |
|---|---|---|
| Falta un gasto en la lista. | Se ven los últimos 3 meses. | Buscalo por proveedor o por fecha. |
| No aparecen **Editar** ni **Borrar**. | Falta el permiso, o el gasto está en un cierre. | Pedíselo al dueño. |
| Dice **Pagado en parte**. | El pago no cubrió todo. | Pagá el resto desde [Pagar](/user-guide/pagos-egresos). |
| Dice **Pago en preparación**. | El pago espera autorización. | Miralo en **Pagos a autorizar**. |
