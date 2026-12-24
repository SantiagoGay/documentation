# Sub-Productos (Elaborados)

> **Dónde está:** Productos → Gestión Avanzada → **Sub-Productos (Elaborados)**
> **Para qué sirve:** ver lo que hacés vos y no vendés suelto (masas, salsas, rellenos). También aparecen acá las opciones de las variantes.
> **Quién lo usa:** encargados de cocina, administradores.

---

## 🧭 Antes de entrar acá

Es una **vista filtrada del [Maestro de Productos](/user-guide/maestro-de-productos)**: muestra lo que no está en ningún menú ni tiene mercadería de compra. Acá no se crean: el alta se hace en el Maestro.

---

## 📋 El listado

![Listado de Sub-Productos](images/productos/45-subproductos/01-listado.webp)

*"Productos no vendibles: opciones de variantes e ingredientes elaborados"*

### Las columnas

| Columna | Qué es |
|---|---|
| **Nombre Interno** | El nombre del subproducto. |
| **En Variantes** ① | Las [variantes](/user-guide/variantes-grupo-sabores) donde es una opción. `—` si no está en ninguna. |
| **Como Variante** ② | En cuántas opciones de variantes está. |
| **Ingredientes** | **En cuántas recetas se usa.** No es la cantidad de ingredientes que lleva. |
| **Acciones** | Ver · Editar · Crear o Editar Receta · Borrar (pide confirmación). |

---

## ▶️ Cómo se usa

### Crear un subproducto

1. Entrá al [Maestro de Productos](/user-guide/maestro-de-productos) y tocá **Crear Nuevo Producto**.
2. Escribí el **Nombre**.
3. En **Contás el stock por**, elegí la unidad. Para una masa, **Kilo**.
4. Tocá **Agregar**.

✅ **Quedó bien si:** aparece en esta lista.

### Cargarle la receta a un subproducto

1. En la fila, tocá **Crear Receta** (ícono de lista).
2. Poné cuánto sale de una tanda, en la unidad del subproducto. Si salen 10 kilos, poné 10.
3. Cargá los ingredientes: mercaderías u otros subproductos.
4. Tocá **Guardar**.

Qué unidad va con cuál está en [Recetas](/user-guide/recetas).

### Decidir si le llevás stock

| Qué hacés | Qué pasa al vender |
|---|---|
| Anotás cada tanda en [Producción](/user-guide/produccion-subproductos) | Sumalo al stock: la tanda baja los ingredientes y la venta baja el elaborado. |
| No anotás las tandas | No lo sumes: cada venta baja directo los ingredientes de su receta. |

⚠️ **Ojo:** si lo sumás al stock y nadie anota las tandas, queda en negativo y los ingredientes no bajan.

### Revisar de qué está hecho o dónde se usa un subproducto

Tocá **Ver** (ícono de ojo): en la ficha están su receta y las recetas donde es ingrediente.

---

## 🔗 Cómo se conecta con el resto

**Es una vista de:**
- [Maestro de Productos](/user-guide/maestro-de-productos) → filtrado por tipo SUBPRODUCTO

**Se conecta con:**
- [Recetas](/user-guide/recetas) → dónde se cargan sus ingredientes
- [Variantes](/user-guide/variantes-grupo-sabores) → si es, además, una opción de variante
- [Stock de Subproductos](/user-guide/stock-subproductos) → cuánto tenés hecho

---

## ⚠️ Cuidado con esto

> ⚠️ **Si lo publicás en un menú o le cargás una mercadería, sale de esta lista.** No se borró: buscalo en el [Maestro de Productos](/user-guide/maestro-de-productos).

---

## 🔧 Si algo no funciona

| Lo que ves | Por qué pasa | Cómo se arregla |
|---|---|---|
| No encuentro un subproducto que acabo de crear. | Está en un menú o tiene mercadería, y entonces ya no es subproducto. | Buscalo en el [Maestro de Productos](/user-guide/maestro-de-productos). |
| Su stock no baja al vender. | No está sumado al stock, o no es ingrediente de lo que vendiste. | Sumalo al stock y revisá la [receta](/user-guide/recetas) del plato. |
| Está siempre en negativo. | Se vende, pero nadie anota las tandas. | Anotá cada tanda en [Producción](/user-guide/produccion-subproductos). |

---

## ❓ Preguntas frecuentes

**¿Para qué sirve un subproducto si al final lo puedo vender igual que un producto normal?**
Para cargar una sola vez una preparación que va en varios platos. Si cambia la receta de la masa, cambia en todas las pizzas.

**¿Todos los subproductos tienen que tener receta?**
No. Pero sin receta el sistema no descuenta sus ingredientes ni calcula su costo.
