# Usuarios del Sistema

> **¿Dónde está en el sistema?:** Menú principal → **Configuración** → **Acceso y Seguridad** → **Usuarios del Sistema**  
> **¿Quién lo usa?:** El dueño y el encargado  

---

## 🎯 ¿Qué es y para qué sirve esta pantalla?

Son las cuentas de quienes entran con mail y contraseña:

1. **Gestión de accesos:** Qué puede hacer cada uno (rol), con qué caja cobra y qué mozos ve.

Usá un usuario por persona: así sabés quién cobró y quién anuló.

---

## 🔑 Requisitos para empezar a usarlo

- Tener rol **Dueño** o **Encargado**. Con el permiso **Usuarios** (solapa **Sistema**) de [Permisos por Rol](/user-guide/permisos-por-rol), otro rol ve la lista pero no puede crear ni cambiar.

---

## 🎨 Botones y Pantallas: ¿Qué es cada cosa?

| Botón / Campo | ¿Dónde está? | ¿Qué hace al tocarlo? |
|---|---|---|
| ➕ **Crear usuario nuevo** | Esquina superior | Abre el formulario de una persona nueva. |
| 🔗 **Vincular usuario existente** | Esquina superior | Suma a alguien que ya tiene cuenta en el sistema. |
| 🛡️ **Roles** | Formulario | Qué puede hacer. Sin ninguno, no puede hacer nada. |
| 💵 **Cajas** | Formulario | Con qué caja cobra. Sin caja, sus cobros quedan pendientes. |
| 🧑‍🍳 **Mozos** | Formulario | Qué mozos ve. Sin ninguno, no puede abrir mesas. |
| 🏷️ **Centros de Costo** | Formulario | Qué compras y ventas ve. Sin ninguno, le faltan ventas y reservas en las listas. |
| ❌ **Quitar de mi organización** | En la fila | Le saca el acceso a alguien que se fue. |

---

## 📑 Guía Paso a Paso: ¿Cómo se usa?

### Paso 1: Crear un usuario para un empleado
1. Tocá **Crear usuario nuevo**.
2. Completá **Nombre de Usuario**, **Correo** y la **Contraseña**, dos veces.
3. Tildá su **Rol** (ejemplo: *Cajero*), su **Caja**, sus **Mozos** y su **Centro de Costo**. Un cajero necesita los cuatro.
4. Tocá **Registrar nuevo usuario**.

✅ **Quedó bien si:** aparece en la lista con su rol al lado del nombre.

⚠️ **Ojo:** en [Listado de Cajas](/user-guide/listado-de-cajas), su caja tiene que tener tildado **Computa Ingresos**. Si no, no la abre desde el salón.

### Paso 2: Comprobar que puede vender
1. Entrá con ese usuario en otro dispositivo y abrí el salón: tienen que estar sus mozos.
2. Abrí su caja y cobrá una venta de prueba.
3. Anulá esa venta con tu usuario, antes de cerrar la caja.

✅ **Quedó bien si:** el cobro queda aprobado, no pendiente, y suma en su caja.

### Paso 3: Agregar a alguien que ya tiene cuenta
1. Tocá **Vincular usuario existente** y escribí su mail completo.
2. Elegí el rol y tocá **Vincular a mi organización**.
3. En la lista, tocá el lápiz y tildá sus cajas, mozos y centros de costo.

---

## ⚠️ ¿Qué hacer si algo no sale bien? (Problemas Comunes)

| ¿Qué te pasa? | ¿Por qué puede ser? | ¿Cómo se soluciona? |
|---|---|---|
| El usuario no puede ingresar. | Olvidó la contraseña. Desde acá no se cambia. | Que toque **Olvidé la contraseña** al entrar. Mirá [Recuperar contraseña](/user-guide/recuperar-contrasena). |
| «Este correo ya se encuentra en uso». | Ya tiene cuenta en el sistema. | Usá **Vincular usuario existente**. |
| «No tenés mozos asignados». | Su usuario no tiene ningún mozo tildado. | Tocá el lápiz, tildá los **Mozos** y tocá **Guardar cambios**. |
| El dueño ve un solo mozo. | Tiene ese tildado, y entonces ve solo ese. | Destildale todos los mozos. |
