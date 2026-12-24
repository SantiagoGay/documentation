# Terminales de Pago (Prisma Payway)

> **Ubicación en el sistema:** Menú principal → **Cobros electrónicos** → **Terminales de Pago (Payway)**  
> **Usuarios habilitados:** Encargados y Dueño

---

## Descripción General

Cargás las terminales de Payway y les hacés el cierre del día.

---

## Requisitos Previos

- Que **Terminal SmartPOS** use Payway en [Configuración › Cobros](/user-guide/configuracion-procesadores). Si no, esta opción no aparece en el menú.
- Tener el permiso **Configuración de Cobros** (solapa **Sistema**) en [Permisos por Rol](/user-guide/permisos-por-rol).

---

## Guía de Uso

### Agregar una terminal

1. Tocá **Nueva Terminal**.
2. Escribí el **Nombre**, por ejemplo «Terminal Principal».
3. Escribí el **Código** de la terminal.
4. Si es la que más usás, tildá **Terminal por defecto**.
5. Tocá **Crear Terminal**.

✅ **Quedó bien si:** la terminal aparece en la lista con su código.

### Hacer el cierre de una terminal

La terminal tiene que estar prendida, conectada y sin cobros pendientes.

1. En la terminal, tocá **Cierre de Caja** y confirmá.
2. Si dice que está pendiente, confirmá el cierre en la terminal.

✅ **Quedó bien si:** dice **Cierre de caja COMPLETADO**. También queda en [Cierres Payway](/user-guide/cierres-payway).

Este cierre es de la terminal. El efectivo se cierra aparte, en [Arqueos de Caja](/user-guide/arqueos-de-caja).

---

## Acciones Disponibles

| Acción | Descripción |
|---|---|
| **Nueva Terminal** | Carga una terminal. |
| **Ver detalles** (ojo) | Muestra sus datos. |
| **Editar** | Cambia el nombre, el código o la descripción. |
| **Establecer como principal** (estrella) | La deja como terminal por defecto. |
| **Cierre de Caja** | Hace el cierre de esa terminal. |
| **Ver Pagos** | Muestra los pagos que pasaron por ella. |
| **Limpiar Cola** | Cancela todo lo que esa terminal tiene pendiente. Usalo solo si quedó trabada. |
| **Eliminar** (tacho) | La saca de la lista. |

---

## Resolución de Problemas

| Situación | Solución |
|---|---|
| No está esta opción en el menú. | Elegí Payway en **Terminal SmartPOS**, en [Configuración › Cobros](/user-guide/configuracion-procesadores). |
| Dice **No se puede eliminar la terminal por defecto**. | Marcá otra con la estrella y después borrala. |
| El cobro no llega a la terminal. | Revisá que esté prendida, con internet y que el **Código** sea el correcto. |
| El cierre queda pendiente. | Fijate que la terminal no tenga operaciones a medias y confirmalo ahí. |
