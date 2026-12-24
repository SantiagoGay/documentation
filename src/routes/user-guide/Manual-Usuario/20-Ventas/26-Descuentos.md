# Descuentos

> **Ubicación en el sistema:** Menú principal → **Ventas** → **Clientes** → **Descuentos**  
> **Usuarios habilitados:** Cajeros, Adicionistas y Encargados

---

## Descripción General

Creás los descuentos que después se eligen en la mesa o en un cliente, y los que se aplican solos por tipo de entrega.

![Listado de descuentos configurados con tabla de acciones](images/ventas/descuentos-listado.png)
_Listado de descuentos con su porcentaje y acciones_

---

## Requisitos Previos

- Tener el permiso **CRM de clientes** (solapa **Crm**) en [Permisos por Rol](/user-guide/permisos-por-rol), con la acción de editar.
- Para aplicarlos en una mesa, tener el permiso **Salón** (solapa **Ventas**) con la acción de agregar descuento. De fábrica, el mozo no la tiene.

---

## Guía de Uso

### Crear un nuevo descuento

1. Tocá **Crear Descuento**.
2. Escribí el **Nombre**, por ejemplo «10% Empleados». Es lo que se lee al elegirlo.
3. En **Porcentaje**, poné solo el número, sin el signo.
4. Tocá **Agregar**. Lo demás es opcional.

✅ **Quedó bien si:** aparece en la lista con su porcentaje.

### Aplicarlo en una mesa

1. En el [Salón de Ventas](/user-guide/salon-de-ventas), tocá la mesa. Tiene que estar abierta.
2. Tocá **Opciones** → **Descuento** y elegilo.

Para sacarlo, elegí **Remover Descuento**.

⚠️ **Ojo:** poné primero el cliente y después el descuento. Si elegís el cliente al final, el descuento se borra o cambia por el del cliente.

### Descuento automático por tipo de entrega

1. En la misma pantalla, bajá hasta **Por tipo de entrega**.
2. Elegí el descuento para cada tipo y tocá **Guardar**.

### Cobrar un recargo

Al crearlo, en **Tipo** elegí **Recargo**. Sirve para un tipo de entrega o un medio de pago. No se puede elegir en la mesa ni en un cliente.

### Buscar un descuento existente

1. Escribí el nombre, o una parte.
2. Tocá **Buscar**.

---

## Acciones Disponibles

| Acción | Descripción |
|---|---|
| **Crear Descuento** | Abre el formulario de alta. |
| **Buscar** | Filtra la lista por nombre. |
| **Editar** | Cambia el nombre, el porcentaje o el tipo. |
| **Borrar** | Elimina el descuento. Pide confirmación. |

---

## Resolución de Problemas

| Situación | Solución |
|---|---|
| **Descuento** está apagado en la mesa. | La mesa ya está cerrada. Tocá **Reabrir**, aplicalo y volvé a cerrar. |
| El descuento que pusiste desapareció. | Se eligió el cliente después. Aplicalo de nuevo. |
| No encontrás dónde aplicarlo al cobrar. | No está en la pantalla de cobro ni en la Caja Rápida. Se aplica en la mesa, antes de cerrarla. |
| Un descuento no aparece en la mesa. | Está creado como **Recargo**. Editalo y cambiá el **Tipo**. |
