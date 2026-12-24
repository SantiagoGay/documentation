# Rentabilidad de Subproductos y Recetas

> **Ubicación en el sistema:** Menú principal → **Reportes** → **Rentabilidad** → **Rentabilidad de Productos** o **Rentabilidad de Subproductos**  
> **Perfil de usuario:** Dueños, encargados y auditores  

---

## ¿Qué es y para qué sirve esta pantalla?

Son dos pantallas:

1. **Rentabilidad de Productos:** cuánto te deja cada producto que vendés, comparando su precio con lo que cuesta hacerlo.
2. **Rentabilidad de Subproductos:** cuánto te cuesta lo que preparás para usar en otros productos, como una salsa o una masa.

Se calculan solas al abrirlas, con los precios de hoy: no hay fechas ni botón para recalcular.

---

## Requisitos para empezar a usarlo

- Tener el permiso **Reportes Premium** (solapa **Reportes**) en [Permisos por Rol](/user-guide/permisos-por-rol) y el módulo de stock o el de compras activo.
- Tener cargadas las [Recetas](/user-guide/recetas), los [Subproductos Elaborados](/user-guide/subproductos-elaborados) y el precio de compra de cada ingrediente.

---

## Botones, Filtros y Métricas: ¿Qué es cada cosa?

| Elemento / Campo | Ubicación | Función |
|---|---|---|
| **Producto** | Tabla | Tocá el nombre para abrirlo. |
| **Costo Sin Imp.** | Tabla | Lo que cuesta hacerlo, sin impuestos. |
| **PDV Sin Imp.** | Tabla | El precio de venta, sin impuestos. |
| **PDV Con Imp.** | Tabla | El precio que paga el cliente. |
| **Beneficio** | Tabla | Lo que te queda. |
| **Rentabilidad (Sobre PDV Bruto)** | Tabla | Ese beneficio, en porcentaje del precio. |
| **descargar excel** | Arriba | Baja la tabla. |

Si tenés varias listas de precios, hay un grupo de columnas por cada una.

---

## Guía Paso a Paso: ¿Cómo se usa?

### Paso 1: Encontrar los productos que no rinden
1. Entrá a **Reportes** → **Rentabilidad** → **Rentabilidad de Productos**.
2. Buscá los que tienen la **Rentabilidad** más baja. Con **descargar excel** los podés ordenar en una planilla.

⚠️ **Ojo:** si un aviso dice **Hay N productos vendibles sin receta**, en esos el costo no está completo y la ganancia parece más alta. Cargales la receta primero.

### Paso 2: Corregir el margen
1. Subí el precio en [Menú](/user-guide/menu).
2. O tocá el nombre del producto y revisá las cantidades de su [receta](/user-guide/recetas).
3. O buscá un proveedor más barato en [Precios de compra](/user-guide/historial-de-compras).

### Paso 3: Ver cuánto cuesta cada preparación
1. Entrá a **Reportes** → **Rentabilidad** → **Rentabilidad de Subproductos**.
2. Buscá la preparación y mirá **Costo Sin Imp.**
3. Tocá el nombre para abrirla y revisar su receta.

La lista tiene los productos que usás como ingrediente o variante y que no se venden solos ni se compran.

---

## Consejos de Gestión y Buenas Prácticas

- **Después de cargar facturas:** volvé a mirar el margen. El costo usa el último precio de compra cargado.

---

## ¿Qué hacer si algo no sale bien? (Problemas Comunes)

| Situación | Causa Posible | Solución |
|---|---|---|
| El beneficio da negativo. | El costo subió y el precio de venta quedó igual. | Actualizá el precio en [Menú](/user-guide/menu). |
| El costo da $0. | Falta la receta o el precio de un ingrediente. | Completá la [receta](/user-guide/recetas) y cargá la compra. |
| El costo quedó viejo. | No está cargada la última compra. | Cargá la última factura del proveedor. |
| Falta una preparación en Subproductos. | Se vende sola o se compra hecha. | Buscala en **Rentabilidad de Productos**. |
