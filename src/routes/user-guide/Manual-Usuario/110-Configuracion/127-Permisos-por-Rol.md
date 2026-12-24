# Permisos por Rol

Acá cambiás qué puede hacer cada rol: quién cobra, quién hace descuentos, quién ve los montos.

> [!DONDE] Configuración › Acceso y Seguridad › **Permisos por Rol**

La usan el dueño y el encargado. Los roles ya vienen con permisos: entrá solo si querés cambiar algo.

## Cambiar lo que puede un rol

1. En **Seleccione un rol...**, elegí el rol.
2. Tocá la solapa del tema: **Ventas**, **Finanzas**, **Reportes**.
3. Buscá la función y tocá la flecha para ver sus permisos.
4. Tildá o destildá lo que necesites.
5. Tocá **Guardar**, arriba.

> [!LISTO] aparece «Se guardaron N permisos correctamente».

No se guarda solo. Si salís sin tocar **Guardar**, el cambio se pierde.

> [!OJO] El interruptor grande de una función prende todo, también eliminar. Para dar un solo permiso, usá la flecha.

## Los cambios más pedidos

| Que el rol pueda… | Solapa › función | Tildá |
|---|---|---|
| Hacer descuentos | Ventas › Salón | `agregar_descuento` |
| Anular una mesa | Ventas › Salón | `anular_mesa` |
| Confirmar cobros pendientes | Ventas › Cajero | `aprobar_pago` |
| Abrir y cerrar caja | Finanzas › Arqueo de Caja | `abrir_arqueo` y `cerrar_arqueo` |
| Ver los montos | Reportes › Números y Montos | El interruptor |

## Copiar los permisos de otro rol

1. Elegí el rol que querés cambiar.
2. Tocá **Clonar** y elegí de cuál copiar.
3. Tocá **Clonar** otra vez.

Se aplica en el momento y reemplaza todo lo que tenía ese rol.

## Ver qué puede hacer una persona

- **Por usuario:** elegís a alguien y ves qué puede y por qué.
- **¿Quién puede…?:** elegís un permiso y ves quiénes lo tienen.

## Volver a los permisos de fábrica

Elegí el rol, tocá **Defaults** y después **Guardar**.

> [!OJO] **Restablecer permisos por defecto** es otra cosa: borra los cambios de todos los roles y no se puede deshacer.

## Si algo no da

| Qué ves | Por qué pasa | Qué hacer |
|---|---|---|
| Le saqué todo a un rol y sigue pudiendo | Un rol vacío vuelve a los permisos de fábrica | Dejale al menos un permiso, o quitá a la persona |
| Le saqué un permiso al Dueño y sigue igual | El dueño puede todo siempre | Dale otro rol a esa persona |
| Un permiso está tildado y no se puede sacar | Lo incluye otro permiso | Leé **Incluido por** y destildá ese |
