# Mi Token JWT API

> **¿Dónde está en el sistema?:** Menú principal → **Configuración** → **Acceso y Seguridad** → **Mi Token JWT API**  
> **¿Quién lo usa?:** Desarrolladores e Integradores  

---

## 🎯 ¿Qué es y para qué sirve esta pantalla?

Crea una clave para que otro programa se conecte a tu organización:

1. **Generación de credenciales API:** Un token con vencimiento, que vale como tu usuario.

Si nadie te la pidió, no la necesitás.

---

## 🔑 Requisitos para empezar a usarlo

- Tener el permiso **Usuarios** (solapa **Sistema**) en [Permisos por Rol](/user-guide/permisos-por-rol).

---

## 🎨 Botones y Pantallas: ¿Qué es cada cosa?

| Botón / Campo | ¿Dónde está? | ¿Qué hace al tocarlo? |
|---|---|---|
| ⏳ **Cantidad** y **Unidad** | Arriba | Cuánto dura el token: de 5 minutos a 1 año. |
| 🔑 **Generar Token** | Al lado de la duración | Crea un token nuevo. |
| 📋 **Copiar token** | Debajo del token | Copia la clave al portapapeles. |
| 🚫 **Ver / revocar mis tokens** | Debajo del token | Abre tus sesiones para anularlos. |

---

## 📑 Guía Paso a Paso: ¿Cómo se usa?

### Paso 1: Obtener un token API
1. En **Cantidad** y **Unidad**, elegí cuánto dura.
2. Tocá **Generar Token**.
3. Tocá **Copiar token** y pegalo en el programa que te lo pidió.

✅ **Quedó bien si:** ves el token con su fecha en **Vence**.

⚠️ **Ojo:** quien tenga el token puede hacer lo mismo que vos. No lo mandes por chat ni por mail.

### Paso 2: Anular tus tokens
1. Tocá **Ver / revocar mis tokens**.
2. Tocá **Revocar TODAS las sesiones**. Se anulan todos y también se cierra tu sesión en todos los dispositivos.

---

## ⚠️ ¿Qué hacer si algo no sale bien? (Problemas Comunes)

| ¿Qué te pasa? | ¿Por qué puede ser? | ¿Cómo se soluciona? |
|---|---|---|
| La integración da error 401. | El token venció o lo anulaste. | Generá un nuevo token y actualizalo en la aplicación externa. |
