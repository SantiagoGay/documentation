# Ventas por Mozo

> **Ubicación en el sistema:** Menú principal → **Reportes** → **Ventas** → **Ventas x Mozo**  
> **Perfil de usuario:** Dueños, encargados y auditores  

---

## ¿Qué es y para qué sirve esta pantalla?

Muestra cuánto vendió cada mozo, con su ticket promedio, sus cubiertos y los descuentos que hizo. Si en tu local se dice «Vendedor» o «Cajero», la entrada del menú lleva ese nombre.

«Facturado» acá quiere decir vendido: suma también mesas abiertas y ventas sin factura.

---

## Requisitos para empezar a usarlo

- Tener el permiso **Reportes Básicos** (solapa **Reportes**) en [Permisos por Rol](/user-guide/permisos-por-rol).
- Que cada mesa se abra con su mozo desde el [Salón de Ventas](/user-guide/salon-de-ventas). Los mozos se cargan en [Mozos](/user-guide/mozos).

---

## Botones, Filtros y Métricas: ¿Qué es cada cosa?

| Elemento / Columna | Ubicación | Función |
|---|---|---|
| **Fechas** y **Aceptar** | Encabezado | Eligen el período. De entrada muestra los últimos 7 días. |
| **Total Facturado** | Tarjetas | Lo que vendieron todos juntos. |
| **Ticket Promedio** | Tarjetas | Promedio de venta por mesa. |
| **Promedio por Cubierto** | Tarjetas | Promedio de venta por persona. |
| **Descuentos Aplicados** | Tarjetas | Cuánto se descontó. |
| **Ranking de Mozos** | Gráfico | Los mozos ordenados por lo que vendieron. |
| **Detalle por Mozo y Fecha** | Tabla | Mesas, cubiertos, total y descuentos de cada mozo, día por día. |

---

## Guía Paso a Paso: ¿Cómo se usa?

### Paso 1: Consultar el rendimiento por período
1. Entrá a **Reportes** → **Ventas** → **Ventas x Mozo**.
2. Elegí las fechas y tocá **Aceptar**.
3. Mirá el **Ranking de Mozos**.
4. Para el día por día, bajá a **Detalle por Mozo y Fecha**.

✅ **Quedó bien si:** arriba figuran las fechas que elegiste y cada mozo aparece con su total.

### Paso 2: Comparar a los mozos
1. Compará **Ticket Promedio** y **Promedio por Cubierto**: no dependen de cuántas mesas atendió cada uno.
2. Mirá los descuentos de cada uno. Si uno se destaca, revisá sus mesas en [Histórico de Mesas](/user-guide/historico-de-mesas).

Si pagás comisión, calculala aparte con el total de cada mozo: el reporte no la calcula ni se exporta.

---

## Consejos de Gestión y Buenas Prácticas

- **Cambio de mozo:** si un mozo toma la mesa de otro, cambiá el mozo de la mesa desde el salón. La venta va al mozo de la mesa, no a quien cobró.

---

## ¿Qué hacer si algo no sale bien? (Problemas Comunes)

| Situación | Causa Posible | Solución |
|---|---|---|
| Un mozo tiene ventas de otro, o le faltan. | La mesa se abrió con otro mozo. | Cambiá el mozo de la mesa desde el salón. |
| El promedio por cubierto da raro. | Se abrieron mesas sin cargar los cubiertos. | Hacé que siempre se pidan: [Config Avanzada](/user-guide/config-avanzada). |
| Figuran mozos que ya no trabajan. | Vendieron en las fechas que elegiste. | Es correcto. Para que no aparezcan en el salón, desactivalos en [Mozos](/user-guide/mozos). |
