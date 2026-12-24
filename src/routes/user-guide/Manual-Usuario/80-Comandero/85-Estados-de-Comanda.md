# Estados de Comanda

> **Ubicación en el sistema:** Menú principal → **Comandero** → **Flujo del comandero**  
> **Usuarios habilitados:** Encargados y Dueño

---

## Descripción General

Hoy esto está en **Flujo del comandero**, en la parte **La comanda completa**. Son los pasos que recorre el pedido entero. Ya viene armado y sirve así: entrá solo si querés agregar o sacar un paso.

- **Borrador:** todavía no llegó a la cocina.
- **Confirmada:** entró al comandero.
- **Lista:** se terminaron todos los productos. El salón le avisa al mozo.
- **Entregada:** sale del comandero.

![Flujo de Estados de Comanda](images/comandero/estados-flujo.png)
_Pasos de la comanda, en una versión anterior de la pantalla_

---

## Requisitos Previos

- Tener el permiso **Organizador** (solapa **Sistema**) en [Permisos por Rol](/user-guide/permisos-por-rol).

---

## Guía de Uso

### Visualización del flujo de estados

Los estados se ven en orden, del primero al último. Los que tienen candado y dicen **Fijo** no se pueden cambiar, mover ni quitar.

### Agregar un nuevo estado al flujo

1. En **La comanda completa**, tocá **Agregar estado**.
2. Escribí el nombre.
3. En **Lugar en el recorrido**, elegí después de cuál va.
4. Tocá **Agregar estado**.

✅ **Quedó bien si:** el estado nuevo se ve en el recorrido, en el lugar que elegiste.

![Formulario para agregar estado de comanda](images/comandero/estados-agregar.png)
_Alta de un estado, en una versión anterior de la pantalla_

---

## Acciones Disponibles

| Acción | Descripción |
|---|---|
| **Agregar estado** | Suma un paso entre Confirmada y Entregada. |
| **Flechas** | Mueven el estado de lugar. |
| **Editar** | Le cambia el nombre. |
| **Quitar** | Lo saca del recorrido. |

---

## Resolución de Problemas

| Situación | Solución |
|---|---|
| No podés quitar un estado. | Es fijo, o es **Lista**, que el sistema necesita. **Lista** se puede renombrar. |
| Dice que el orden está desarmado. | Tocá **Reparar el orden**. |
| El mozo no recibe el aviso de pedido listo. | El aviso sale cuando la comanda llega a **Lista**. Fijate que en la cocina estén marcando los productos en [Comandas Activas](/user-guide/comandas-activas). |
