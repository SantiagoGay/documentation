# Transacciones de Cobro

> **¿Dónde está en el sistema?:** Menú principal → **Finanzas** → **Ingresos y Cobros** → **Cobros**  
> **¿Quién lo usa?:** Cajeros, Encargados y Dueños  

---

## 🎯 ¿Qué es y para qué sirve esta pantalla?

Todos los cobros de clientes, con cualquier medio. En el menú se llama **Cobros**. Sirve para:

1. **Buscar un cobro** por fecha, mesa, cliente, medio o monto.
2. **Corregir con qué pagó** un cliente, sin anular nada. Es lo primero a revisar cuando la caja no da.

---

## 🔑 Requisitos para empezar a usarlo

- Tener el permiso **Configuración de Cobros** (solapa **Sistema**) en [Permisos por Rol](/user-guide/permisos-por-rol).
- Para corregir el medio, la caja de ese cobro tiene que estar abierta.

---

## 🎨 Botones y Filtros: ¿Qué es cada cosa?

| Botón / Filtro | ¿Dónde está? | ¿Qué hace al tocarlo? |
|---|---|---|
| 📅 **Hoy / Ayer / Últimos 7 días / Este mes** | Arriba | Cambia el período. Arranca en los últimos 7 días. |
| 🔍 **Filtrar** | Junto a los filtros | Aplica lo que escribiste. **Limpiar** los borra. |
| 👁️ **Ver detalles** (ojo) | En cada fila | Muestra el cobro completo. |
| ✏️ **Corregir el medio de cobro** (lápiz) | En cada fila | Cambia efectivo por tarjeta, o al revés. |
| 📊 **Exportar XLSX** | Arriba | Baja la lista a Excel. |

---

## 📑 Guía Paso a Paso: ¿Cómo se usa?

### Paso 1: Buscar un cobro
1. Elegí el período o poné las fechas.
2. En **Mesa o cliente**, escribí lo que sepas.
3. Tocá **Filtrar**.

### Paso 2: Corregir el medio de un cobro
1. En la fila, tocá el lápiz.
2. En **¿Con qué pagó realmente?**, elegí el medio correcto.
3. Tocá **Corregir el medio**.

✅ **Quedó bien si:** la columna **Medio** muestra el nuevo.

Si lo pasás a efectivo, entra en la caja abierta de quien lo corrige.

### Paso 3: Anular un cobro (encargado o dueño)
1. En la fila, tocá el número de la mesa.
2. En la lista de cobros, tocá **Corregir** y escribí el **Motivo (obligatorio)**.
3. Tocá el botón rojo **Anular** con el monto.

⚠️ **Ojo:** anular el cobro no anula la factura. Para eso, hacé la nota de crédito en [Tickets Fiscales](/user-guide/tickets-fiscales).

---

## ⚠️ ¿Qué hacer si algo no sale bien? (Problemas Comunes)

| ¿Qué te pasa? | ¿Por qué puede ser? | ¿Cómo se soluciona? |
|---|---|---|
| No aparece un cobro viejo. | La lista arranca en los últimos 7 días. | Cambiá las fechas. |
| No está el lápiz. | El cobro fue con QR, link o terminal, está anulado, o esa caja ya cerró. | Si cerró la caja, que el encargado [reabra el arqueo](/user-guide/arqueos-de-caja). |
| La columna **Arqueo** está vacía. | No entró en ninguna caja. Con QR, link o terminal es normal. | Si fue en efectivo, asignalo en **Finanzas** → **Caja** → **Cobros sin arqueo**. |
| Anulaste un cobro y la plata se restó de la caja de hoy. | La caja original ya había cerrado. | Es correcto. |
