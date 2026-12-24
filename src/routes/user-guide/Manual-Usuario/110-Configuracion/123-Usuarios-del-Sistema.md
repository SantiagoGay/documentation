# Usuarios del Sistema

Las personas que entran con mail y contraseña. Acá decidís qué puede hacer cada una, con qué caja cobra y qué mozos ve.

> [!DONDE] Configuración › Acceso y Seguridad › **Usuarios del Sistema**

Solo el dueño y el encargado pueden crear o cambiar usuarios.

## Crear un usuario

1. Tocá **Crear usuario nuevo**.
2. Completá **Nombre de Usuario**, **Correo** y la **Contraseña**, dos veces.
3. En **Roles**, tildá qué hace: Cajero, Mozo, Encargado.
4. En **Cajas**, tildá la caja con la que cobra.
5. En **Mozos**, tildá los que tiene que ver. Para todos: **Seleccionar todos**.
6. En **Centros de Costo**, revisá que esté tildado el suyo.
7. Tocá **Registrar nuevo usuario**.

> [!LISTO] aparece en la lista con su rol al lado del nombre.

Usá un usuario por persona: así sabés quién cobró y quién anuló.

## Que un cajero pueda vender

El rol solo no alcanza. Necesita las cuatro:

| Qué tildar | Si falta |
|---|---|
| **Roles**: Cajero | No puede hacer nada |
| **Cajas**: la suya | Sus cobros quedan pendientes y no entran en la caja |
| **Mozos**: uno o más | No ve mozos y no puede abrir mesas |
| **Centros de Costo**: el suyo | Le faltan ventas y reservas en las listas |

En [Listado de Cajas](/user-guide/listado-de-cajas), revisá que su caja tenga tildado **Computa Ingresos**. Sin eso no la abre desde el salón.

## Comprobar que quedó bien

1. Entrá con ese usuario en otro dispositivo o en una ventana privada.
2. Abrí el salón, en **Ventas**: tienen que estar sus mozos.
3. Abrí su caja.
4. Cobrá una venta de prueba.

> [!LISTO] el cobro queda aprobado, no pendiente, y suma en su caja.

Después, anulá esa venta con tu usuario, antes de cerrar la caja.

## Agregar a alguien que ya tiene cuenta

1. Tocá **Vincular usuario existente**.
2. Escribí su mail completo.
3. Elegí el rol y tocá **Vincular a mi organización**.
4. En la lista, tocá el lápiz y tildá sus cajas, mozos y centros de costo.

## Cuando alguien se va

En la lista, tocá la cruz (**Quitar de mi organización**). Pierde el acceso.

## Si algo no da

| Qué ves | Por qué pasa | Qué hacer |
|---|---|---|
| «Este correo ya se encuentra en uso» | Ya tiene cuenta | **Vincular usuario existente** |
| Olvidó la contraseña | Desde acá no se cambia | Que toque [Olvidé la contraseña](/user-guide/recuperar-contrasena) |
| «No tenés mozos asignados» | Falta el paso 5 | Lápiz › **Mozos** › **Guardar cambios** |
| El dueño ve un solo mozo | Ve solo los que tiene tildados | Destildale todos |
