# Categorías

> **Dónde está:** Productos → **Categorías**
> **Para qué sirve:** agrupa los productos de la carta en rubros (Empanadas, Bebidas, Postres…) y define el orden en que aparecen.
> **Quién lo usa:** encargados de carta, administradores.

---

## 🧭 Antes de entrar acá

El mozo busca los productos por categoría. A cada producto se le asigna desde [Menú](/user-guide/menu), en la columna **Categoría**.

Para crear o cambiar categorías hay que tener el permiso **Productos** (solapa **Operaciones**), acción `gestionar`, en [Permisos por Rol](/user-guide/permisos-por-rol).

---

## 📋 El listado

![Listado de categorías](images/productos/42-categorias/01-listado.webp)

### Acciones de cabecera

| Botón | Qué hace |
|---|---|
| **Ordenar A-Z** | Ordena todas alfabéticamente, **sin pedir confirmación**. Se pierde el orden que tenías. |
| **Reparar árbol** | Corrige la estructura si quedó mal. No es de uso diario. |
| **+ Nueva Categoría** | Abre el formulario para crear una. |

Debajo hay un buscador (**Buscar categoría...**).

### Cada fila de la lista

| Elemento | Qué es |
|---|---|
| **☰** (manija) | Para arrastrar y reordenar. |
| **Imagen** | La que se cargó en Apariencia Visual. |
| **Nombre** | Las subcategorías aparecen corridas hacia la derecha, debajo de su categoría padre. |
| **"N productos"** | Cuántos productos tiene. |
| **"En menú online" / "Solo mozos"** | Si se ve en la tienda online o es privada. |
| **Orden (`#`)** | La posición. |
| ✏️ / 🗑️ | **Editar** y **Eliminar**. En la PC aparecen al pasar el mouse sobre la fila. |

---

## 📝 El formulario (crear o editar)

![Formulario de categoría](images/productos/42-categorias/02-formulario-editar.webp)

### Información Básica

| Campo | Qué es |
|---|---|
| **Nombre de la Categoría** | Hasta 20 letras. Es lo único obligatorio. |
| **Categoría Padre** | Vacío para una de nivel superior, o elegí otra para ponerla adentro: Cervezas dentro de Bebidas. |
| **Descripción** (opcional) | Texto visible en la tienda online. |
| **Orden de visualización** | **Menor número aparece primero** (0 = primero). |
| **Categoría privada** | No se muestra en la tienda online. En el salón se sigue vendiendo. |

### Apariencia Visual

| Campo | Qué es |
|---|---|
| **Imagen de la Categoría** | JPG o PNG, 500×500px recomendado. |
| **Color de Identificación** | Para distinguirla en la tienda. |

---

## ▶️ Cómo se usa

### Crear una categoría

1. Tocá **+ Nueva Categoría**.
2. Escribí el **Nombre de la Categoría**.
3. Si va adentro de otra, elegí su **Categoría Padre**.
4. Tocá **Crear Categoría**.

✅ **Quedó bien si:** ves «La Categoria ha sido guardada.» y aparece en el listado.

### Convertir una categoría en subcategoría de otra

1. Editá la categoría (✏️).
2. En **Categoría Padre**, elegí la que va a contenerla.
3. Tocá **Guardar Cambios**.

### Reordenar categorías

Arrastrá la fila desde la manija **☰**. Arrastrar cambia el orden, no la mete adentro de otra.

---

## 🔗 Cómo se conecta con el resto

**Alimenta a:**
- [Menú](/user-guide/menu) → las opciones de la columna Categoría de cada producto
- La tienda online (Pedimelo.online), si el menú está publicado

---

## ⚠️ Cuidado con esto

> ⚠️ **La categoría no define la impresora.** Se elige en cada producto. Para cambiarla en todo un rubro, filtrá en [Menú](/user-guide/menu), tildá los productos y usá **Impresora**.

---

## 🔧 Si algo no funciona

| Lo que ves | Por qué pasa | Cómo se arregla |
|---|---|---|
| «No se puede borrar una categoria con productos». | Tiene productos, ella o una de sus subcategorías. | Pasalos a otra categoría desde [Menú](/user-guide/menu). |
| La categoría no aparece en el salón. | Ningún producto de ese menú la usa. | Asignásela a un producto. |
| El árbol de categorías se ve raro o repetido. | La estructura quedó mal. | Usá **Reparar árbol**. |

---

## ❓ Preguntas frecuentes

**¿Puedo tener subcategorías dentro de subcategorías?**
Sí, pero conviene no pasar de un nivel para que el mozo encuentre rápido.

**¿Qué diferencia hay entre el Orden de una categoría y el Orden de un producto en el Menú?**
El de la categoría define en qué posición aparece el rubro entero. El de cada producto, en [Menú](/user-guide/menu), define su posición en el ticket.
