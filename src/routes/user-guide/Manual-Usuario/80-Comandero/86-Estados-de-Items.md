# Estados de Ítems de Comanda

> **Ubicación en el sistema:** Menú principal → **Comandero** → **Flujo del comandero**  
> **Usuarios habilitados:** Encargados y Dueño

---

## Descripción General

Hoy esto está en **Flujo del comandero**, en la parte **Los ítems de cada puesto**. Son los pasos que recorre cada producto en su puesto: vienen **Pendiente**, **Elaborando** y **Listo**. El producto termina en el último, el que dice «Termina acá».

![Flujo de Estados por Puesto](images/comandero/estados-puesto-flujo.png)
_Pasos de cada puesto, en una versión anterior de la pantalla_

---

## Requisitos Previos

- Tener el permiso **Organizador** (solapa **Sistema**) en [Permisos por Rol](/user-guide/permisos-por-rol).
- Tener creados los [Puestos de Comanda](/user-guide/puestos-de-comanda).

---

## Guía de Uso

### Simplificar un puesto

Una bebida, por ejemplo, no necesita pasar por «Elaborando».

1. En **Los ítems de cada puesto**, buscá el puesto.
2. Tocá **Usar un modelo de flujo** y elegí uno.
3. Tocá **Usar este flujo**.

✅ **Quedó bien si:** el puesto muestra los estados nuevos, en orden.

### Creación de un nuevo estado para un puesto

1. En el puesto, tocá **Agregar estado**.
2. Escribí el nombre. Si querés, elegí un ícono y un color: son solo para reconocerlo.
3. En **Lugar en el recorrido**, elegí después de cuál va.
4. Tocá **Agregar estado**.

![Formulario para agregar estado por puesto](images/comandero/estados-puesto-agregar.png)
_Alta de un estado, en una versión anterior de la pantalla_

### Seguimiento y actualización en KDS

En [Comandas Activas](/user-guide/comandas-activas), cada toque en un producto lo pasa al estado que sigue.

---

## Acciones Disponibles

| Acción | Descripción |
|---|---|
| **Agregar estado** | Suma un paso al puesto. |
| **Usar un modelo de flujo** | Reemplaza los pasos del puesto por un recorrido ya armado. |
| **Flechas** | Mueven el estado de lugar. |
| **Editar** | Cambia el nombre, el ícono o el color. |
| **Quitar** | Lo saca del puesto. |

---

## Resolución de Problemas

| Situación | Solución |
|---|---|
| Dice **El orden de este puesto está desarmado**. | Tocá **Reparar el orden**. |
| Un puesto no tiene estados. | Tocá **Crear los estados de siempre**. |
| No te deja agregar un estado. | Ese puesto ya tiene uno con el mismo nombre. Poné otro. |
| El mozo no recibe aviso cuando sale un solo plato. | Es así: el aviso sale cuando la comanda completa llega a **Lista**. |
