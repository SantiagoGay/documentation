# Histórico de Mesas

> **¿Dónde está en el sistema?:** Menú principal → **Finanzas** → **Facturación AFIP** → **Historico de Mesas**  
> **¿Quién lo usa?:** Encargados y Dueños  

---

## 🎯 ¿Qué es y para qué sirve esta pantalla?

Buscás cualquier mesa: abierta, cobrada, de otro día o anulada. Desde acá la reabrís, la restaurás o la facturás. También sirve para encontrar mesas olvidadas, que suman en ventas sin haber entrado plata.

---

## 🔑 Requisitos para empezar a usarlo

- Tener activada la facturación electrónica: sin eso, la entrada no aparece.
- Tener el permiso **AFIP** (solapa **Finanzas**) en [Permisos por Rol](/user-guide/permisos-por-rol).

---

## 🎨 Botones y Filtros: ¿Qué es cada cosa?

| Botón / Filtro | ¿Dónde está? | ¿Qué hace al tocarlo? |
|---|---|---|
| 🔍 **Buscar** | Arriba | Filtra por **Mesa**, **Importe**, **Mozo**, **Estado**, **Cliente** o fechas. |
| 👁️ **Ojo** | En cada fila | Muestra qué consumió y cómo pagó. |
| ⋮ **Tres puntos** | En cada fila | Trae **Reabrir** e **Imprimir Ticket**. |
| ☑️ **Incluir anuladas** | Filtros | Muestra también las anuladas, con el botón **Restaurar**. |
| 📊 **Excel** | Arriba | Baja la lista. |

---

## 📑 Guía Paso a Paso: ¿Cómo se usa?

### Paso 1: Encontrar mesas que quedaron sin terminar
1. En **Estado**, elegí **Abierta** y tocá **Buscar**.
2. Repetí con **Facturada**: en esta lista es una mesa cerrada sin Checkout, aunque no tenga factura.
3. Si la venta existió, cobrala en el [salón](/user-guide/salon-de-ventas) y hacé el **Checkout**. Si no, anulala.

### Paso 2: Reabrir una mesa terminada
1. En la fila, tocá los tres puntos y **Reabrir**.
2. Confirmá.

✅ **Quedó bien si:** la mesa vuelve al salón, con sus cobros. Al terminar, hacé otra vez **Cerrar** y **Checkout**.

### Paso 3: Restaurar una mesa anulada por error
1. Tildá **Incluir anuladas** y tocá **Buscar**.
2. En la fila, tocá el botón verde **Restaurar**.

Vuelven la venta, los pedidos y los cobros que se borraron con ella.

### Paso 4: Facturar una mesa pasada
1. En la fila, tocá el lápiz, elegí el cliente y tocá **Guardar**.
2. De vuelta en la lista, tocá los tres puntos y **Imprimir Ticket**.

⚠️ **Ojo:** **Imprimir Ticket** no reimprime la cuenta: cierra la mesa y emite la factura en ARCA.

---

## ⚠️ ¿Qué hacer si algo no sale bien? (Problemas Comunes)

| ¿Qué te pasa? | ¿Por qué puede ser? | ¿Cómo se soluciona? |
|---|---|---|
| ARCA rechaza la factura. | El CUIT o la condición de IVA del cliente están mal. | Corregí el [cliente](/user-guide/clientes) y repetí. |
| La mesa ya tiene factura y hay que cambiarla. | No se emite otra encima: usa la misma. | Primero hacé la nota de crédito en [Tickets Fiscales](/user-guide/tickets-fiscales). |
| La mesa reabierta figura en otro día. | La venta queda en el día en que se abrió. | Es correcto. |
