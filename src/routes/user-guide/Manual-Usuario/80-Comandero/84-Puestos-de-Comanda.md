# Puestos de Comanda

> **Ubicación en el sistema:** Menú principal → **Comandero** → **Puestos**  
> **Usuarios habilitados:** Encargados y Dueño

---

## Descripción General

Un puesto es donde se prepara el producto: parrilla, horno, barra. Es lo que hace que un pedido aparezca en la pantalla de la cocina: un producto sin puesto no se ve ahí.

![Listado de Puestos](images/comandero/puestos-listado.png)
_Listado de puestos con su sector y sus estados_

---

## Requisitos Previos

- Tener el permiso **Organizador** (solapa **Sistema**) en [Permisos por Rol](/user-guide/permisos-por-rol).
- Tener al menos un sector creado en [Sectores de Comanda](/user-guide/sectores-de-comanda).

---

## Guía de Uso

### Registro de un nuevo puesto

1. Tocá **Crear Puesto**.
2. Escribí el **Nombre**.
3. Elegí el **Sector**. Es uno solo.
4. Tocá **Guardar**. La **Capacidad** y la **Unidad de Medida** son opcionales.

✅ **Quedó bien si:** el puesto aparece en la lista con sus estados: Pendiente, Elaborando y Listo.

![Modal de creación de Puesto](images/comandero/puestos-crear.png)
_Alta de un puesto_

### Asignar productos al puesto

1. Entrá al [Menú](/user-guide/menu) y tildá los productos.
2. En la barra de abajo, tocá **Puesto** y elegilo.
3. Tocá **Confirmar**.

✅ **Quedó bien si:** el próximo pedido con ese producto aparece en [Comandas Activas](/user-guide/comandas-activas).

### Acciones sobre puestos existentes

- **Editar:** cambia el nombre, la capacidad o el sector.
- **Borrar:** elimina el puesto, después de confirmar.
- **Flujo de estados:** lleva a los pasos que recorre un producto en ese puesto. Ver [Estados de Ítems](/user-guide/estados-de-items).

---

## Acciones Disponibles

| Acción | Descripción |
|---|---|
| **Crear Puesto** | Abre el formulario de alta. |
| **Editar** | Cambia los datos del puesto. |
| **Borrar** | Elimina el puesto. |
| **Flujo de estados** | Abre los estados de ese puesto. |

---

## Resolución de Problemas

| Situación | Solución |
|---|---|
| Dice **No hay sectores cargados**. | Creá primero un sector en [Sectores de Comanda](/user-guide/sectores-de-comanda). |
| La pantalla muestra pedidos de otro puesto. | En esa pantalla, elegí tu puesto en **Todos los puestos**. |
| El puesto no recibe pedidos. | Ningún producto lo tiene asignado. Hacelo desde el [Menú](/user-guide/menu). |
| Querés ver lo mismo en dos pantallas. | No hace falta otro puesto: abrí [Comandas Activas](/user-guide/comandas-activas) en las dos y elegí el mismo. |
