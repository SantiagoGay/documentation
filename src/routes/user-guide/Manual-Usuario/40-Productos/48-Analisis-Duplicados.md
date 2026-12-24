# Buscar Duplicados

> **Dónde está:** Productos → Gestión Avanzada → **Buscar Duplicados**
> **Para qué sirve:** encuentra productos cargados dos veces y los junta en uno, para que las ventas y el stock no queden repartidos.
> **Quién lo usa:** administradores.

---

## 🧭 Antes de entrar acá

⚠️ **Ojo:** **Unificar ahora** junta los productos en el momento: **no pide confirmación y no se puede deshacer**. «Harina 000» y «Harina 0000» se parecen, pero no son lo mismo.

Para unificar tenés que tener el permiso **Productos** (solapa **Operaciones**), acción `gestionar`, en [Permisos por Rol](/user-guide/permisos-por-rol).

---

## 📋 El listado de grupos

![Grupos de duplicados detectados](images/productos/48-duplicados/01-listado.webp)

Al entrar, el sistema arma solo los grupos de productos parecidos. Por cada grupo:

| Elemento | Qué es |
|---|---|
| **Razón de duplicación** | Por qué los agrupó: nombres parecidos o el mismo código de barras. |
| **Tabla de productos** | ID, nombre y acciones de cada producto. **El primero es el que queda.** |
| 👁️ **Ver** | Abre la ficha: precio, categoría, receta y ventas. |
| 🔍 **Duplicados** | Abre el detalle de ese producto, para que quede él (ver abajo). |
| **Analizar duplicados** | Abre el detalle del primer producto del grupo. |
| **Unificar ahora** | Junta todo el grupo **al instante, sin preguntar**. |

Al pie: **Ejecutar nuevo análisis** (vuelve a buscar en todo el sistema) y **Volver al listado**.

---

## 🔍 El detalle por producto

![Detalle de duplicados de un producto](images/productos/48-duplicados/02-detalle-producto.webp)

Se abre con **Duplicados**. Muestra cada posible repetido con su **Similitud**: un porcentaje y cómo se calculó.

El producto que abriste **es el que sobrevive**, con sus categorías, impresoras y puestos. Este camino es más seguro: elegís uno por uno qué se junta y pide confirmación.

---

## ▶️ Cómo se usa

### Revisar y unificar un grupo completo

1. Leé el nombre de **todos** los productos del grupo.
2. Con **Ver**, revisá que sean lo mismo y cuál tiene la receta.
3. Si son todos el mismo y querés que quede el primero, tocá **Unificar ahora**.

✅ **Quedó bien si:** el grupo se reemplaza por «Se unificaron N productos en: …».

### Unificar contra un producto específico

1. En la fila del producto que **querés que quede**, tocá **Duplicados**.
2. Tocá **Unificar productos**.
3. Tildá los que se van a juntar con él.
4. Tocá **Unificar productos seleccionados** y confirmá.

### Revisar después de unificar

1. En [Menú](/user-guide/menu), buscá el producto. Si los dos estaban en el mismo menú, aparece dos veces: tocá el tacho del que tiene el precio equivocado.
2. Revisá que tenga su [receta](/user-guide/recetas).

---

## 🔗 Cómo se conecta con el resto

**Analiza:**
- Todo el [Maestro de Productos](/user-guide/maestro-de-productos), de cualquier tipo

---

## ⚠️ Cuidado con esto

> ⚠️ **Elegí que quede el que tiene la receta.** La receta, el nombre y el código de barras de los otros no pasan al que queda. Sin receta, sus ventas dejan de descontar ingredientes.

> ⚠️ **Un % de similitud alto no significa que sea el mismo producto.** Un plato y un ingrediente pueden compartir una palabra. Revisá cada grupo, no unifiques a ciegas.

---

## 🔧 Si algo no funciona

| Lo que ves | Por qué pasa | Cómo se arregla |
|---|---|---|
| El sistema agrupó dos productos que no son lo mismo. | Compara nombres y códigos, no el uso real. | No unifiques ese grupo. Si confunde, cambiale el nombre a uno. |
| No aparece un duplicado que sé que existe. | Los nombres son muy distintos. | Emparejá el nombre en el [Maestro](/user-guide/maestro-de-productos) y tocá **Ejecutar nuevo análisis**. |

---

## ❓ Preguntas frecuentes

**¿Qué pasa con las ventas históricas del producto que se fusiona?**
Pasan al que queda. También pasan los precios de cada menú, el stock, las mercaderías, las opciones de variante y su uso como ingrediente en otras recetas.

**¿Puedo deshacer una unificación?**
No.
