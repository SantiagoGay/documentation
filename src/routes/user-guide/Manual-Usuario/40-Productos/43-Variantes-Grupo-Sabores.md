# Variantes

> **Dónde está:** Productos → **Variantes**
> **Para qué sirve:** define las opciones que se eligen al pedir un producto (sabores, tamaños, punto de la carne, agregados).
> **Quién lo usa:** encargados de carta, administradores.

---

## 🧭 Antes de entrar acá

La variante se crea acá una sola vez y **después hay que ponérsela a cada producto**, en cada menú donde lo vendas. Crearla no alcanza.

---

## 📋 El listado

![Listado de variantes](images/productos/43-variantes/01-listado.webp)

Arriba tenés un buscador, **Listado de Opciones** (se explica más abajo) y **+ Crear Variante**.

Cada tarjeta muestra:

| Elemento | Qué es |
|---|---|
| **Variante: &lt;nombre&gt;** | El nombre de la variante. |
| **Min: X \| Max: Y** | Cuántas opciones hay que elegir y cuántas se pueden. |
| **Opciones** | Las opciones cargadas, o el aviso *"No hay opciones configuradas para esta variante"*. |
| **Menús y productos que usan esta variante** | En qué productos está puesta. |
| **Editar / Borrar** | Editar abre el formulario. Borrar la elimina, con confirmación. |
| Fecha | Cuándo se creó. |

---

## 📝 El formulario (crear o editar)

![Formulario de variante](images/productos/43-variantes/02-formulario-editar.webp)

### Configuración Básica

| Campo | Qué es |
|---|---|
| **Nombre de la Variante** | El nombre del grupo: «Punto de la carne». |
| **Cantidad Mínima** | **1** si es obligatorio elegir, **0** si no. |
| **Cantidad Máxima** | Cuántas opciones se pueden elegir. |
| **Variante Privada** | No se muestra en pedimelo.online. |
| **Mostrar cada opción como producto independiente en KDS** | Cada opción sale como un ítem aparte en la pantalla de cocina. |

> 💡 **Cómo leer Min/Max:** 0 / 1 = opcional, una o ninguna. 1 / 1 = obligatorio elegir una. 0 / 3 = hasta tres, ninguna obligatoria.

### Opciones de la Variante

Por cada opción, con **+ Agregar Opción**:

| Campo | Qué es |
|---|---|
| **Nombre de la Opción** | Ej: "Grande", "Con cebolla". Si es un nombre nuevo, se crea también como producto. |
| **Precio** | **Se suma** al precio del producto. Vacío es sin cargo. |
| **Impresora** | Viene en **La del producto**: sale junto con él. Cambiala solo si esa opción se prepara en otro sector. |
| **Puesto** | En qué pantalla de cocina aparece. Viene en **Sin Puesto**. |

Cada opción tiene su botón **Eliminar**. Al pie, **Volver al Listado** sale sin guardar.

---

## 🔍 Listado de Opciones

![Listado de Opciones en Variantes](images/productos/43-variantes/03-listado-opciones.webp)

Todas las opciones de todas las variantes en una tabla, con filtros por nombre, variante, categoría, precio, impresora y puesto. Sirve para revisar precios de agregados sin abrir variante por variante.

---

## ▶️ Cómo se usa

### Crear una variante

1. Tocá **+ Crear Variante**.
2. Completá **Nombre**, **Cantidad Mínima** y **Cantidad Máxima**.
3. Tocá **+ Agregar Opción** y cargá cada una con su nombre. Si se cobra aparte, poné el **Precio**.
4. Tocá **Agregar Variante** (al editar, **Actualizar Variante**).

✅ **Quedó bien si:** ves «El Grupo de Sabor ha sido guardado» y las opciones aparecen en la tarjeta.

### Ponérsela a un producto

1. En [Menú](/user-guide/menu), tocá el lápiz del producto.
2. En **Variantes del Producto**, tildá la variante.
3. Tocá **Guardar Producto**. Repetilo en cada menú donde lo vendas.

✅ **Quedó bien si:** al agregar ese producto en una mesa, aparecen las opciones.

---

## 🔗 Cómo se conecta con el resto

**Alimenta a:**
- [Menú](/user-guide/menu) → el Paso 2 de [Agregar Producto al Menú](/user-guide/agregar-producto)
- [Sub-Productos](/user-guide/subproductos-elaborados) → las opciones aparecen también ahí. Con una [receta](/user-guide/recetas), cada opción descuenta sus ingredientes

---

## ⚠️ Cuidado con esto

> ⚠️ **Antes de borrar una variante, mirá qué productos la usan.** Está en su tarjeta.

---

## 🔧 Si algo no funciona

| Lo que ves | Por qué pasa | Cómo se arregla |
|---|---|---|
| No aparecen opciones al pedir el producto. | La variante no está puesta en ese producto y ese menú, o no tiene opciones. | Tildala en el producto y revisá sus opciones. |
| El mozo se olvida de preguntar. | La cantidad mínima es 0. | Editá la variante y poné 1. |
| Un agregado no llega a la cocina. | Tiene otra impresora, o el producto no tiene ninguna. | Dejá **La del producto** y revisá la impresora del producto. |

---

## ❓ Preguntas frecuentes

**¿Las opciones de una variante siempre suman precio?**
No. Dejá el **Precio** vacío para las que no se cobran, como "Sin cebolla".

**¿Puedo usar la misma variante en varios productos?**
Sí, en todos los que necesites.
