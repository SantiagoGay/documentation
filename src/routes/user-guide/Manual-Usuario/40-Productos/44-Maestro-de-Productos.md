# Maestro de Productos

> **Dónde está:** Productos → Gestión Avanzada → **Maestro de Productos**
> **Para qué sirve:** ver y administrar **todos** los productos: los que vendés, los que comprás y los que elaborás.
> **Quién lo usa:** encargados de carta, administradores.

---

## 🧭 Antes de entrar acá

Según lo que quieras crear, se empieza en otro lado:

| Querés crear... | Se crea en... |
|---|---|
| Un **producto de venta** | [Menú → Agregar Producto](/user-guide/agregar-producto) |
| Un **subproducto / elaborado** | Acá mismo, con **Crear Nuevo Producto** |
| Un **producto de compra** (mercadería) | [Mercaderías](/user-guide/mercaderias) |

---

## 📋 El listado

![Filtros del listado](images/productos/44-maestro/01-listado.webp)

### Los filtros

| # | Filtro | Opciones |
|---|---|---|
| 1 | **Tipo de producto** | Todos los tipos · Es Vendible y Comprable · No es Vendible ni Comprable · Es Vendible · Es Comprable |
| 2 | **Con/sin receta** | Con y sin receta · Si Tiene Receta · No Tiene Receta |

Además: buscador por **Nombre o código de barras**, y dos casillas, **Incluir productos eliminados** y **Solo duplicados**. Los filtros se aplican al tocar **Buscar**.

### Las columnas

| Columna | Qué es |
|---|---|
| **Tipo** | Cómo se usa el producto. Se explica más abajo. |
| **#** | El ID del producto. Sirve para pasárselo a soporte. |
| **Producto** | El nombre. Se edita haciendo clic. |
| **Código** | Código de barras, o "Sin código". También se edita con un clic. |
| **En Menú** | En cuántos menús está. `—` si no está en ninguno. |
| **Mercaderías** | Cuántas mercaderías tiene. `—` si no tiene. |
| **Acciones** | Menú de acciones rápidas, se explica abajo. |

### Los tipos, explicados

El tipo **no se elige**: sale de dónde usás el producto. Un producto puede mostrar varias etiquetas.

| Tipo | Qué significa |
|---|---|
| **VENTA** | Está en algún menú. |
| **COMPRA** | Tiene mercadería: se la comprás a un proveedor. |
| **VENTA + COMPRA** | Lo comprás hecho y lo revendés, como una gaseosa. |
| **SUBPRODUCTO** | No está en un menú ni se compra: lo elaborás vos, o todavía no lo usaste. |
| **VARIANTE** | Es la opción de una [variante](/user-guide/variantes-grupo-sabores). |
| **INGREDIENTE (n)** | Se usa en `n` recetas. |
| **RECETA** | Tiene su receta cargada. |

---

## ⚡ Acciones rápidas por fila

![Menú de acciones rápidas](images/productos/44-maestro/02-acciones-rapidas.webp)

El botón **Acciones** cambia según el producto: ofrece solo lo que corresponde.

| Acción | Cuándo aparece | Qué hace |
|---|---|---|
| 👁️ **Ver Detalle** | Siempre | Abre la ficha completa del producto. |
| ➕ **Agregar a Menú** | Si no está en ningún menú | Lo pone a la venta: pide categoría, precio, impresora y puesto. |
| ➕ **Agregar Mercadería** | Si no tiene, o si también se vende | Carga cómo se compra: en qué unidad viene y cuánto trae. |
| 📋 **Crear / Editar Receta** | Si no se compra | Abre la carga de ingredientes. |
| ✏️ **Editar** | Siempre | Edita los datos del producto. |
| 🗑️ **Eliminar** | Siempre | Lo saca de todos los menús y le borra las mercaderías. Pide confirmación. |
| ♻️ **Restaurar** | Solo en productos eliminados | Recupera el producto, sin sus menús ni sus mercaderías. |

---

## 📝 Crear Nuevo Producto

![Formulario Agregar Producto](images/productos/44-maestro/03-crear-producto.webp)

⚠️ **Crea un SUBPRODUCTO**, no algo para vender: no pide precio, categoría ni impresora.

| Campo | Qué es |
|---|---|
| **Nombre** | El nombre del producto. |
| **Imagen** | Foto del producto, de hasta 10 MB. |
| **Código de Barras** | Opcional. |
| **Contás el stock por** | Kilo, Litro, Unidad, etc. **Es la unidad del stock y de las recetas.** |
| **Se vende por peso** | Tildalo si el precio es por kilo, litro o metro. |
| **Porcentaje de desperdicio** | Del 1 al 100. Lo que se pierde al prepararlo: sube su costo. |
| **Descripción** | Texto libre. |
| **Tag** | Etiquetas de [Tags](/user-guide/tags-de-productos). Aparece si creaste alguna. |

---

## ▶️ Cómo se usa

### Elaborar algo internamente (relleno, salsa, masa)

1. Tocá **Crear Nuevo Producto**.
2. Escribí el **Nombre** y elegí la unidad en **Contás el stock por**. Para una masa, **Kilo**.
3. Tocá **Agregar**.
4. En su fila, tocá **Acciones → Crear Receta** y cargá los ingredientes. El paso a paso está en [Recetas](/user-guide/recetas).

✅ **Quedó bien si:** la fila dice **SUBPRODUCTO** y **RECETA**.

### Poner a la venta un producto que ya existe

1. En su fila, tocá **Acciones → Agregar a Menú**.
2. Completá la categoría, el precio, la impresora y el puesto.
3. Tocá **Guardar Producto**.

✅ **Quedó bien si:** el tipo pasa a decir **VENTA**.

### Editar el nombre o el código sin abrir el formulario

Hacé clic sobre el nombre o el código, corregilo y confirmá. Cambia en todos los menús a la vez.

### Recuperar un producto eliminado

1. Tildá **Incluir productos eliminados** y tocá **Buscar**.
2. En su fila, tocá **Restaurar**.
3. Agregalo de nuevo a cada menú y cargale la mercadería, si tenía.

---

## 🔗 Cómo se conecta con el resto

**Recibe de:**
- [Menú](/user-guide/menu) → productos de venta
- [Mercaderías](/user-guide/mercaderias) → productos de compra

**Alimenta a:**
- [Sub-Productos (Elaborados)](/user-guide/subproductos-elaborados) → vista filtrada, solo tipo SUBPRODUCTO
- [Recetas](/user-guide/recetas) → los productos y su unidad
- [Buscar Duplicados](/user-guide/analisis-duplicados) → analiza este mismo listado
- [Tags](/user-guide/tags-de-productos) → las etiquetas

---

## ⚠️ Cuidado con esto

> ⚠️ **La unidad de "Contás el stock por" se elige una vez.** Es la misma para el depósito, las recetas y todas las formas de comprarlo. Si la cambiás después, lo ya cargado no se convierte: contá el stock y revisá sus recetas.

> ⚠️ **Producto y mercadería no son lo mismo.** Si comprás un ingrediente en otra marca o presentación, agregale otra **mercadería** al mismo producto desde [Mercaderías](/user-guide/mercaderias): no crees otro producto. Así el stock queda junto.

---

## 🔧 Si algo no funciona

| Lo que ves | Por qué pasa | Cómo se arregla |
|---|---|---|
| Cargué un producto y no aparece para vender. | No está en ningún menú. | **Acciones → Agregar a Menú**. |
| No encuentro "Crear Receta" en un producto. | Tiene mercadería: se compra hecho. | Los productos que se compran no llevan receta. |
| Tengo productos que parecen repetidos. | Se cargó dos veces. | Usá [Buscar Duplicados](/user-guide/analisis-duplicados), o filtrá con **Solo duplicados**. |

---

## ❓ Preguntas frecuentes

**¿Por qué el botón dice "Crear Nuevo Producto" si en realidad crea un subproducto?**
Porque todavía no está en un menú ni tiene mercadería. Apenas le agregás una de las dos, cambia de tipo.

**¿Puedo eliminar un producto que ya vendí alguna vez?**
Sí, y las ventas viejas quedan. Pero si solo querés dejar de venderlo, sacalo del [Menú](/user-guide/menu): eliminarlo lo quita de todos los menús.
