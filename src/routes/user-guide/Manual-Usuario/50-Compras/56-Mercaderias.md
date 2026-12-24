# Catálogo de Mercaderías

> **¿Dónde está en el sistema?:** Menú principal → **Compras y pagos** → **Catálogo de compras** → **Mercaderías**  
> **¿Quién lo usa?:** Encargados, Compradores y Dueños  

---

## 🎯 ¿Qué es y para qué sirve esta pantalla?

Lo que les comprás a los proveedores: en qué unidad lo comprás y en qué unidad lo contás. **De esto depende que el stock suba bien.**

Ejemplo, una gaseosa que viene en caja de 12: **Comprás por** Caja, **Contás por** Botella, **Equivalencia** 12. Así, recibir 2 cajas suma 24 botellas.

---

## 🔑 Requisitos para empezar a usarlo

- Tener el permiso **Compras** (solapa **Operaciones**) en [Permisos por Rol](/user-guide/permisos-por-rol).
- Si la entrada no aparece, usá **Productos** → [Maestro de Productos](/user-guide/maestro-de-productos) → **Acciones** → **Agregar Mercadería**.

---

## 🎨 Botones y Pantallas: ¿Qué es cada cosa?

| Botón / Campo | ¿Dónde está? | ¿Qué hace al tocarlo? |
|---|---|---|
| ➕ **Nuevo Mercadería** | Arriba | Crea una mercadería. |
| 🛒 **Nombre de Compra** | Formulario | Cómo te lo venden (ejemplo: *Gaseosa cola caja x12*). |
| 📦 **Comprás por** | Formulario | Cómo viene: caja, bolsa, bidón. |
| 🔢 **Contás por** | Formulario | Cómo lo contás: botella, kilo, litro. |
| ✖️ **Equivalencia** | Formulario | Cuántas unidades de las que contás trae lo que comprás. |
| ✏️ **Lápiz** | En cada fila | Edita la mercadería. |

---

## 📑 Guía Paso a Paso: ¿Cómo se usa?

### Paso 1: Registrar una mercadería
1. Tocá **Nuevo Mercadería**.
2. En **Producto**, buscalo. Si no existe, escribí el nombre y se crea.
3. Completá **Nombre de Compra**, **Comprás por** y **Contás por**.
4. En **Equivalencia**, poné cuántas trae.
5. Tocá **Guardar Mercadería**.

✅ **Quedó bien si:** abajo de la equivalencia se lee **1 Caja = 12 Botella**.

⚠️ **Ojo:** la **Equivalencia** viene en 1. Si la dejás así, una caja de 12 suma 1 botella.

Crear la mercadería no carga stock. Después, [sumala al stock](/user-guide/stock-mercaderias).

### Paso 2: Cargar algo que comprás y vendés igual (gaseosas, vinos)
Usá el producto que ya vendés; no crees otro.

1. En [Maestro de Productos](/user-guide/maestro-de-productos), tocá **Acciones** en la fila del producto.
2. Tocá **Agregar Mercadería** y completá los datos.

✅ **Quedó bien si:** el producto queda marcado como **VENTA** y **COMPRA**.

### Paso 3: Corregir una equivalencia
1. Tocá el lápiz, corregí la **Equivalencia** y guardá.
2. [Contá el producto](/user-guide/stock-mercaderias): lo que ya recibiste no se corrige solo.

---

## ⚠️ ¿Qué hacer si algo no sale bien? (Problemas Comunes)

| ¿Qué te pasa? | ¿Por qué puede ser? | ¿Cómo se soluciona? |
|---|---|---|
| Este producto ya tiene una mercadería y no deja agregar otra. | Lo que se vende admite una sola. | Editá la que ya tiene. |
| Cambiaste **Contás por** y las cantidades quedaron mal. | La unidad cambia, pero lo cargado no se convierte. | Contá el producto y revisá sus [recetas](/user-guide/recetas). |
| La receta usa gramos y la mercadería se compra en kilos. | Es correcto: se convierten solos. | Mirá qué unidades combinan en [Unidades de Medida](/user-guide/unidades-de-medida). |
| La factura trae un nombre que el sistema no reconoce. | El renglón no está unido a ninguna mercadería. | Vinculalo en **Catálogo de compras** → **Ítems por vincular**. |
