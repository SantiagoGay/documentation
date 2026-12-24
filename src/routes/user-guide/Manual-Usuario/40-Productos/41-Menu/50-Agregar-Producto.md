# Agregar Producto al Menú

> **Dónde está:** Productos → **Menú** → botón **➕ Agregar Producto**
> **Para qué sirve:** crea un producto de venta, lo publica en el menú activo y define a dónde llega cuando lo piden.
> **Quién lo usa:** encargados de carta, administradores.

---

![El formulario completo, con sus 3 pasos](images/productos/41-menu-agregar-producto/04-formulario-completo.webp)

## 🧭 Antes de entrar acá

Elegí primero el menú en el selector: el producto se agrega **solo a ese**. Conviene tener listo:

| Lo que vas a necesitar | Dónde se configura |
|---|---|
| La **categoría** donde va a aparecer | [Categorías](/user-guide/categorias) |
| Las **variantes**, si el producto las lleva | [Variantes](/user-guide/variantes-grupo-sabores) |
| La **impresora** y el **puesto (KDS)** | [Impresoras](/user-guide/impresoras) · [Puestos de Comanda](/user-guide/puestos-de-comanda) |

---

## ▶️ Paso 1: Información Básica (obligatoria)

![Paso 1: Información Básica](images/productos/41-menu-agregar-producto/01-paso1-informacion-basica.webp)

| Campo | Qué es |
|---|---|
| **Nombre del Producto** ⃰ | Elegí uno de la lista, o escribí un nombre nuevo para crearlo. |
| **Categoría** ⃰ | En qué grupo de la carta aparece. |
| **Precio de Venta** ⃰ | Cuánto se le cobra al cliente. |
| **Moneda** | Por defecto, Peso argentino. |
| **Impuesto / IVA** | La alícuota del producto. Si está mal, no se va a poder facturar. |

> 💡 Si el producto ya existe en el [Maestro](/user-guide/maestro-de-productos) (por ejemplo, una gaseosa que comprás), elegilo de la lista. Si escribís otro nombre, se crea uno nuevo y el stock queda separado.

---

## ▶️ Paso 2: Variantes del producto

![Paso 2: Variantes del producto](images/productos/41-menu-agregar-producto/02-paso2-variantes.webp)

Tildá las variantes que se eligen al pedirlo: sabores, tamaños, agregados. Este paso aparece solo si ya creaste alguna. Si te falta una, creala con **Administrar Variantes** y volvé.

---

## ▶️ Paso 3: Configuración Operativa

![Paso 3: Configuración Operativa](images/productos/41-menu-agregar-producto/03-paso3-configuracion-operativa.webp)

| Campo | Qué es |
|---|---|
| **¿Dónde se imprime la comanda?** | La impresora del sector. Podés tildar más de una. |
| **Puesto (KDS)** | La pantalla de cocina donde se muestra el pedido. |

Cada campo aparece solo si ya cargaste impresoras o puestos.

⚠️ **Ojo:** sin impresora no sale en papel, sin puesto no aparece en pantalla, y **al comandarlo el sistema no te avisa**.

### Guardar

Tocá **Guardar Producto**.

✅ **Quedó bien si:** ves «Producto agregado correctamente» y en la tabla del menú la fila muestra categoría, impresora y puesto.

### Probarlo antes de venderlo

Abrí una mesa de prueba, agregá el producto y tocá **Comandar**. Tiene que salir el papel o aparecer en [Comandas Activas](/user-guide/comandas-activas). No uses **Guardar sin imprimir**: suma a la cuenta, pero no llega a la cocina.

---

## ⚙️ Opciones adicionales

Al pie hay un bloque **Opcional** con el **Orden** en el ticket (menor número, primero) y el **Nombre en Ticket**.

> Con el botón **Editar** (✏️) de un producto que ya está en el menú aparece además **Avanzado**: nombre, código de barras, imagen, stock y descripción. ⚠️ **Ojo:** esos datos cambian **en todos los menús**.

### Si algo no funciona

| Lo que ves | Por qué pasa | Cómo se arregla |
|---|---|---|
| «El producto ya está en el menú». | Ya lo habías cargado. | Buscalo en la tabla y editalo. |
| No aparece el campo de impresora o de puesto. | Todavía no hay ninguno cargado. | Crealo y volvé a editar el producto. |
| No sale en papel. | No tiene impresora, o la PC que imprime está apagada. | Tildale la impresora y revisá [Impresoras](/user-guide/impresoras). |
| Está en un menú y en otro no. | Cada menú se carga aparte. | Agregalo en el otro, con su precio, impresora y puesto. |

---

## 🔗 Cómo se conecta con el resto

- Vuelve a: [Menú](/user-guide/menu)
- Depende de: [Categorías](/user-guide/categorias) y [Variantes](/user-guide/variantes-grupo-sabores)
- Puede crear un producto nuevo en el [Maestro de Productos](/user-guide/maestro-de-productos), o reutilizar uno existente
