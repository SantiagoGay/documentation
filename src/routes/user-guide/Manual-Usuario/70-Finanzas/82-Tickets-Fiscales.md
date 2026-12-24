# Tickets Fiscales

> **¿Dónde está en el sistema?:** Menú principal → **Finanzas** → **Facturación AFIP** → **Tickets Fiscales**  
> **¿Quién lo usa?:** Encargados, Dueños y Contadores  

---

## 🎯 ¿Qué es y para qué sirve esta pantalla?

Todas las facturas y notas de crédito que emitiste. Acá las reimprimís, las anulás y las bajás para el contador.

---

## 🔑 Requisitos para empezar a usarlo

- Tener el permiso **AFIP** (solapa **Finanzas**) en [Permisos por Rol](/user-guide/permisos-por-rol).
- Tener configurado [ARCA](/user-guide/arca-y-facturacion) y un [punto de venta](/user-guide/puntos-de-venta-pdv).

---

## 🎨 Botones y Filtros: ¿Qué es cada cosa?

| Botón / Filtro | ¿Dónde está? | ¿Qué hace al tocarlo? |
|---|---|---|
| 🔍 **Filtrar** | Arriba | Busca por fechas, **Nº Mesa** o **Num Comprobante**. |
| 👁️ **Ojo** | En cada fila | Abre la factura: **Reimprimir Ticket Fiscal**, **Enviar x Mail** y **Descargar**. |
| ↩️ **NC** | En cada fila | Emite la nota de crédito que anula la factura. |
| ❌ **Cruz** | En cada fila | Saca la factura solo de este listado. **En ARCA sigue vigente.** |
| 📚 **Libro IVA Ventas** | Arriba | Baja el período para el contador. |

---

## 📑 Guía Paso a Paso: ¿Cómo se usa?

### Paso 1: Reimprimir o mandar una factura
1. Elegí las fechas y tocá **Filtrar**.
2. Tocá el ojo de la factura.
3. Tocá **Reimprimir Ticket Fiscal**, **Enviar x Mail** o **Descargar**.

### Paso 2: Anular una factura
1. Buscá la factura y tocá **NC** en su fila.
2. Aceptá la confirmación.

✅ **Quedó bien si:** dice «Nota de Crédito emitida correctamente».

⚠️ **Ojo:** es siempre por el total y no se deshace. Tampoco devuelve la plata ni anula la mesa: eso se hace aparte. Para anular usá siempre **NC**, nunca la cruz.

Si el error era el cliente, después de la **NC** corregilo en la mesa y facturala de nuevo.

### Paso 3: Bajar el mes para el contador
1. Poné el primer y el último día del mes y tocá **Filtrar**.
2. Tocá **Libro IVA Ventas** y elegí el formato, o **Descargar en Excel**.
3. Para los PDF, tocá **Descargar Facturas en PDF**. Baja hasta 31 días.

Si son muchas, usá **Recibir un mes completo por mail**. Puede tardar hasta 24 horas.

---

## ⚠️ ¿Qué hacer si algo no sale bien? (Problemas Comunes)

| ¿Qué te pasa? | ¿Por qué puede ser? | ¿Cómo se soluciona? |
|---|---|---|
| Falta la factura de una mesa. | ARCA la rechazó y la mesa quedó cerrada. | Corregí el dato y facturala desde el [Histórico de Mesas](/user-guide/historico-de-mesas). |
| Cobraste con un medio que factura solo y no hay factura. | La factura automática falló sin avisar. | Al cierre, compará este listado con los cobros y facturá las que falten. |
| «…ya autorizado por AFIP pero no se pudo guardar localmente…». | La factura existe en ARCA. | No factures otra vez. Escribile a soporte. |
| Las ventas no igualan a lo facturado. | No toda venta se factura. | Es normal. |
