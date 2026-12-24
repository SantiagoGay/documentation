# Recetas

> **Dónde está:** Productos → Gestión Avanzada → **Recetas**
> **Para qué sirve:** cargar qué lleva cada producto, para que el sistema descuente los ingredientes del stock al comandar y calcule el costo.
> **Quién lo usa:** cocina, administradores.

---

## 🧭 Antes de entrar acá

- **Cada ingrediente tiene que ser un producto con su unidad cargada** en **Contás el stock por** ([Maestro](/user-guide/maestro-de-productos)). De ella depende qué unidades podés usar en la receta.
- **Lo que se compra hecho no lleva receta.** Una gaseosa con mercadería no aparece para elegir.
- Para crear o cambiar recetas: tener el permiso **Stock** (solapa **Operaciones**), acción `editar_receta`, en [Permisos por Rol](/user-guide/permisos-por-rol).

---

## 📋 El índice

![Manual de Cocina](images/productos/46-recetas/01-indice.webp)

La pantalla se llama **Manual de cocina** y muestra una tarjeta por receta, con ingredientes y costo. Arriba tenés **Crear receta**, **Imprimir manual** (todas, para la cocina), **Buscar receta** y el **Índice A–Z**. Las pestañas separan:

- 🍴 **En venta**: lo que está en un menú.
- 🧪 **Subproductos**: lo que elaborás para usar en otras recetas.

---

## 📝 Cómo se carga una receta (en Stock)

También se entra con la acción **Crear Receta** del [Maestro](/user-guide/maestro-de-productos) o de [Sub-Productos](/user-guide/subproductos-elaborados). Es el mismo formulario.

### Paso 1: Cargar la receta

1. Tocá **Crear receta**.
2. En **¿Para qué producto es la receta?**, elegí el producto.
3. Poné cuánto sale con esa receta, en la unidad que te pide. Para un plato, 1. Para una masa que rinde 10 kilos, 10.
4. Tocá **+ Agregar Ingrediente** y elegí el producto, la cantidad y la unidad. Puede ser una mercadería u otro subproducto.
5. Repetí con cada ingrediente. La **Observación** y el **Detalle de elaboración** son opcionales.
6. Tocá **Guardar**.

✅ **Quedó bien si:** aparece «Se guardo la receta».

⚠️ **Ojo:** si la masa rinde 10 kilos y dejás 1, cada venta descuenta diez veces de más.

### Paso 2: Elegir la unidad de cada ingrediente

Podés usar una unidad distinta a la del stock **solo si las dos están en la misma fila**. El sistema hace la cuenta y te la muestra abajo: *250 Gramo = 0,25 Kilo de stock*.

| Tipo | Se convierten entre sí |
|---|---|
| **Peso** | Gramo, Kilo, Tonelada |
| **Volumen** | Mililitro, Litro |
| **Longitud** | Centímetro, Metro |
| **Unidad** | Unidad, Media Docena, Docena, Ciento, Millar |
| **Envase** (Botella, Caja, Lata, Pack, Bolsa, Porción…) | Ninguna: cada envase va solo consigo mismo |

Si contás el vino por **Botella**, no podés poner mililitros en la receta. Para usarlo por medida, en su [mercadería](/user-guide/mercaderias) poné **Contás por** Litro y en **Equivalencia** los litros que trae: una caja de 6 botellas de 0,75 trae 4,5.

### Paso 3: Hacer que descuente stock

Sumá al [stock](/user-guide/stock-mercaderias) **los ingredientes, no el plato**. Si el plato está sumado, al vender baja solo el plato.

### Corregir o eliminar una receta

En su tarjeta, tocá **Editar**, hacé el cambio y tocá **Guardar**. Vale para lo que se comande desde ahora. Si la eliminás, las próximas ventas dejan de descontar esos ingredientes.

---

## 🔗 Cómo se conecta con el resto

**Recibe de:**
- [Maestro de Productos](/user-guide/maestro-de-productos) y [Sub-Productos](/user-guide/subproductos-elaborados) → los productos y su unidad

**Alimenta a:**
- [Producción de Subproductos](/user-guide/produccion-subproductos) → los ingredientes que baja cada tanda
- El stock de los ingredientes y el costo del producto

---

## ⚠️ Cuidado con esto

> ⚠️ **Si cambiás la unidad de stock de un ingrediente, revisá sus recetas.** Lo ya cargado no se convierte. Al editar vas a ver «La UM de stock de este producto cambió: revisá la cantidad.».

### Si algo no funciona

| Lo que ves | Por qué pasa | Cómo se arregla |
|---|---|---|
| No encuentro el producto para crearle la receta. | Ya tiene receta, o se compra. | Si ya tiene, buscala y tocá **Editar**. |
| No aparece la unidad que quiero. | El ingrediente se cuenta por envase o en otro tipo de unidad. | Usá una de la misma fila, o cambiá cómo lo contás (Paso 2). |
| Dice «Sin UM de stock». | El ingrediente no tiene unidad. | En el Maestro, editalo y completá **Contás el stock por**. |
| Vendí y no bajaron los ingredientes. | No están en el stock, o está sumado el plato. | Dejá en el stock los ingredientes, no el plato. |

---

## ❓ Preguntas frecuentes

**¿Un producto de venta puede tener receta directamente, sin pasar por un subproducto?**
Sí. El subproducto conviene cuando la misma preparación va en varios platos.

**¿Para qué sirve "Generar receta con IA"?**
Con **Crear con IA**, el sistema propone ingredientes y cantidades. Aparece solo si la organización tiene IA. Revisá todo antes de guardar: si ya había ingredientes, los reemplaza.
