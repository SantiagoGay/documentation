# Proyección de Ventas

> **Ubicación en el sistema:** Menú principal → **Reportes** → **Ventas** → **Proyección de Ventas**  
> **Perfil de usuario:** Dueños, encargados y auditores  

---

## ¿Qué es y para qué sirve esta pantalla?

Te dice cuánto vas a vender en los próximos 90 días y cuánto necesitás vender para no perder plata. Se calcula sola con tu historial, los días de la semana y las fechas especiales: no hay nada que cargar.

Con ese pronóstico podés armar los turnos del personal en la **Planificación Semanal** (Paso 3).

---

## Requisitos para empezar a usarlo

- Tener el permiso **Reportes Premium** (solapa **Reportes**) en [Permisos por Rol](/user-guide/permisos-por-rol).
- Para la Planificación Semanal, el permiso **Reportes Básicos** y, para cambiar algo, **Organizador Semanal** (solapa **Operaciones**).

---

## Botones, Filtros y Métricas: ¿Qué es cada cosa?

| Elemento / Campo | Ubicación | Función |
|---|---|---|
| **Venta esperada** | Tarjetas | Lo que se calcula que vas a vender. |
| **Cobranza esperada** | Tarjetas | La plata que se calcula que va a entrar. Cuenta solo cobros aprobados. |
| **Confianza** | Tarjetas | Cuánto creerle: con poca historia, el número es apenas una guía. |
| **Punto de equilibrio (mensual)** | Arriba | Cuánto tenés que vender por mes para no perder. |
| **P10** | Detalle diario | El caso prudente. Usalo para decidir gastos. |
| **P50** | Detalle diario | El más probable. Usalo si vas a mirar uno solo. |
| **P90** | Detalle diario | El optimista. Usalo para calcular stock y personal en un pico. |
| **Resumen por mes** / **Resumen por semana** | Tablas | El pronóstico agrupado. |

---

## Guía Paso a Paso: ¿Cómo se usa?

### Paso 1: Ver cuánto vas a vender
1. Entrá a **Reportes** → **Ventas** → **Proyección de Ventas**.
2. Mirá **Venta esperada** y **Cobranza esperada**.
3. Fijate en **Confianza**.
4. Bajá a **Resumen por mes** o **Resumen por semana** para ver el detalle.

### Paso 2: Saber cuánto tenés que vender para no perder
1. Entrá a [Clasificación de Gastos](/user-guide/clasificacion-de-gastos).
2. Marcá cada clasificación como costo fijo o variable.
3. Volvé y mirá **Punto de equilibrio (mensual)**.

✅ **Quedó bien si:** al lado del número dice **SUPERA EL EQUILIBRIO** o **DEBAJO DEL EQUILIBRIO**.

### Paso 3: Armar la semana del personal
1. Entrá a **Reportes** → **Planificación** → **Planificación Semanal**.
2. Tocá **Generar / Actualizar Programación** y aceptá.
3. Revisá las siete columnas: arriba, el pronóstico de ventas; abajo, quién trabaja cada día.
4. Para cambiar a alguien, tocalo en ese día, elegí el **Estado** (trabaja, franco, licencia, feriado o extra) y el **Turno**, y tocá **Guardar**.

Los horarios salen de [Turnos y Horarios](/user-guide/turnos-y-horarios-fichaje). Si volvés a generar, tus cambios a mano se conservan.

---

## Consejos de Gestión y Buenas Prácticas

- **Sueldos:** para saber si la cobranza alcanza hasta fin de mes, mirá **Previsión de Sueldos**, en el mismo grupo del menú.

---

## ¿Qué hacer si algo no sale bien? (Problemas Comunes)

| Situación | Causa Posible | Solución |
|---|---|---|
| Pide marcar los costos como fijos o variables. | Las clasificaciones no tienen ese dato. | Seguí el Paso 2. |
| Dice que el punto de equilibrio es indefinido. | No hubo ventas en 30 días, o los costos variables superan las ventas. | Revisá la clasificación de los gastos. |
| La cobranza esperada es muy baja. | Hay cobros sin aprobar. | Aprobalos en [Transacciones de Cobro](/user-guide/transacciones-de-cobro). |
| En la planificación, alguien que trabaja figura de franco. | No tiene turno para ese día. | Asignale uno en [Turnos y Horarios](/user-guide/turnos-y-horarios-fichaje) y volvé a generar. |
| No podés pasar a otra semana. | La planificación muestra siempre la semana actual. | Para la anterior, usá el [Informe Semanal](/user-guide/resumen-general). |
