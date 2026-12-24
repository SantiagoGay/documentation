# Turnos de Mesa

> **¿Dónde está en el sistema?:** Menú principal → **Configuración** → **Tablas del Sistema** → **Turnos**  
> **¿Quién lo usa?:** Encargados de Salón y Administradores  

---

## 🎯 ¿Qué es y para qué sirve esta pantalla?

Son las franjas del día del local (ejemplo: *Almuerzo de 12 a 16, Cena de 20 a 1*):

1. **Franjas operativas:** Con ellas se arma el reporte [Ventas por Turnos](/user-guide/ventas-por-turnos).

No abren ni cierran nada. Los horarios del personal están en [Turnos y Horarios](/user-guide/turnos-y-horarios-fichaje).

---

## 🔑 Requisitos para empezar a usarlo

- Tener el permiso **Organizador** (solapa **Sistema**) con `gestionar` tildado, en [Permisos por Rol](/user-guide/permisos-por-rol).

---

## 🎨 Botones y Pantallas: ¿Qué es cada cosa?

| Botón / Campo | ¿Dónde está? | ¿Qué hace al tocarlo? |
|---|---|---|
| ➕ **Nuevo Turno** | Esquina superior | Crea una franja. |
| ⏰ **Hora inicio** y **Hora fin** | Formulario | Horas enteras, de 0 a 23. Puede cruzar la medianoche. |

---

## 📑 Guía Paso a Paso: ¿Cómo se usa?

### Paso 1: Configurar franja de servicio
1. Tocá **Nuevo Turno**.
2. Escribí el nombre.
3. Poné la **Hora inicio** y la **Hora fin**.
4. Tocá **Guardar Turno**.

✅ **Quedó bien si:** el turno aparece en la línea de tiempo, en su franja.

⚠️ **Ojo:** el reporte cuenta la última hora completa: un turno de 12 a 16 llega hasta las 16:59. Empezá el siguiente a las 17, o esas ventas se cuentan dos veces.

---

## ⚠️ ¿Qué hacer si algo no sale bien? (Problemas Comunes)

| ¿Qué te pasa? | ¿Por qué puede ser? | ¿Cómo se soluciona? |
|---|---|---|
| Las mesas abiertas a la tarde no figuran en ningún turno. | Hay horas sin cubrir entre el Almuerzo y la Cena. | Estirá uno de los turnos. |
| «Este turno se solapa con otro turno existente». | Las horas se pisan. | Cambiá el inicio o el fin. |
| La suma de los turnos da más que las ventas. | Un turno empieza a la hora en que termina otro. | Dejá una hora de diferencia. |
