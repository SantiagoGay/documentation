# Sueldos y Jornales

> **¿Dónde está en el sistema?:** Menú principal → **RRHH** → **Sueldos y Jornales**  
> **¿Quién lo usa?:** Administradores, Liquidadores y Gerencia  

---

## 🎯 ¿Qué es y para qué sirve esta pantalla?

Abre el sistema de liquidación de sueldos (rrhh.paxapos.com) con tu sesión ya iniciada:

1. **Acceso directo:** El menú te lleva solo. No hay una pantalla intermedia ni te pide la contraseña.

---

## 🔑 Requisitos para empezar a usarlo

- Tener el permiso **Recursos Humanos** (solapa **Personal**) con `liquidar_sueldos` tildado, en [Permisos por Rol](/user-guide/permisos-por-rol).
- Para ver la previsión de sueldos (paso 2), el permiso **Reportes Premium** (solapa **Reportes**).

---

## 🎨 Botones y Pantallas: ¿Qué es cada cosa?

| Botón / Campo | ¿Dónde está? | ¿Qué hace al tocarlo? |
|---|---|---|
| 🔐 **Sueldos y Jornales** | Menú **RRHH** | Abre la liquidación de sueldos con tu usuario. |
| 📈 **Previsión de Sueldos** | Menú **Reportes** → **Ventas** | Te dice si lo que vas a cobrar hasta fin de mes alcanza para pagar los sueldos. |

---

## 📑 Guía Paso a Paso: ¿Cómo se usa?

### Paso 1: Abrir la plataforma de liquidación
1. Antes, dejá completas las horas del mes en [Reporte Mensual](/user-guide/reporte-mensual-fichaje).
2. En el menú **RRHH**, tocá **Sueldos y Jornales**.

✅ **Quedó bien si:** se abre la página de liquidación sin pedirte la contraseña.

### Paso 2: Ver si alcanza la plata para los sueldos
1. Entrá a **Reportes** → **Ventas** → **Previsión de Sueldos**.
2. Mirá el cartel de color. Los números van de hoy a fin de mes:
   - **COBERTURA POSITIVA:** alcanza, aunque el mes venga flojo.
   - **COBERTURA AJUSTADA:** alcanza si el mes viene normal. Seguilo de cerca.
   - **COBERTURA NEGATIVA:** no alcanza. Prepará la plata con tiempo.
3. En **Margen de cobertura** ves lo que te sobra o te falta.
4. Para probar otro monto, escribilo en **Simular con otra masa salarial** y tocá **Recalcular**.

El total de sueldos sale de tu última liquidación. Si no hay ninguna, se calcula con las horas fichadas.

---

## ⚠️ ¿Qué hacer si algo no sale bien? (Problemas Comunes)

| ¿Qué te pasa? | ¿Por qué puede ser? | ¿Cómo se soluciona? |
|---|---|---|
| No aparece **Sueldos y Jornales** en el menú. | Tu rol no puede liquidar sueldos. | Pedile a quien administra los permisos que tilde `liquidar_sueldos` en tu rol. |
| La previsión dice **SIN DATOS DE SUELDOS**. | No hay liquidaciones cargadas. | Cargalas en **Sueldos y Jornales** o simulá un monto. |
| La previsión muestra un total de sueldos viejo. | Usa la última liquidación. | Simulá con el monto de este mes. |
