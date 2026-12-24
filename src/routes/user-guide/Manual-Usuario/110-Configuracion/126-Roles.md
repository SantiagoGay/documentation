# Roles

Un rol es una lista de permisos con nombre: Cajero, Mozo, Encargado. Se lo das a cada persona y define qué ve y qué puede tocar.

> [!DONDE] Configuración › Acceso y Seguridad › **Roles**

## Elegir el rol correcto

Los roles ya vienen creados. En la mayoría de los locales no hace falta tocar nada acá.

| Rol | Puede | No puede |
|---|---|---|
| Dueño | Todo, siempre | |
| Encargado | Casi todo: anular, corregir cobros, ver montos, crear usuarios | Crear otro dueño |
| Cajero | Vender, cobrar, facturar, abrir y cerrar su caja | Anular mesas, ver reportes de ventas |
| Mozo | Abrir y cerrar mesas, tomar pedidos | Confirmar cobros, hacer descuentos |
| Cocinero | Mover los pedidos en la cocina, pedir mercadería | Ver el salón o la caja |
| Auditor | Ver reportes, cajas y montos. También autoriza pagos | Vender, cobrar |

Según el tipo de local, el Encargado puede figurar como «Administrador» y el Mozo como «Vendedor».

El rol se le da a cada persona en [Usuarios del Sistema](/user-guide/usuarios-del-sistema).

## Crear un rol

1. Tocá **Crear rol**.
2. En **Nombre visible**, escribí cómo lo vas a llamar.
3. En **Tipo base**, elegí el que más se parece. De ahí salen los permisos iniciales.
4. Tocá **Crear y configurar permisos**.
5. Ajustá los [permisos](/user-guide/permisos-por-rol) y tocá **Guardar**.

> [!LISTO] el rol aparece en la lista y lo podés tildar en un usuario.

## Eliminar un rol

> [!OJO] Eliminar un rol borra también todos los usuarios con PIN que lo tengan, sin avisarte. Antes, pasalos a otro rol en [Usuarios con PIN](/user-guide/usuarios-con-pin).

1. Tocá el tacho del rol.
2. Confirmá.

## Si algo no da

| Qué ves | Por qué pasa | Qué hacer |
|---|---|---|
| «Sin permisos asignados» en la lista | El rol usa los permisos de fábrica | Nada: funciona normal |
| Una persona no puede hacer nada | No tiene ningún rol tildado | Tildáselo en su usuario |
