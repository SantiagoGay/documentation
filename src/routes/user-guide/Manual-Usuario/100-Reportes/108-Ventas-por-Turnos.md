# Ventas por Turnos

> **Ubicación en el sistema:** Menú principal → **Reportes** → **Ventas** → **Ventas por Turnos**  
> **Perfil de usuario:** Dueños, encargados y auditores  

---

## ¿Qué es y para qué sirve esta pantalla?

Compara los turnos del local: cuánto vende cada uno, qué día rinde más y a qué horas hay más gente. Sirve para decidir cuánto personal poner y en qué horario hacer una promo.

Manda la hora en que se **abrió** la mesa: una mesa abierta a las 15:50 y cobrada a las 17:00 cuenta en el turno del mediodía.

---

## Requisitos para empezar a usarlo

- Tener el permiso **Reportes Premium** (solapa **Reportes**) en [Permisos por Rol](/user-guide/permisos-por-rol).
- Tener cargados los turnos con su horario en [Turnos](/user-guide/turnos-mesa).

---

## Botones, Filtros y Métricas: ¿Qué es cada cosa?

| Elemento / Campo | Ubicación | Función |
|---|---|---|
| **Desde** / **Hasta** | Encabezado | El período. De entrada muestra los últimos 7 días. |
| **Actualizar** | Encabezado | Aplica las fechas. |
| **Mejor Turno** / **Mejor Día** | Tarjetas | El turno y el día que más venden. |
| **Distribución por Turno** | Gráfico | Qué parte de las ventas hace cada turno. |
| **Mapa de Calor por Hora** | Gráfico | Las horas pico y las horas flojas. |
| **Detalle por Turno y Día** | Tabla | Cada turno con su horario y lo que vendió de lunes a domingo. |

Este reporte no se exporta.

---

## Guía Paso a Paso: ¿Cómo se usa?

### Paso 1: Cargar los turnos por primera vez
1. Si dice **No hay turnos configurados**, tocá **Configurar Turnos**.
2. Cargá cada turno con su horario. El paso a paso está en [Turnos](/user-guide/turnos-mesa).
3. Volvé a este reporte.

### Paso 2: Comparar los turnos
1. Entrá a **Reportes** → **Ventas** → **Ventas por Turnos**.
2. Elegí **Desde** y **Hasta**. Con un mes entero la comparación es más justa.
3. Tocá **Actualizar**.
4. Mirá **Mejor Turno** y **Mejor Día**.
5. En cada turno, compará **Ticket Prom.** y los cubiertos.
6. En **Mapa de Calor por Hora**, buscá las horas flojas y las horas pico.

⚠️ **Ojo:** no lo uses para el total del día. Si un turno termina a las 16 y otro empieza a las 16, lo abierto entre 16:00 y 16:59 suma en los dos. Para el total, usá el [Tablero General](/user-guide/resumen-general).

---

## Consejos de Gestión y Buenas Prácticas

- **Madrugada:** si algunos días cerrás más tarde, hacé que el turno de la noche llegue hasta esa hora. Un turno puede cruzar la medianoche.

---

## ¿Qué hacer si algo no sale bien? (Problemas Comunes)

| Situación | Causa Posible | Solución |
|---|---|---|
| La suma de los turnos supera la venta del día. | La hora del límite cuenta en los dos turnos. | Usá el [Tablero General](/user-guide/resumen-general) para el total. |
| Faltan ventas. | Hay mesas abiertas fuera del horario de todos los turnos. | Revisá en [Turnos](/user-guide/turnos-mesa) que cubran todo el horario. |
| Los cubiertos dan en cero. | No se cargan al abrir la mesa. | Hacé que siempre se pidan: [Config Avanzada](/user-guide/config-avanzada). |
