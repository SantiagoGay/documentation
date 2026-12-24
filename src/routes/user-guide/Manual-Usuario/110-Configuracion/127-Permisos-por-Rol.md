# Permisos por Rol (Matriz de Seguridad)

> **¿Dónde está en el sistema?:** Menú principal → **Configuración** → **Acceso y Seguridad** → **Permisos por Rol**  
> **¿Quién lo usa?:** El dueño y el encargado  

---

## 🎯 ¿Qué es y para qué sirve esta pantalla?

Acá decidís qué puede ver y hacer cada rol:

1. **Acceso por pantalla:** Qué pantallas del menú ve (ejemplo: *que el mozo no vea la caja*).
2. **Acciones delicadas:** Quién hace descuentos, anula mesas, cierra la caja o ve los montos.

Los roles ya vienen con permisos de fábrica. Entrá solo si querés cambiar algo.

---

## 🔑 Requisitos para empezar a usarlo

- Tener rol **Dueño** o **Encargado**. Otro rol necesita los permisos **Roles** y **Permisos** (con `configurar` tildado), los dos en la solapa **Sistema**.
- Que la persona tenga su rol tildado en [Usuarios del Sistema](/user-guide/usuarios-del-sistema).

---

## 🎨 Botones y Pantallas: ¿Qué es cada cosa?

| Botón / Campo | ¿Dónde está? | ¿Qué hace al tocarlo / cambiarlo? |
|---|---|---|
| 👥 **Seleccione un rol...** | Arriba | Elegís a qué rol le cambiás los permisos. |
| 🗂️ **Solapas** (Ventas, Finanzas, Operaciones, Personal, Reportes, Sistema…) | Debajo del rol | Muestran las funciones de cada tema. |
| 🔘 **Interruptor** | A la izquierda de cada función | Prende o apaga la función entera, con todas sus acciones. |
| 🔽 **Flecha** | A la derecha de cada función | Abre sus permisos uno por uno. |
| ☑️ **Casilla** | Adentro de la función | Da o saca un solo permiso. |
| 💾 **Guardar** | Arriba | Aplica los cambios. No se guarda solo. |
| ↩️ **Defaults** | Arriba | Carga los permisos de fábrica de ese rol. Después hay que **Guardar**. |
| 📄 **Clonar** | Arriba | Copia los permisos de otro rol y reemplaza los que tenía. |
| 🔎 **Por usuario** y **¿Quién puede…?** | Solapas de más arriba | Muestran qué puede cada persona, y quiénes tienen un permiso. |

---

## 📑 Guía Paso a Paso: ¿Cómo se usa?

### Paso 1: Buscar el permiso que hace falta
Todo permiso tiene tres partes: la **solapa**, la **función** y la **casilla**. Encontralas según lo que tengas a mano:

- **Venís de otra página del manual.** «Permiso **Arqueo de Caja** (solapa **Finanzas**)» quiere decir: solapa *Finanzas*, función *Arqueo de Caja*.
- **La pantalla dio un error.** «No tiene permisos para "abrir_arqueo" sobre "Finanzas.arqueo"»: *Finanzas* es la solapa, *arqueo* es la función y `abrir_arqueo` es la casilla.
- **Solo sabés lo que querés permitir.** En **Por usuario**, elegí a la persona y escribí en **Buscar permiso…** (ejemplo: *descuento*). Vas a ver la función y si lo tiene.

La casilla `read` deja entrar y ver. Para cargar, cambiar o borrar hay que tildar también `crear`, `editar` o `eliminar`.

Los que más se piden:

| Que el rol pueda… | Solapa → función | Casilla |
|---|---|---|
| Hacer descuentos | Ventas → Salón | `agregar_descuento` |
| Anular una mesa | Ventas → Salón | `anular_mesa` |
| Confirmar cobros pendientes | Ventas → Cajero | `aprobar_pago` |
| Abrir y cerrar la caja | Finanzas → Arqueo de Caja | `abrir_arqueo` y `cerrar_arqueo` |
| Cargar gastos | Finanzas → Gastos | `cargar_gasto` |
| Ver los montos | Reportes → Números y Montos | El interruptor |

### Paso 2: Dar o sacar el permiso
1. En **Seleccione un rol...**, elegí el rol (ejemplo: *Cajero*).
2. Tocá la solapa del tema y buscá la función.
3. Tocá la flecha para ver sus casillas.
4. Tildá lo que querés permitir, o destildá lo que querés sacar.
5. Tocá **Guardar**, arriba.

✅ **Quedó bien si:** ves «Se guardaron N permisos correctamente».

⚠️ **Ojo:** el interruptor prende todo, también eliminar. Para dar un solo permiso, usá la flecha.

El cambio vale para todos los que tienen ese rol. Si es para una sola persona, creale un [rol](/user-guide/roles) aparte.

### Paso 3: Probar que funciona
1. Entrá a **Por usuario** y elegí a la persona.
2. Escribí el permiso en **Buscar permiso…**: tiene que estar con el tilde verde. Debajo dice qué rol se lo da.
3. Pedile que recargue la página y haga la tarea. No hace falta que cierre la sesión.

✅ **Quedó bien si:** la pantalla aparece en su menú o la acción ya no da error.

### Paso 4: Volver a los permisos de fábrica
1. Elegí el rol y tocá **Defaults**.
2. Tocá **Guardar**.

⚠️ **Ojo:** **Restablecer permisos por defecto** es otra cosa: borra los cambios de todos los roles y no se puede deshacer.

---

## ⚠️ ¿Qué hacer si algo no sale bien? (Problemas Comunes)

| ¿Qué te pasa? | ¿Por qué puede ser? | ¿Cómo se soluciona? |
|---|---|---|
| Un usuario sigue viendo un módulo desmarcado. | No recargó la página, o tiene otro rol que se lo da: los roles se suman. | Que recargue. Si sigue igual, mirá en **Por usuario** qué rol se lo da. |
| Le sacaste todo a un rol y sigue pudiendo. | Un rol sin ningún permiso vuelve a los de fábrica. | Dejale al menos uno, o sacale ese rol a la persona. |
| Le sacaste un permiso al **Dueño** y sigue igual. | El dueño puede todo, siempre. | Dale otro rol a esa persona. |
| Una casilla está tildada y no se puede sacar. | La incluye otro permiso. | Leé **Incluido por** y destildá ese. |
| No encontrás un rol que creaste. | La lista muestra uno solo por cada tipo base. | Entrá desde [Roles](/user-guide/roles), con el botón **Permisos** de su fila. |
| Clonaste y dice «Se clonaron 0 permisos». | El rol de origen usa los de fábrica: no hay nada guardado para copiar. | Elegí el rol de origen, tocá **Guardar** y volvé a clonar. |
