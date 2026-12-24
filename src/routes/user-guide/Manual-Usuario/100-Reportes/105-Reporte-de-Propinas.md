# Reporte de Propinas

> **Ubicación en el sistema:** Menú principal → **Reportes** → **Ventas** → **Propinas**  
> **Perfil de usuario:** Dueños, encargados y mozos (cada mozo ve solo las suyas)  

---

## ¿Qué es y para qué sirve esta pantalla?

Muestra cuánta propina juntó cada mozo y por qué medio, para repartirla sin discusiones. La propina no es parte de la venta: no suma en los reportes de ventas.

---

## Requisitos para empezar a usarlo

- Tener el permiso **Propinas** (solapa **Ventas**) en [Permisos por Rol](/user-guide/permisos-por-rol). Para ver las de todos hace falta además la acción **administrar**.
- Que el medio de cobro tenga tildado **Propinas** en [Tipos de Pago](/user-guide/tipos-de-pago) → **Más opciones**.
- Que tu organización tenga activo el módulo de propinas (lo activa soporte) y que la propina se cargue en el bloque **Propina** de la mesa ya cerrada.

---

## Botones, Filtros y Métricas: ¿Qué es cada cosa?

| Elemento / Columna | Ubicación | Función |
|---|---|---|
| **Fecha Desde** / **Fecha Hasta** | Encabezado | El período a repartir. |
| **Filtrar** | Encabezado | Aplica las fechas. |
| **Total Propinas** | Tarjeta | La suma de todo el período. |
| **Por mozo** | Tabla | El total de cada mozo, con una columna por cada medio de cobro. |
| **Día** | Tabla de abajo | El mismo detalle, día por día. |

---

## Guía Paso a Paso: ¿Cómo se usa?

### Paso 1: Consultar las propinas de un período
1. Entrá a **Reportes** → **Ventas** → **Propinas**.
2. Elegí **Fecha Desde** y **Fecha Hasta**.
3. Tocá **Filtrar**.
4. En **Por mozo**, leé el total de cada uno.

✅ **Quedó bien si:** **Total Propinas** es la suma de la tabla **Por mozo**.

⚠️ **Ojo:** si no ponés fechas, suma todas las propinas de la historia. Elegilas siempre antes de pagar.

### Paso 2: Repartir la plata
1. Si cada mozo se lleva lo suyo, usá el total de su fila. Si van a un pozo común, usá **Total Propinas**.
2. Si pagás en efectivo desde la caja propinas que entraron con tarjeta o QR, cargá un **Retiro** en el [arqueo](/user-guide/arqueos-de-caja). Si no, la caja va a dar faltante.

---

## Consejos de Gestión y Buenas Prácticas

- **Propinas en efectivo:** sacalas del cajón antes de contar la caja. Si quedan adentro, la caja da sobrante.
- **Reparto frecuente:** pagalas al cierre de cada turno o jornada, con las fechas de ese día.

---

## ¿Qué hacer si algo no sale bien? (Problemas Comunes)

| Situación | Causa Posible | Solución |
|---|---|---|
| Un mozo ve solo sus propinas. | Es así salvo que pueda administrar propinas. | Dale la acción **administrar** si reparte las de todos. |
| Falta un medio de cobro. | Ese medio no está marcado para propinas. | Tildá **Propinas** en [Tipos de Pago](/user-guide/tipos-de-pago) → **Más opciones**. |
| Una propina no aparece. | Se cobró sumada a la mesa en vez de cargarse como propina. | Cargala siempre en el bloque **Propina** de la mesa. |
| La caja no coincide por las propinas. | La propina no es parte de la venta. | Mirá los consejos de arriba. |
