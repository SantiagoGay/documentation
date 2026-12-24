# Roles del Sistema

> **¿Dónde está en el sistema?:** Menú principal → **Configuración** → **Acceso y Seguridad** → **Roles**  
> **¿Quién lo usa?:** Administradores  

---

## 🎯 ¿Qué es y para qué sirve esta pantalla?

Un rol es una lista de permisos con nombre. Se lo das a cada persona y define qué ve y qué puede tocar:

1. **Definición de roles:** Ya vienen creados. En la mayoría de los locales no hace falta cambiar nada.

| Rol | Puede | No puede |
|---|---|---|
| **Dueño** | Todo, siempre. | |
| **Encargado** | Casi todo: anular, corregir cobros, ver montos, crear usuarios. | Crear otro dueño. |
| **Cajero** | Vender, cobrar, facturar, abrir y cerrar su caja. | Anular mesas, ver reportes de ventas. |
| **Mozo** | Abrir y cerrar mesas, tomar pedidos. | Confirmar cobros, hacer descuentos. |
| **Cocinero** | Mover los pedidos en la cocina, pedir mercadería. | Ver el salón o la caja. |
| **Auditor** | Ver reportes, cajas y montos. También autoriza pagos. | Vender, cobrar. |

Según el tipo de local, el Encargado puede figurar como *Administrador* y el Mozo como *Vendedor*.

---

## 🔑 Requisitos para empezar a usarlo

- Tener el permiso **Roles** (solapa **Sistema**) en [Permisos por Rol](/user-guide/permisos-por-rol).

---

## 🎨 Botones y Pantallas: ¿Qué es cada cosa?

| Botón / Campo | ¿Dónde está? | ¿Qué hace al tocarlo? |
|---|---|---|
| ➕ **Crear rol** | Esquina superior | Registra un rol nuevo. |
| ✅ **Permisos** | En la fila | Abre los permisos de ese rol. |
| ✏️ **Lápiz** y 🗑️ **tacho** | En la fila | Cambian el nombre o eliminan el rol. |

---

## 📑 Guía Paso a Paso: ¿Cómo se usa?

### Paso 1: Crear un nuevo rol
1. Tocá **Crear rol**.
2. En **Nombre visible**, escribí cómo lo vas a llamar (ejemplo: *Cajero del turno mañana*).
3. En **Tipo base**, elegí el que más se parece. De ahí salen los permisos iniciales.
4. Tocá **Crear y configurar permisos**.
5. Ajustá los [permisos](/user-guide/permisos-por-rol) y tocá **Guardar**.

✅ **Quedó bien si:** el rol aparece en la lista y lo podés tildar en un [usuario](/user-guide/usuarios-del-sistema).

### Paso 2: Eliminar un rol
1. Pasá a otro rol a quienes lo tienen, en [Usuarios con PIN](/user-guide/usuarios-con-pin) y en [Usuarios del Sistema](/user-guide/usuarios-del-sistema).
2. Tocá el tacho del rol y confirmá.

⚠️ **Ojo:** eliminar un rol borra también todos los usuarios con PIN que lo tengan, sin avisarte.

---

## ⚠️ ¿Qué hacer si algo no sale bien? (Problemas Comunes)

| ¿Qué te pasa? | ¿Por qué puede ser? | ¿Cómo se soluciona? |
|---|---|---|
| La lista dice «Sin permisos asignados». | El rol usa los permisos de fábrica. | Nada: funciona normal. |
| Una persona no puede hacer nada. | No tiene ningún rol tildado. | Tildáselo en [Usuarios del Sistema](/user-guide/usuarios-del-sistema). |
