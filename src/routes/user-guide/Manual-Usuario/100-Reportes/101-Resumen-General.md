# Resumen General de Ventas

> **Ubicación en el sistema:** Menú principal → **Reportes** → **General** → **Tablero General**  
> **Perfil de usuario:** Dueños, encargados y auditores  

---

## ¿Qué es y para qué sirve esta pantalla?

Hoy se llama **Tablero General**. Te dice si ganaste o perdiste en las fechas que elijas, cuánta plata entró y cuánta salió.

1. **Ganancia o pérdida:** ventas menos gastos. Una venta cuenta el día en que se abrió la mesa y un gasto, el día de su factura, estén pagados o no.
2. **Movimiento de plata:** cobros menos pagos.

### ¿Qué reporte miro para cada pregunta?

| Quiero saber… | Entrá a Reportes → |
|---|---|
| Si gané o perdí en unas fechas | **Tablero General** |
| El resultado de un mes, para el contador | **Entradas y Salidas** |
| Cómo viene un mes contra otro | [Evolución Mensual](/user-guide/reporte-anual) |
| Cómo cerró la semana, contra la anterior | **Informe Semanal** |
| Cuánto me pagaron con cada medio | [Ventas x Tipos de Cobro](/user-guide/ventas-por-tipo-de-pago) |
| Cuánto vendió cada mozo | [Ventas x Mozo](/user-guide/ventas-por-mozo) |
| Qué producto se vende más | [Productos más vendidos](/user-guide/productos-mas-vendidos) |
| Qué turno rinde más | [Ventas por Turnos](/user-guide/ventas-por-turnos) |
| Cuánto me deja cada producto | [Rentabilidad de Productos](/user-guide/rentabilidad-subproductos) |

---

## Requisitos para empezar a usarlo

- Tener el permiso **Reportes Básicos** (solapa **Reportes**) en [Permisos por Rol](/user-guide/permisos-por-rol).
- Tener los gastos cargados: sin ellos, la ganancia es igual a las ventas.

---

## Botones, Filtros y Métricas: ¿Qué es cada cosa?

| Elemento / Campo | Ubicación | Función |
|---|---|---|
| **Desde** / **Hasta** | Rango de Fechas | Fechas a mirar. De entrada muestra los últimos 7 días. |
| **Actualizar Datos** | Rango de Fechas | Aplica las fechas. |
| **Saldo Operativo** | Tarjetas | Ventas menos gastos: tu ganancia. |
| **Flujo de Caja** | Tarjetas | Cobros menos pagos: la plata que entró y salió. |
| **Situación IVA** | Tarjetas | Si te queda IVA **A PAGAR** o **SALDO A FAVOR**. |
| **Contribución Marginal** | Tarjetas | Lo que queda después de los costos variables. |
| **Exportar** | Arriba | Baja una planilla CSV. Los importes con centavos pueden quedar partidos en dos columnas. |

---

## Guía Paso a Paso: ¿Cómo se usa?

### Paso 1: Seleccionar el período de consulta
1. Entrá a **Reportes** → **General** → **Tablero General**.
2. Elegí las fechas en **Desde** y **Hasta**.
3. Tocá **Actualizar Datos**.

✅ **Quedó bien si:** la frase de arriba nombra la cantidad de días que elegiste.

### Paso 2: Leer el resultado
1. Leé la frase de arriba: dice cuánto ganó o perdió el negocio.
2. Mirá **Saldo Operativo** para la ganancia y **Flujo de Caja** para la plata.

### Paso 3: Pasarle el mes al contador
1. Entrá a **Reportes** → **General** → **Entradas y Salidas**.
2. Elegí el **Mes** y tocá **Ver**.
3. Mirá **Neto devengado (Ventas − Gastos)** (la ganancia) y **Neto de caja (Cobros − Pagos)** (la plata).
4. Tocá **Excel** para bajarlo.

Las facturas y el Libro IVA se bajan desde [Tickets Fiscales](/user-guide/tickets-fiscales).

### Paso 4: Revisar la semana que terminó
1. Entrá a **Reportes** → **Planificación** → **Informe Semanal**: abre la semana anterior.
2. Mirá el porcentaje de cada número: es la diferencia contra la semana previa.
3. Revisá **Anuladas** y **Descuentos**. Si subieron, preguntá por qué.

---

## Consejos de Gestión y Buenas Prácticas

### Por qué dos reportes pueden no dar igual

Miden cosas distintas, así que no siempre es un error:

| Número | Qué suma | De qué día |
|---|---|---|
| **Ventas** | El total de las mesas, **estén cobradas o no** | Del día en que se **abrió** la mesa |
| **Cobros** | La plata que entró, con todos los medios | Del momento del cobro |
| **Caja** | Solo efectivo | Del turno: desde que se abre hasta que se cierra |

- **Hora de corte:** el día no termina a las 00:00. En un restaurante, de fábrica, termina a las 6: una mesa abierta a la 1 cuenta para el día anterior. Se cambia en [Config Avanzada](/user-guide/config-avanzada).
- **Medianoche:** [Ventas x Tipos de Cobro](/user-guide/ventas-por-tipo-de-pago) sí corta a las 00:00. Una mesa abierta a las 23:30 y cobrada a las 00:30 es venta de ayer y cobro de hoy.
- **Mesas sin checkout:** la plata ya está en la caja, pero la mesa no suma en «Cobrado hoy» del inicio hasta tocar **Checkout**.

---

## ¿Qué hacer si algo no sale bien? (Problemas Comunes)

| Situación | Causa Posible | Solución |
|---|---|---|
| La ganancia es muy alta. | Faltan gastos o tienen otra fecha de factura. | Revisalos en [Historial de Gastos](/user-guide/historial-de-gastos). |
| Ventas da más que Cobros. | Hay mesas abiertas o cerradas sin cobrar. | Cobralas o anulalas en el [Salón](/user-guide/salon-de-ventas). |
| Los totales no coinciden con la caja. | La caja espera solo efectivo. | Compará como dice [Ventas por Tipo de Pago](/user-guide/ventas-por-tipo-de-pago) y mirá [Arqueos de Caja](/user-guide/arqueos-de-caja). |
| No aparece la Contribución Marginal. | Los gastos no dicen si son fijos o variables. | Marcalo en [Clasificación de Gastos](/user-guide/clasificacion-de-gastos). |
| Ves menos ventas de las que hay. | Tu usuario ve solo sus locales. | Pedí que te asignen los que faltan. |
