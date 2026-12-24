# Reporte Mensual de Fichaje

> **¿Dónde está en el sistema?:** Menú principal → **RRHH** → **Reporte Mensual**  
> **¿Quién lo usa?:** Recursos Humanos, Liquidadores de Sueldos y Gerentes  

---

## 🎯 ¿Qué es y para qué sirve esta pantalla?

Muestra las horas que trabajó cada empleado en el mes, con llegadas tarde y horas extras:

1. **Base para pagar los sueldos:** Horas fichadas contra las que le tocaban.
2. **Planilla para el contador:** Se descarga en Excel.

---

## 🔑 Requisitos para empezar a usarlo

- Tener los permisos **Fichaje** (con `editar_fichada` tildado) y **Recursos Humanos** (solapa **Personal**) en [Permisos por Rol](/user-guide/permisos-por-rol).

---

## 🎨 Botones y Filtros: ¿Qué es cada cosa?

| Botón / Filtro | ¿Dónde está? | ¿Qué hace al tocarlo? |
|---|---|---|
| 📅 **Mes anterior / Mes siguiente** | A los costados del título | Cambia el mes. |
| 🔎 **Turnos** y **Departamentos** | Encabezado | Filtran la lista. |
| 📊 **Descargar Excel** | Esquina superior | Descarga la planilla del mes. |
| 🕵️ **Auditoría Editados** | Esquina superior | Muestra las marcas corregidas a mano. |
| **Hs esperadas** | Columna | Las que le tocaban, según sus horas semanales. En el mes en curso, hasta hoy. |
| **Hs Trabajadas** y **Dif.** | Columnas | Las que fichó, y la diferencia con las esperadas. |
| **Sin Egreso** | Columna | Días en los que no marcó la salida. |
| **Puntual**, **Tarde**, **Temprano** | Columnas | Cómo llegó, según la hora y la tolerancia de su turno. |

---

## 📑 Guía Paso a Paso: ¿Cómo se usa?

### Paso 1: Generar el informe mensual de horas
1. Elegí el mes con los botones de los costados.
2. Mirá la columna **Sin Egreso**: tiene que estar en 0 para todos.
3. Si hay alguno, completalo en [Registro Diario](/user-guide/registro-diario-fichaje).
4. Tocá **Descargar Excel**.

✅ **Quedó bien si:** **Sin Egreso** está en 0 y **Hs Trabajadas** coincide con lo que sabés del mes.

⚠️ **Ojo:** un día sin salida suma cero horas. Si descargás antes de completarlo, esa persona cobra de menos.

---

## ⚠️ ¿Qué hacer si algo no sale bien? (Problemas Comunes)

| ¿Qué te pasa? | ¿Por qué puede ser? | ¿Cómo se soluciona? |
|---|---|---|
| Un empleado figura con menos horas de las reales. | Faltan marcaciones de salida en algunos días del mes. | Revisá el **Registro Diario** y completá las marcas faltantes antes de descargar. |
| Muchísimas horas en un día. | Le marcaron la salida un día después. | Corregí esa hora en **Registro Diario**. |
| **Tarde** y **Puntual** están en 0. | No tiene turno asignado. | Asignáselo en su ficha de [Empleados](/user-guide/empleados). |
| **Dif.** muestra un guion. | No tiene horas semanales cargadas. | Cargalas en su ficha. |
