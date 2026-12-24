# Menú

> **Dónde está:** Productos → **Menú** (según el rubro se llama **Catálogo**, **Tarifario** o **Conceptos**)
> **Para qué sirve:** es tu carta de venta. Define qué productos se venden, a qué precio y por dónde sale la comanda.
> **Quién lo usa:** encargados de carta, administradores.

---

## 🧭 Antes de entrar acá

Los productos de venta **se crean acá**, no hace falta darlos de alta antes en otro lado. Conviene tener listo:

| Lo que vas a necesitar | Dónde se configura |
|---|---|
| Las **categorías** para agrupar los productos | [Categorías](/user-guide/categorias) |
| Las **variantes** (sabores, tamaños, agregados), si las llevan | [Variantes](/user-guide/variantes-grupo-sabores) |
| Las **impresoras** de cada sector | [Impresoras](/user-guide/impresoras) |
| Los **puestos (KDS)**, si usás pantallas en cocina | [Puestos de Comanda](/user-guide/puestos-de-comanda) |

Para ver la sección Productos hace falta el permiso **Organizador** (solapa **Sistema**). Para hacer cambios, el permiso **Productos** (solapa **Operaciones**), acción `gestionar`. Los dos se dan en [Permisos por Rol](/user-guide/permisos-por-rol).

---

## 📋 El selector de menú

![Selector de menú y barra de herramientas](images/productos/41-menu/01-barra-menus.webp)

Arriba a la izquierda, **Menú: Default ▾** muestra en qué menú estás. Tocalo para cambiar a otro o para crear uno con **Nuevo Menú**.

**Cada menú tiene sus propios productos, precios, impresoras y puestos.** Sirve para tener, por ejemplo, una carta para el salón y otra para delivery.

---

## 🎛️ La barra de herramientas

![Barra de herramientas del menú](images/productos/41-menu/02-acciones-menu.webp)

| Botón | Qué hace |
|---|---|
| ➕ **Agregar Producto** | Suma un producto a este menú. → [Agregar Producto al Menú](/user-guide/agregar-producto) |
| ⬆️ **Importar** | Carga productos desde un archivo CSV, Excel o JSON, o copia los de otro menú. |
| ⬇️ **Exportar** | Descarga la lista de productos. |
| ⚙️ **Configurar** | Nombre, publicación online, tipos de servicio y usuarios con acceso. → [Configurar Menú](/user-guide/configurar-menu) |
| **Aplicar N precios futuros** | Botón amarillo. Aparece solo si hay precios futuros cargados. |
| **?** | Ayuda sobre los precios. |
| **⋯** | **Subida masiva de precios**, **Aplicar precios futuros** y **Eliminar Menú**. Si el menú está publicado, también **Ver menú público** y los códigos QR. |

---

## 💰 Los dos precios

| | ⚡ **Precio** | 📅 **Precio Futuro** |
|---|---|---|
| Cuándo se aplica | **Al instante** | Cuando vos lo aplicás |
| Para qué sirve | corregir un precio | preparar un cambio sin tocar la carta |
| Cómo se activa | se guarda y ya está | con **Aplicar N precios futuros** |

⚠️ **Ojo:** los precios futuros **no se aplican solos**, no tienen fecha. Hasta que toques el botón, se sigue cobrando el precio viejo.

---

## 📊 La tabla de productos

![Tabla de productos del menú](images/productos/41-menu/03-tabla-productos.webp)

Las celdas editables se cambian ahí mismo: hacés clic, modificás y confirmás con **✓** o descartás con **✗**. Arriba tenés un **buscador** y el botón **Filtros**.

### Las columnas

| Columna | Qué es | Editable |
|---|---|---|
| **Seleccionar** | Casilla para cambiar varios productos juntos. | — |
| **Producto** | La foto y el **nombre interno**, el que busca el mozo. | ✅ (el nombre) |
| **Stock** | **Con Stock** o **Sin Stock**. | ✅ |
| **Ticket** | El nombre que lee el cliente en el ticket. | ✅ |
| **Puesto** | En qué pantalla de cocina (KDS) aparece. | ✅ |
| **Categoría** | En qué grupo de la carta está. | ✅ |
| **Impresoras** | Dónde se **imprime la comanda**. | Con el lápiz o tildando |
| **Precio** | Lo que se le cobra al cliente. | ✅ |
| **Precio Futuro** | El que se va a aplicar después. | ✅ |
| **Variantes** | Hoy muestra siempre `—`, aunque tenga. Miralas con el lápiz. | — |
| **Orden** | Posición en el ticket. **Menor número = aparece primero.** | ✅ |
| **Impuesto** | La alícuota de IVA. | Con el lápiz o tildando |
| **Acciones** | Ver, editar o quitar. | — |

> 💡 **Impresora y Puesto no son lo mismo.** La **impresora** saca la comanda en papel; el **puesto** la muestra en una pantalla. Un producto puede usar uno, el otro o los dos.

### Así se ve cada campo al editarlo

**Stock:**

![Editar el stock](images/productos/41-menu/04-columna-stock.webp)

**Producto** (nombre interno) y **Ticket:**

![Editar el nombre interno](images/productos/41-menu/05-nombre-interno.webp)

![Editar el nombre en ticket](images/productos/41-menu/06-nombre-ticket.webp)

**Categoría:**

![Editar la categoría](images/productos/41-menu/07-categoria.webp)

**Precio** y **Precio Futuro:**

![Editar el precio de venta](images/productos/41-menu/08-precio-venta.webp)

![Editar el precio futuro](images/productos/41-menu/09-precio-futuro.webp)

---

## ⚙️ Las acciones de cada producto

![Botones de acción de cada fila](images/productos/41-menu/11-acciones.webp)

| Botón | Qué hace |
|---|---|
| 👁️ **Ver producto** | Abre la ficha del producto. |
| ✏️ **Editar producto** | Abre el mismo formulario que **Agregar Producto**. |
| 🗑️ **Quitar del Menú** | Lo saca **solo de este menú**. Sigue en el [Maestro de Productos](/user-guide/maestro-de-productos) y en los otros menús. |

---

## 🔍 La vista detallada de un producto

![Cómo se vende este producto](images/productos/41-menu/12-ver-producto.webp)

Con el **ojo 👁️** ves la ficha, que vale para todos los menús. Arriba están **Editar**, **Agregar Costo (P. Unitario)**, **Agregar Receta** (si no se compra hecho) y **Borrar**.

**🛒 Cómo se vende este producto**: un bloque por cada menú donde está, con **Ver en Menú** y **➕ Agregar a otro menú**.

**📊 Información Detallada y Estadísticas**: solapas con ventas, costos, stock, receta y compras. Aparecen solo las que tienen datos.

---

## ▶️ Cómo se usa

### Cambiar el precio de un producto ahora

1. Hacé clic en el importe de la columna **Precio**.
2. Escribí el precio nuevo y confirmá con **✓**.

✅ **Quedó bien si:** la celda muestra el precio nuevo. Vale para lo que se comande desde ahora.

### Subir muchos precios juntos

1. Tocá **⋯ → Subida masiva de precios**.
2. En **¿A qué productos?**, elegí todo el menú o algunas categorías.
3. En **¿Cuánto?**, elegí **Subir** o **Bajar** y el porcentaje. Después, el **Redondeo**.
4. En **¿Cuándo?**, elegí **Ahora** o **Como precio futuro**.
5. Revisá la **Vista previa**, tocá **Aplicar** y **Confirmar**.

### Preparar un cambio de precios para después

1. Cargá el precio nuevo en la columna **Precio Futuro** de cada producto, o usá la subida masiva.
2. El día del cambio, tocá **Aplicar N precios futuros** y confirmá.

### Cambiar impresora, puesto o categoría de varios productos

1. Tildá los productos.
2. En la barra que aparece, elegí **Categoría**, **Puesto**, **Impuesto**, **Impresora** o **Stock**, y el valor nuevo.
3. Tocá **Confirmar**.

✅ **Quedó bien si:** ves «Cambios aplicados a N producto(s).».

⚠️ **Ojo:** **Impresora** reemplaza todas las que tenía cada producto por la que elijas.

### Marcar un producto como agotado

En la columna **Stock**, elegí **Sin Stock** y confirmá con **✓**. Vale para todos los menús: en el menú online deja de verse; en el salón muestra un aviso, pero **igual se puede vender**.

### Publicar un producto en otro menú

1. Tocá el **ojo 👁️** y después **➕ Agregar a otro menú**.
2. Elegí el menú y completá precio, categoría, impresora y puesto.

### Cargar muchos productos desde una planilla

1. Tocá **Importar** y elegí el archivo. Necesita una columna `nombre`; también toma `precio` y `categoria`.
2. Tocá **Importar Productos**.
3. Tildalos y asignales impresora y puesto: la planilla no los trae.

---

## 🔗 Cómo se conecta con el resto

**Recibe de:**
- [Categorías](/user-guide/categorias), [Variantes](/user-guide/variantes-grupo-sabores), [Impresoras](/user-guide/impresoras) y [Puestos](/user-guide/puestos-de-comanda) → lo que podés elegir en cada producto

**Alimenta a:**
- [Salón de Ventas](/user-guide/salon-de-ventas) → los productos que ve el mozo
- [Comandas Activas](/user-guide/comandas-activas) → según el puesto de cada producto
- [Productos Más Vendidos](/user-guide/productos-mas-vendidos) → las ventas de cada uno

---

## ⚠️ Cuidado con esto

> ⚠️ **Aplicar precios futuros cambia todos los de este menú a la vez.** Antes, revisá la columna **Precio Futuro** completa.

> ⚠️ **Eliminar Menú no se deshace.** Se pierden los precios, impresoras y puestos de esa carta.

> ⚠️ **Borrar, en la ficha, saca el producto de todos los menús.** Si solo querés dejar de venderlo en esta carta, usá **Quitar del Menú**.

---

## 🔧 Si algo no funciona

| Lo que ves | Por qué pasa | Cómo se arregla |
|---|---|---|
| El mozo no encuentra un producto. | No está en el menú que usa. | Elegí ese menú en el selector y agregalo. |
| La comanda no sale en cocina. | En **Impresoras** dice **Sin asignar**. | Tocá el lápiz y tildá la impresora. |
| Cambié un precio y sigue cobrando el anterior. | Lo cargaste en **Precio Futuro**. | Cargalo en **Precio**, o aplicá los precios futuros. |
| Dice «Productos con IVA mal configurado». | Esos productos no se van a poder facturar. | Editalos y elegí otro **Impuesto / IVA**. |
| Los productos aparecen desordenados en el ticket. | La columna **Orden** está vacía o repetida. | Poné números distintos: el menor aparece primero. |
| Un producto no se agrupa con los demás. | Dice **Sin categoría**. | Asignale una desde la tabla. |

---

## ❓ Preguntas frecuentes

**¿Puedo tener el mismo producto a distinto precio en dos menús?**
Sí. Usá **Agregar a otro menú** desde la ficha y poné el precio de esa carta.

**¿Cuál es la diferencia entre el nombre del Producto y el de Ticket?**
El de **Producto** lo ve el personal: conviene corto. El de **Ticket** lo lee el cliente. Por ejemplo, `Empanada Carne Cuchillo` y `Empanada de Carne Cortada a Cuchillo`.

**¿Si marco un producto Sin Stock se borra?**
No. Podés volver a marcarlo **Con Stock** cuando quieras.
